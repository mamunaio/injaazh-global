import fs from 'node:fs';
import {spawn} from 'node:child_process';
import {setTimeout as delay} from 'node:timers/promises';
import assert from 'node:assert/strict';
const id=fs.readFileSync('.next/BUILD_ID','utf8').trim();
const addr='http://127.0.0.1:43197';
const child=spawn(process.execPath,['server.js'],{stdio:'inherit',env:{...process.env,NODE_ENV:'production',PORT:'43197',PIPELINE_DB_PATH:process.env.RUNNER_TEMP+'/test.sqlite'}});
try {
  for(let i=0;i<45;i++){
    assert(child.exitCode===null,'App exited');
    try { if ((await fetch(addr+'/robots.txt')).ok) break; } catch {}
    await delay(1000);
  }
  const map=await (await fetch(addr+'/sitemap.xml')).text();
  const routes=new Set([...map.matchAll(/<loc>https:\/\/injaazh\.com(.*?)<\/loc>/g)].map(m=>m[1]||'/'));
  for(const route of ['/','/agency','/work','/contact','/services','/industries/healthcare','/industries/moving-companies']) assert(routes.has(route),route);
  const assets=new Set();
  for(const route of routes) {
    assert(/^\/(?!\/)/.test(route));
    const r=await fetch(addr+route,{redirect:'manual',signal:AbortSignal.timeout(20000)});
    const body=await r.text();
    assert(r.status===200 && body.includes(id) && body.includes('<title') && !body.includes('id="__next_error__"'),route);
    // The existing application form is rendered after hydration.
    if (route!=='/careers/apply') assert(/<h1[ >]/.test(body),route);
    for(const m of body.matchAll(/(?:src|href)="(\/_next\/static\/[^"]+)"/g)) assets.add(m[1]);
  }
  for(const a of assets) assert((await fetch(addr+a,{method:'HEAD'})).ok,a);
  assert(assets.size>0);
  console.log('Verified',routes.size,'pages and',assets.size,'static assets');
} finally { child.kill(); }

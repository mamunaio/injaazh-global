import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {pipeline} from 'node:stream/promises';
import assert from 'node:assert/strict';
const {RUNNER_TEMP:tmp,GITHUB_RUN_ID:run,GITHUB_RUN_ATTEMPT:attempt,GITHUB_SHA:sha}=process.env;
assert(process.cwd()===tmp+'/site' && /^[a-f0-9]{40}$/.test(sha) && /^\d+-\d+$/.test(run+'-'+attempt));
const stem='site-'+run+'-'+attempt;
const out=tmp+'/sealed/';
fs.mkdirSync(out);
const key=crypto.createPublicKey({format:'der',type:'spki',key:Buffer.from(fs.readFileSync(new URL('recipient.txt',import.meta.url),'utf8').trim(),'base64')});
const manifest={version:1,stem,sha,build:fs.readFileSync('.next/BUILD_ID','utf8').trim(),parts:{}};
for(const dir of ['.next/cache','.next/server/route-cache'])fs.rmSync(dir,{recursive:true,force:true});
const hash=async file=>{const h=crypto.createHash('sha256');for await(const data of fs.createReadStream(file))h.update(data);return h.digest('hex')};
const parts={app:['.next','server.js','package.json','package-lock.json'],public:['public'],runtime:['node_modules']};
for(const [name,files] of Object.entries(parts)){
  const src=path.join(tmp,name+'.tgz');
  // Normalized tar headers make the same public and runtime trees reusable.
  execFileSync('tar',['--sort=name','--mtime=@0','--owner=0','--group=0','--numeric-owner','--format=gnu','-czf',src,...files]);
  const secret=crypto.randomBytes(32);
  const nonce=crypto.randomBytes(12);
  const cipher=crypto.createCipheriv('aes-256-gcm',secret,nonce);
  cipher.setAAD(Buffer.from([stem,sha,name].join('/')));
  const dst=out+stem+'-'+name+'.bin';
  await pipeline(fs.createReadStream(src),cipher,fs.createWriteStream(dst,{flags:'wx'}));
  manifest.parts[name]={digest:await hash(src),size:fs.statSync(dst).size,sha256:await hash(dst),
    key:crypto.publicEncrypt({key,oaepHash:'sha256',padding:crypto.constants.RSA_PKCS1_OAEP_PADDING},secret).toString('base64'),
    nonce:nonce.toString('base64'),tag:cipher.getAuthTag().toString('base64')};
}
fs.writeFileSync(out+stem+'.json',JSON.stringify(manifest));

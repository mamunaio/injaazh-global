import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import path from 'node:path';
const require=createRequire(path.resolve('server.js'));
assert.equal(process.cwd(),process.env.RUNNER_TEMP+'/site');
for (const name of ['cache','build','diagnostics','trace','trace-build','types','dev']) {
  fs.rmSync('.next/'+name,{recursive:true,force:true});
}
function prune(dir) {
  for (const item of fs.readdirSync(dir,{withFileTypes:true})) {
    const file=dir+'/'+item.name;
    if (dir.startsWith('node_modules') && (item.name==='.bin'||item.name.includes('linuxmusl-')||item.name.includes('linux-x64-musl'))) {
      fs.rmSync(file,{recursive:true});
      continue;
    }
    assert(!item.isSymbolicLink(),file);
    assert(!/^\.env(?:\.|$)|\.(?:key|pem|sqlite|db)$|^injaazh-os-.*\.png$/i.test(item.name), file);
    if (item.isDirectory()) prune(file);
    else if ((dir.startsWith('node_modules')||dir.startsWith('.next/server')) && /\.(map|d\.ts|nft\.json)$/.test(file)) fs.unlinkSync(file);
  }
}
for(const dir of ['node_modules','public','.next']) prune(dir);
for(const mod of ['next','sharp','resend']) require(mod);
assert(fs.existsSync('.next/BUILD_ID'));

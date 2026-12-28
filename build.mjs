// Reconstructs the exact TrainingVM site into dist/ from this repo.
// Text files are copied as-is; binary files are stored base64 in binaries/
// (the upload path used is text-only) and decoded here byte-for-byte.
import {readFileSync, writeFileSync, mkdirSync, copyFileSync, readdirSync} from 'node:fs';
import {dirname, join} from 'node:path';
const out='dist';
mkdirSync(join(out,'assets'),{recursive:true});
copyFileSync('index.html', join(out,'index.html'));
for (const f of readdirSync('assets')) copyFileSync(join('assets',f), join(out,'assets',f));
const manifest=JSON.parse(readFileSync('binaries/manifest.json','utf8'));
for (const path of Object.keys(manifest)) {
  const b64=readFileSync(join('binaries', path.replaceAll('/','__')+'.b64'),'utf8');
  const dest=join(out,path); mkdirSync(dirname(dest),{recursive:true});
  writeFileSync(dest, Buffer.from(b64,'base64'));
}
console.log('dist ready');

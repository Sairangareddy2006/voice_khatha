'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const { SOURCE_FILES, crc32, buildArchive, verifyArchive, verifyLayout } = require('../scripts/release');
const read = name => fs.readFileSync(path.join(__dirname,'..',name),'utf8');
test('release layout has unique IDs and all literal UI references and manifest icons',()=>{
  const checked = verifyLayout(read('app/index.html'),read('app/sw.js'),read('app/manifest.json'));
  assert.ok(checked.ids > 100);
  assert.equal(checked.icons,2);
  const bad=read('app/index.html').replace('id="mic"','id="mic-missing"');
  let rejected=false;try{verifyLayout(bad,read('app/sw.js'),read('app/manifest.json'));}catch{rejected=true;}
  assert.equal(rejected,true);
});
test('canonical source ZIP is deterministic and refuses altered payloads or unlisted paths',()=>{
  const files=new Map(SOURCE_FILES.map((name,i)=>[name,Uint8Array.from([i,0,255,13,10])]));
  const archive=buildArchive(files);
  assert.equal(verifyArchive(archive,files),SOURCE_FILES.length);
  assert.deepEqual(archive,buildArchive(new Map([...files].reverse())));
  assert.equal(crc32(Uint8Array.from([49,50,51,52,53,54,55,56,57])),0xcbf43926);
  const corrupted=archive.slice();corrupted[40]^=1;
  let rejected=false;try{verifyArchive(corrupted,files);}catch{rejected=true;}
  assert.equal(rejected,true);
  const missing=new Map(files);missing.delete(SOURCE_FILES[0]);missing.set('../unsafe',new Uint8Array());
  rejected=false;try{buildArchive(missing);}catch{rejected=true;}
  assert.equal(rejected,true);
});

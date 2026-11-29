/* Reproducible, dependency-free source packaging. No network or CI required. */
'use strict';
const SOURCE_FILES = Object.freeze([
  ".dockerignore",
  ".gitignore",
  "app/icons/voice-khata-192.png",
  "app/icons/voice-khata-512.png",
  "app/khata-core.js",
  "app/backup-crypto.js",
  "tests/backup-crypto.test.js",
  "app/manifest.json",
  "docker-compose.yml",
  "Dockerfile",
  "tests/parser.test.js",
  "app/sw.js",
  "tests/offline.test.js",
  "PITCH.md",
  "README.md",
  "BENCHMARK.md",
  "app/index.html",
  "tests/ledger-ui.test.js",
  "IMPROVEMENT_LOG.md",
  "scripts/release.js",
  "tests/release.test.js",
  "scripts/evaluate.js",
  "tests/evaluate.test.js"
]);
const ARCHIVE = 'submission/Voice Khata - Source.zip';
const crcTable = Uint32Array.from({length:256}, (_, i) => {
  let c = i;
  for (let j = 0; j < 8; j++) c = (c & 1) ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
function crc32(bytes) {
  let c = 0xffffffff;
  for (const x of bytes) c = crcTable[(c ^ x) & 255] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function concat(parts) {
  const out = new Uint8Array(parts.reduce((n,p) => n + p.length, 0));
  let offset = 0;
  for (const part of parts) { out.set(part, offset); offset += part.length; }
  return out;
}
function equalBytes(a,b) {
  return a.length === b.length && a.every((value,index) => value === b[index]);
}
function buildArchive(files) {
  const local = [], central = [];
  let offset = 0;
  // Fixed date and storage method deliberately make release bytes reproducible.
  const date = ((2026 - 1980) << 9) | (11 << 5) | 29;
  if (files.size !== SOURCE_FILES.length) throw Error('Incorrect release file count');
  for (const path of SOURCE_FILES) {
    const bytes = files.get(path);
    if (!(bytes instanceof Uint8Array)) throw Error('Missing source: ' + path);
    const name = Uint8Array.from([...path].map(c => c.charCodeAt(0)));
    const checksum = crc32(bytes);
    const lh = new Uint8Array(30), l = new DataView(lh.buffer);
    l.setUint32(0,0x04034b50,true); l.setUint16(4,20,true);
    l.setUint16(12,date,true); l.setUint32(14,checksum,true);
    l.setUint32(18,bytes.length,true); l.setUint32(22,bytes.length,true);
    l.setUint16(26,name.length,true);
    const ch = new Uint8Array(46), c = new DataView(ch.buffer);
    c.setUint32(0,0x02014b50,true); c.setUint16(4,20,true); c.setUint16(6,20,true);
    c.setUint16(14,date,true); c.setUint32(16,checksum,true);
    c.setUint32(20,bytes.length,true); c.setUint32(24,bytes.length,true);
    c.setUint16(28,name.length,true); c.setUint32(42,offset,true);
    local.push(lh,name,bytes); central.push(ch,name);
    offset += lh.length + name.length + bytes.length;
  }
  const end = new Uint8Array(22), e = new DataView(end.buffer);
  const size = central.reduce((n,p)=>n+p.length,0);
  e.setUint32(0,0x06054b50,true);e.setUint16(8,files.size,true);e.setUint16(10,files.size,true);
  e.setUint32(12,size,true);e.setUint32(16,offset,true);
  return concat([...local,...central,end]);
}
function verifyArchive(zip, files) {
  // Rebuilding the canonical archive verifies all names, payloads, CRC fields,
  // offsets, ordering and the absence of unlisted entries or trailing bytes.
  if (!equalBytes(zip, buildArchive(files))) throw Error('Source archive differs from the canonical release');
  return files.size;
}
function verifyLayout(html, worker, manifest) {
  const markup = html.split('<script')[0];
  const ids = [...markup.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  const unique = new Set(ids);
  if (unique.size !== ids.length) throw Error('Duplicate element IDs');
  for (const [,id] of html.matchAll(/\$\('([^']+)'\)/g)) {
    if (!unique.has(id)) throw Error('Missing DOM element: ' + id);
  }
  if (!html.includes('<script src="khata-core.js"></script>')) throw Error('Missing core script');
  if (!html.includes('<script src="backup-crypto.js"></script>') || !worker.includes("'backup-crypto.js'"))
    throw Error('Missing encrypted-backup script or cache entry');
  const inline = html.match(/<script>([\s\S]*?)<\/script>/);
  if (!inline) throw Error('Missing application script');
  new Function(inline[1]); // Syntax only; does not execute the page.
  new Function(worker);
  const icons = JSON.parse(manifest).icons;
  if (!Array.isArray(icons) || !icons.length) throw Error('Missing manifest icons');
  for (const icon of icons) {
    if (!SOURCE_FILES.includes('app/' + icon.src) || !worker.includes("'" + icon.src + "'"))
      throw Error('Unpackaged or uncached icon: ' + icon.src);
  }
  return { ids: unique.size, icons: icons.length };
}
function main(args) {
  const fs = require('node:fs');
  const path = require('node:path');
  const root = path.resolve(__dirname,'..');
  if (args.length > 1 || (args.length && !['--build','--check'].includes(args[0]))) throw Error('Usage: node scripts/release.js [--build|--check]');
  const files = new Map(SOURCE_FILES.map(name=>[name,fs.readFileSync(path.join(root,name))]));
  const layout = verifyLayout(files.get('app/index.html').toString('utf8'),files.get('app/sw.js').toString('utf8'),files.get('app/manifest.json').toString('utf8'));
  const destination = path.join(root,ARCHIVE);
  if (args[0] === '--build') {
    fs.mkdirSync(path.dirname(destination),{recursive:true});
    fs.writeFileSync(destination,buildArchive(files));
  }
  const bytes = fs.readFileSync(destination);
  const count = verifyArchive(bytes,files);
  console.log('Verified '+count+' source files, '+layout.ids+' unique DOM IDs, '+layout.icons+' manifest icons.');
  console.log('Archive SHA-256: '+require('node:crypto').createHash('sha256').update(bytes).digest('hex'));
}
module.exports = { SOURCE_FILES, ARCHIVE, crc32, buildArchive, verifyArchive, verifyLayout };
if (require.main === module) {
  try { main(process.argv.slice(2)); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}

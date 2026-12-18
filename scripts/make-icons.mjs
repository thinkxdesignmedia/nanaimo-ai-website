// Rasterizes public/favicon.svg and public/og-image.svg into the PNG/ICO set.
// Run: npm run icons. Output is committed so builds don't need sharp.
import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';

const pub = new URL('../public/', import.meta.url);
const fav = await readFile(new URL('favicon.svg', pub));
const og = await readFile(new URL('og-image.svg', pub));

const sizes = { 'favicon-16.png': 16, 'favicon-32.png': 32, 'apple-touch-icon.png': 180, 'favicon-192.png': 192, 'favicon-512.png': 512 };
for (const [name, size] of Object.entries(sizes)) {
  await sharp(fav, { density: 300 }).resize(size, size).png().toFile(new URL(name, pub).pathname.slice(1));
}
await sharp(og, { density: 96 }).resize(1200, 630).png().toFile(new URL('og-default.png', pub).pathname.slice(1));

// favicon.ico with PNG-compressed entries (supported by all current browsers).
const entries = await Promise.all([16, 32].map(async (s) => ({ s, data: await sharp(fav, { density: 300 }).resize(s, s).png().toBuffer() })));
const header = Buffer.alloc(6 + entries.length * 16);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(entries.length, 4);
let offset = header.length;
entries.forEach(({ s, data }, i) => {
  const o = 6 + i * 16;
  header[o] = s; header[o + 1] = s;
  header.writeUInt16LE(1, o + 4); header.writeUInt16LE(32, o + 6);
  header.writeUInt32LE(data.length, o + 8); header.writeUInt32LE(offset, o + 12);
  offset += data.length;
});
await writeFile(new URL('favicon.ico', pub), Buffer.concat([header, ...entries.map((e) => e.data)]));
console.log('icons written');

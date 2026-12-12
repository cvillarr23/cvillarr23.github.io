// One-off: renders public/og.png, apple-touch-icon.png and favicon.ico.
// Run with `node scripts/make-assets.mjs`; the outputs are committed.
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';

const font = "font-family=\"DejaVu Sans, Helvetica, Arial, sans-serif\"";
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#faf7f2"/>
  <rect x="0" y="0" width="24" height="630" fill="#a4532c"/>
  <text x="90" y="290" ${font} font-size="96" font-weight="700" fill="#241e18">Conor Villarreal</text>
  <text x="90" y="380" ${font} font-size="42" fill="#5e5246">Projects, and how each one is built and run.</text>
  <text x="90" y="540" ${font} font-size="34" fill="#a4532c">conorvillarreal.com</text>
</svg>`;
const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180">
  <rect width="180" height="180" fill="#a4532c"/>
  <text x="90" y="118" ${font} font-size="86" font-weight="700" fill="#fff" text-anchor="middle">CV</text>
</svg>`;

await sharp(Buffer.from(og)).png().toFile('public/og.png');
await sharp(Buffer.from(icon)).png().toFile('public/apple-touch-icon.png');
const png32 = await sharp(Buffer.from(icon)).resize(32, 32).png().toBuffer();
// ICO container holding one 32x32 PNG image.
const header = Buffer.alloc(22);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
header[6] = 32;
header[7] = 32;
header.writeUInt16LE(1, 10);
header.writeUInt16LE(32, 12);
header.writeUInt32LE(png32.length, 14);
header.writeUInt32LE(22, 18);
await writeFile('public/favicon.ico', Buffer.concat([header, png32]));

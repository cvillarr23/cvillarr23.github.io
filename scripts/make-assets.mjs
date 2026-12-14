// One-off: renders public/og.png, apple-touch-icon.png and favicon.ico.
// Run with `node scripts/make-assets.mjs`; the outputs are committed.
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';

const font = "font-family=\"DejaVu Sans, Helvetica, Arial, sans-serif\"";
// Palette as in src/layouts/Layout.astro (light mode).
const c = {
  paper: '#f5efdf', ink: '#1e2b22', muted: '#55604a', green: '#2f6b45', sage: '#8fb38a',
  mustard: '#d9a32b', orange: '#c8612b', rose: '#cf7f74', teal: '#2b7a78',
};
const sprig = (fills) => `
    <path d="M12 24 C12 16 12 9 12 3" stroke="${fills[0]}" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    <path d="M12 9 C8 8 5 5 5 2.5 C9 2.5 12 5 12 9 Z" fill="${fills[0]}"/>
    <path d="M12 14 C16 13 19 10 19 7.5 C15 7.5 12 10 12 14 Z" fill="${fills[1]}"/>
    <path d="M12 19 C8 18 5 15 5 12.5 C9 12.5 12 15 12 19 Z" fill="${fills[2]}"/>`;
const burst = (x, y, color) =>
  Array.from({ length: 8 }, (_, k) =>
    `<line x1="${x}" y1="${y}" x2="${x}" y2="${y - (k % 2 ? 24 : 40)}" transform="rotate(${k * 45} ${x} ${y})"/>`,
  ).join('') + `<circle cx="${x}" cy="${y}" r="8" fill="${color}" stroke="none"/>`;
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="${c.paper}"/>
  <rect y="0" width="1200" height="10" fill="${c.green}"/>
  <rect y="10" width="1200" height="10" fill="${c.mustard}"/>
  <rect y="20" width="1200" height="10" fill="${c.orange}"/>
  <rect y="30" width="1200" height="10" fill="${c.rose}"/>
  <g stroke="${c.mustard}" stroke-width="7" stroke-linecap="round">${burst(1000, 140, c.mustard)}</g>
  <path transform="translate(100 120)" d="M900 380 C920 330 955 345 965 365 C975 345 1010 330 1030 380 C1003 360 985 368 965 392 C945 368 927 360 900 380 Z" fill="${c.orange}"/>
  <circle cx="1105" cy="565" r="26" fill="none" stroke="${c.teal}" stroke-width="8"/>
  <circle cx="1142" cy="532" r="9" fill="${c.teal}"/>
  <g transform="translate(1040 175) scale(6)">${sprig([c.green, c.mustard, c.sage])}</g>
  <text x="90" y="300" ${font} font-size="92" font-weight="700" fill="${c.ink}">Conor Villarreal</text>
  <text x="90" y="385" ${font} font-size="40" fill="${c.muted}">Projects, and how each one is built and run.</text>
  <text x="90" y="545" ${font} font-size="34" font-weight="700" fill="${c.green}">conorvillarreal.com</text>
</svg>`;
const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180">
  <rect width="180" height="180" fill="${c.green}"/>
  <g transform="translate(24 18) scale(5.6)">${sprig([c.paper, c.mustard, c.sage])}</g>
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

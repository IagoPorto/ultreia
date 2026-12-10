// Generates the raster icons in public/ from the shell drawn in public/favicon.svg:
//   favicon.ico (16/32/48), apple-touch-icon.png (180), icon-192.png,
//   icon-512.png and icon-maskable-512.png.
// Run with `pnpm icons` after changing favicon.svg (or when the real logo arrives).
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';

// sharp ships with Astro (its image service); resolve it from there.
const require = createRequire(import.meta.url);
const sharp = require(require.resolve('sharp', { paths: [require.resolve('astro')] }));

const publicDir = new URL('../public/', import.meta.url);
const favicon = await readFile(new URL('favicon.svg', publicDir), 'utf8');
const paths = [...favicon.matchAll(/<path\s+d="([^"]+)"/g)].map((match) => match[1]);
if (paths.length === 0) throw new Error('No <path d="..."> found in public/favicon.svg');

const BG = '#17120E'; // azabache.900
const GOLD = '#D8B568'; // gold.400

/**
 * The shell on a square background. `scale` is the shell's share of the canvas
 * (the drawing spans x 6–42, y 4.5–43 of its 48-unit box); `rounded` draws the
 * favicon's rounded tile, otherwise the background is full-bleed (iOS and
 * Android mask the corners themselves).
 */
function iconSvg({ scale, rounded, stroke }) {
  const k = scale;
  const tx = 24 - k * 24;
  const ty = 24 - k * 23.8;
  const tile = rounded
    ? '<rect width="48" height="48" rx="10" fill="' + BG + '"/>'
    : `<rect width="48" height="48" fill="${BG}"/>`;
  const shapes = paths.map((d) => `<path d="${d}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">${tile}<g transform="translate(${tx} ${ty}) scale(${k})" fill="none" stroke="${GOLD}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round">${shapes}</g></svg>`;
}

const png = (svg, size) =>
  sharp(Buffer.from(svg), { density: 72 * Math.ceil(size / 48) })
    .resize(size, size)
    .png()
    .toBuffer();

// Small sizes need a heavier stroke to stay legible.
const tile = (size) => iconSvg({ scale: 0.8, rounded: true, stroke: size <= 32 ? 3.6 : size <= 48 ? 3 : 2 });

const outputs = {
  'apple-touch-icon.png': png(iconSvg({ scale: 0.7, rounded: false, stroke: 1.9 }), 180),
  'icon-192.png': png(tile(192), 192),
  'icon-512.png': png(tile(512), 512),
  // Maskable: keep the shell inside the central safe zone (a circle of 80% of the width).
  'icon-maskable-512.png': png(iconSvg({ scale: 0.55, rounded: false, stroke: 1.6 }), 512),
};
for (const [file, data] of Object.entries(outputs)) {
  await writeFile(new URL(file, publicDir), await data);
}

// favicon.ico: an ICO container holding 16, 32 and 48px PNGs.
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map((size) => png(tile(size), size)));
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length;
const entries = sizes.map((size, index) => {
  const entry = Buffer.alloc(16);
  entry.writeUInt8(size, 0); // width
  entry.writeUInt8(size, 1); // height
  entry.writeUInt8(0, 2); // palette
  entry.writeUInt8(0, 3); // reserved
  entry.writeUInt16LE(1, 4); // color planes
  entry.writeUInt16LE(32, 6); // bits per pixel
  entry.writeUInt32LE(images[index].length, 8);
  entry.writeUInt32LE(offset, 12);
  offset += images[index].length;
  return entry;
});
await writeFile(new URL('favicon.ico', publicDir), Buffer.concat([header, ...entries, ...images]));

console.log(`Wrote ${Object.keys(outputs).join(', ')} and favicon.ico (${sizes.join('/')}) to public/`);

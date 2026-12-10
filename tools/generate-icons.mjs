// Genera favicons y la imagen Open Graph a partir de src/assets/logo-mark.png.
// Uso (una sola vez, o si cambia el logo): node tools/generate-icons.mjs
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';

const SRC = 'src/assets/logo-mark.png';
const PAPER = { r: 244, g: 242, b: 237, alpha: 1 }; // --paper-100

// Marca contenida en un cuadrado con placa de papel (se lee bien en pestañas claras y oscuras)
async function square(size, radiusRatio = 0.22, padRatio = 0.1) {
  const inner = Math.round(size * (1 - 2 * padRatio));
  const mark = await sharp(SRC).resize({ height: inner, fit: 'inside' }).toBuffer();
  const r = Math.round(size * radiusRatio);
  const mask = Buffer.from(`<svg width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${r}" fill="#fff"/></svg>`);
  return sharp({ create: { width: size, height: size, channels: 4, background: PAPER } })
    .composite([{ input: mark, gravity: 'center' }, { input: mask, blend: 'dest-in' }])
    .png();
}

await (await square(192)).toFile('public/icon-192.png');
await (await square(512)).toFile('public/icon-512.png');
await (await square(180, 0, 0.12)).toFile('public/apple-touch-icon.png');
const png32 = await (await square(32, 0.2, 0.06)).toBuffer();
// favicon.ico con un PNG embebido (formato ICO válido en todos los navegadores actuales)
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(1, 4);
header.writeUInt8(32, 6); header.writeUInt8(32, 7); header.writeUInt16LE(1, 10); header.writeUInt16LE(32, 12);
header.writeUInt32LE(png32.length, 14); header.writeUInt32LE(22, 18);
await writeFile('public/favicon.ico', Buffer.concat([header, png32]));

// Open Graph 1200×630: marca sobre papel, con un halo cálido a la altura de la lámpara
const W = 1200, H = 630, mh = 520;
const mark = await sharp(SRC).resize({ height: mh }).toBuffer();
const mw = (await sharp(mark).metadata()).width;
const left = Math.round(W / 2 - mw / 2), top = Math.round((H - mh) / 2);
const halo = Buffer.from(`<svg width="${W}" height="${H}"><defs><radialGradient id="g" cx="${(left + mw * 0.51) / W}" cy="${(top + mh * 0.305) / H}" r="0.55"><stop offset="0" stop-color="#DFCEB2" stop-opacity=".75"/><stop offset="1" stop-color="#DFCEB2" stop-opacity="0"/></radialGradient></defs><rect width="${W}" height="${H}" fill="#EAF2F8"/><rect width="${W}" height="${H}" fill="url(#g)"/></svg>`);
await sharp(halo).composite([{ input: mark, left, top }]).png({ compressionLevel: 9 }).toFile('public/og-image.png');
console.log('Íconos generados en public/');

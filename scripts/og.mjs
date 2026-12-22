import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
import { launch, serve } from './browser.mjs';

/** Wraps one PNG in an ICO container. @param {Buffer} png @param {number} size */
function ico(png, size) {
  const header = Buffer.alloc(22);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  header.writeUInt8(size, 6);
  header.writeUInt8(size, 7);
  header.writeUInt16LE(1, 10);
  header.writeUInt16LE(32, 12);
  header.writeUInt32LE(png.length, 14);
  header.writeUInt32LE(header.length, 18);
  return Buffer.concat([header, png]);
}

const icon = await readFile('public/favicon.svg');
await sharp(icon, { density: 400 })
  .resize(180)
  .flatten({ background: '#b03417' })
  .png()
  .toFile('public/apple-touch-icon.png');
await writeFile('public/favicon.ico', ico(await sharp(icon, { density: 200 }).resize(32).png().toBuffer(), 32));

const server = await serve('dev', 4393);
const browser = await launch();
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 630 });
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.goto(`${server.url}/og`, { waitUntil: 'networkidle0' });
  await page.screenshot({ path: 'public/og.jpg', type: 'jpeg', quality: 88 });
  console.log('public/og.jpg, public/apple-touch-icon.png, public/favicon.ico');
} finally {
  await browser.close();
  server.stop();
}

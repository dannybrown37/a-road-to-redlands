import { mkdir } from 'node:fs/promises';
import { launch, serve } from './browser.mjs';

const OUT = process.argv[2] ?? 'docs/screenshots';
const SHOTS = [
  { name: 'home-390', path: '/', width: 390, height: 844 },
  { name: 'home-1440', path: '/', width: 1440, height: 900 },
  { name: '404-390', path: '/404.html', width: 390, height: 844 },
  { name: '404-1440', path: '/404.html', width: 1440, height: 900 },
];

await mkdir(OUT, { recursive: true });
const server = await serve('preview', 4391);
const browser = await launch();
try {
  // One tab at a time: Chrome stalls screenshots of background tabs.
  for (const { name, path, width, height } of SHOTS) {
    const page = await browser.newPage();
    await page.setViewport({ width, height });
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await page.goto(server.url + path, { waitUntil: 'load' });
    // Lazy images load only near the viewport, which a full-page shot never moves.
    await page.evaluate(() =>
      Promise.all(
        [...document.images].map((image) => {
          image.loading = 'eager';
          return image.decode();
        }),
      ),
    );
    await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: true });
    await page.close();
    console.log(`${OUT}/${name}.png`);
  }
} finally {
  await browser.close();
  server.stop();
}

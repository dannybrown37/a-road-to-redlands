import { mkdir, writeFile } from 'node:fs/promises';
import lighthouse, { desktopConfig } from 'lighthouse';
import { launch, serve } from './browser.mjs';

const OUT = '.lighthouse';
const RUNS = 3;
const PROFILES = [
  { name: 'mobile', config: undefined },
  { name: 'desktop', config: desktopConfig },
];

await mkdir(OUT, { recursive: true });
const server = await serve('preview', 4392);
const browser = await launch();
let passed = true;
try {
  // One run at a time: parallel runs share the CPU and skew the performance score.
  for (const { name, config } of PROFILES) {
    const results = [];
    for (let run = 0; run < RUNS; run++) {
      const page = await browser.newPage();
      const result = await lighthouse(`${server.url}/`, { output: 'html' }, config, page);
      if (!result) throw new Error(`Lighthouse returned nothing for ${name}`);
      results.push(result);
      await page.close();
    }
    const performance = (/** @type {(typeof results)[number]} */ result) =>
      result.lhr.categories.performance?.score ?? 0;
    results.sort((a, b) => performance(a) - performance(b));
    const median = results[Math.floor(RUNS / 2)];
    if (!median) throw new Error('No runs');

    const categories = Object.values(median.lhr.categories);
    const percent = (/** @type {number | null} */ score) => Math.round((score ?? 0) * 100);
    console.log(`${name}: ${categories.map(({ title, score }) => `${title} ${percent(score)}`).join(', ')}`);
    console.log(`  performance across ${RUNS} runs: ${results.map((r) => percent(performance(r))).join(', ')}`);
    for (const { score, title, auditRefs } of categories) {
      if (score === 1) continue;
      passed = false;
      const failing = auditRefs.filter(({ id, weight }) => weight > 0 && (median.lhr.audits[id]?.score ?? 1) < 1);
      console.log(`  below 100 in ${title}: ${failing.map(({ id }) => id).join(', ')}`);
    }
    await writeFile(`${OUT}/${name}.html`, String(median.report));
  }
} finally {
  await browser.close();
  server.stop();
}
console.log(`Reports: ${OUT}/mobile.html, ${OUT}/desktop.html`);
process.exitCode = passed ? 0 : 1;

import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import puppeteer from 'puppeteer-core';

const CHROME_PATHS = [
  process.env.CHROME_PATH,
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
];

// Matches `base` in astro.config.ts.
const BASE = '/a-road-to-redlands';

export function chromePath() {
  const found = CHROME_PATHS.find((path) => path && existsSync(path));
  if (!found) throw new Error('Chrome not found. Set CHROME_PATH.');
  return found;
}

/** @param {string[]} [args] */
export function launch(args = []) {
  return puppeteer.launch({ executablePath: chromePath(), args });
}

/**
 * @param {'dev' | 'preview'} command
 * @param {number} port
 */
export async function serve(command, port) {
  const url = `http://localhost:${port}${BASE}`;
  // --ignore-lock keeps the server in the foreground, so stop() really ends it.
  const args = ['node_modules/astro/bin/astro.mjs', command, '--ignore-lock', '--port', String(port)];
  const server = spawn(process.execPath, args, { stdio: ['ignore', 'ignore', 'inherit'] });
  for (let attempt = 0; attempt < 100; attempt++) {
    if (server.exitCode !== null) throw new Error(`astro ${command} exited early`);
    const ready = await fetch(`${url}/`).then(
      (response) => response.ok,
      () => false,
    );
    if (ready) return { url, stop: () => server.kill() };
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  server.kill();
  throw new Error(`astro ${command} did not start on port ${port}`);
}

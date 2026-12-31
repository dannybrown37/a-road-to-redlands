import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { cp, mkdtemp, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { describe, test } from 'node:test';
import { promisify } from 'node:util';
import sharp from 'sharp';
import { parse, stringify } from 'yaml';

const run = promisify(execFile);
const ROOT = resolve(import.meta.dirname, '..');
const PAGES = 'src/content/pages';

type Data = Record<string, unknown>;

// A copy with its own cache and tiny pictures, so a test build is quick and never changes the real site.
async function buildHome(changes: Record<string, (data: Data) => Data>): Promise<string> {
  const folder = await mkdtemp(join(tmpdir(), 'redlands-'));
  try {
    for (const path of ['src', 'public', 'astro.config.ts', 'package.json', 'tsconfig.json']) {
      await cp(join(ROOT, path), join(folder, path), { recursive: true });
    }
    await symlink(join(ROOT, 'node_modules'), join(folder, 'node_modules'));
    const picture = sharp({ create: { width: 20, height: 30, channels: 3, background: '#c2183a' } }).png();
    await picture.toFile(join(folder, 'src/assets/pictures/tiny.png'));
    const tiny = '../../assets/pictures/tiny.png';
    const all: typeof changes = {
      ...changes,
      book: (data) => ({ ...data, cover: tiny, ...changes['book']?.(data) }),
      author: (data) => ({ ...data, portrait: tiny, ...changes['author']?.(data) }),
    };
    for (const [name, change] of Object.entries(all)) {
      const path = join(folder, PAGES, `${name}.yml`);
      await writeFile(path, stringify(change(parse(await readFile(path, 'utf8')) as Data)));
    }
    await writeFile(
      join(folder, 'test.config.ts'),
      `import config from './astro.config.ts';\nexport default { ...config, cacheDir: './.cache' };\n`,
    );
    const astro = join(ROOT, 'node_modules/astro/bin/astro.mjs');
    await run(process.execPath, [astro, 'build', '--config', 'test.config.ts'], {
      cwd: folder,
      env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
    });
    return await readFile(join(folder, 'dist/index.html'), 'utf8');
  } finally {
    await rm(folder, { recursive: true, force: true });
  }
}

const entriesOf = (data: Data): Data[] => data['entries'] as Data[];

describe('a build from the editor', { concurrency: true }, () => {
  test('works with every optional field empty', async () => {
    const html = await buildHome({
      book: () => ({ size: '', publisher: null, stores: null }),
      trivia: (data) => ({ ...data, story: '', source: null }),
      connections: (data) => ({
        ...data,
        intro: '',
        entries: entriesOf(data).map((entry) => ({ ...entry, story: '' })),
      }),
      passage: (data) => ({ ...data, context: '' }),
      author: () => ({ portraitCredit: null, career: null, link: '' }),
    });
    assert.match(html, /Tiger Woods/);
    assert.doesNotMatch(html, /Trim|Publisher|undefined|null/);
    assert.doesNotMatch(html, /href=""|Also sold at|a-tiger-invitation|about-the-author/);
  });

  test('escapes markup and drops an unsafe link', async () => {
    const html = await buildHome({
      about: (data) => ({ ...data, text: '</script><b>One</b>\nTwo' }),
      trivia: (data) => ({ ...data, story: 'javascript:alert(1)' }),
    });
    assert.doesNotMatch(html, /<b>One|javascript:/);
    assert.match(html, /&lt;b&gt;One/);
    assert.match(html, /<p[^>]*>Two<\/p>/);
  });

  test('links each store, and still names one whose link is missing or unsafe', async () => {
    const html = await buildHome({
      book: () => ({
        stores: [
          { name: 'First Books', city: 'Salt Lake City', link: 'www.example.com/first' },
          { name: 'Second Books', city: '', link: 'javascript:alert(1)' },
        ],
      }),
    });
    assert.match(html, /Also sold at/);
    assert.match(html, /<a [^>]*href="https:\/\/www\.example\.com\/first"[^>]*>\s*First Books/);
    assert.match(html, /Second Books/);
    assert.doesNotMatch(html, /javascript:|undefined/);
  });

  test('stops when the bracket does not have 16 connections', async () => {
    const build = buildHome({ connections: (data) => ({ ...data, entries: entriesOf(data).slice(1) }) });
    await assert.rejects(build, /exactly 16 connections/);
  });
});

import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { parse } from 'yaml';

interface Field {
  name: string;
  required?: boolean;
  fields?: Field[];
  list?: { min?: number; max?: number };
  pattern?: { regex: string };
  options?: { maxlength?: number; values?: string[] };
}
interface Page {
  name: string;
  path: string;
  fields: Field[];
}

const readYaml = async (path: string): Promise<unknown> =>
  parse(await readFile(new URL(`../${path}`, import.meta.url), 'utf8'));
const { content: pages } = (await readYaml('.pages.yml')) as { content: Page[] };

// Saving in the editor deletes any key its form does not list, and refuses any value its form does not allow.
function check(fields: Field[], data: Record<string, unknown>, where: string): void {
  assert.deepEqual(Object.keys(data).sort(), fields.map(({ name }) => name).sort(), where);
  for (const { name, required, fields: nested, list, pattern, options } of fields) {
    const value = data[name];
    const place = `${where}.${name}`;
    if (required) assert.ok(value, `${place} is empty`);
    if (nested) {
      const items = value as Record<string, unknown>[];
      if (list?.min) assert.ok(items.length >= list.min, `${place} is too short`);
      if (list?.max) assert.ok(items.length <= list.max, `${place} is too long`);
      items.forEach((item, index) => check(nested, item, `${place}[${index}]`));
    }
    if (pattern) assert.match(String(value), new RegExp(pattern.regex), place);
    if (options?.maxlength) assert.ok(String(value).length <= options.maxlength, `${place} is too long`);
    if (options?.values) assert.ok(options.values.includes(String(value)), place);
  }
}

for (const { name, path, fields } of pages) {
  test(`the editor can save "${name}" as it is`, async () => {
    check(fields, (await readYaml(path)) as Record<string, unknown>, name);
  });
}

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cleanText, paragraphs, webAddress } from './fields.ts';

const textCases: { value: unknown; expected: unknown }[] = [
  { value: '', expected: undefined },
  { value: '  ', expected: undefined },
  { value: null, expected: undefined },
  { value: ' Hello ', expected: 'Hello' },
  { value: 1955, expected: '1955' },
];

for (const { value, expected } of textCases) {
  test(`cleanText: ${JSON.stringify(value)}`, () => assert.equal(cleanText(value), expected));
}

const addressCases: { value: unknown; expected: string | undefined }[] = [
  { value: 'https://example.com/a', expected: 'https://example.com/a' },
  { value: ' www.example.com/story ', expected: 'https://www.example.com/story' },
  { value: 'javascript:alert(1)', expected: undefined },
  { value: 'hello@example.org', expected: undefined },
  { value: 'not a link', expected: undefined },
  { value: '', expected: undefined },
  { value: null, expected: undefined },
];

for (const { value, expected } of addressCases) {
  test(`webAddress: ${JSON.stringify(value)}`, () => assert.equal(webAddress(value), expected));
}

const paragraphCases: { value: unknown; expected: string[] }[] = [
  { value: 'One.\n\nTwo.', expected: ['One.', 'Two.'] },
  { value: 'One.\nTwo.', expected: ['One.', 'Two.'] },
  { value: '\n One. \r\n \r\n\r\nTwo.\n', expected: ['One.', 'Two.'] },
  { value: 'One.', expected: ['One.'] },
  { value: '', expected: [] },
  { value: null, expected: [] },
];

for (const { value, expected } of paragraphCases) {
  test(`paragraphs: ${JSON.stringify(value)}`, () => assert.deepEqual(paragraphs(value), expected));
}

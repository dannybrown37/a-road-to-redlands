import assert from 'node:assert/strict';
import { test } from 'node:test';
import { SIDE, pathFrom } from './bracket.ts';

const cases: [row: number, path: string][] = [
  [0, 'M0 0H1V0.5H2V1.5H3V3.5H4'],
  [1, 'M0 1H1V0.5H2V1.5H3V3.5H4'],
  [5, 'M0 5H1V4.5H2V5.5H3V3.5H4'],
  [7, 'M0 7H1V6.5H2V5.5H3V3.5H4'],
];

for (const [row, path] of cases) {
  test(`row ${row} joins its neighbours on the way in`, () => {
    assert.equal(pathFrom(row), path);
  });
}

for (const row of [-1, SIDE, 1.5]) {
  test(`row ${row} is refused`, () => {
    assert.throws(() => pathFrom(row), RangeError);
  });
}

/** Entries on one side of the bracket. A power of two, so the lines always pair off. */
export const SIDE = 8;

const ROUNDS = Math.log2(SIDE);

/** The viewBox the paths are drawn in: one unit per round across, one unit per row down. */
export const viewBox = `0 0 ${ROUNDS + 1} ${SIDE}`;

/** The line one row follows, round by round, to the single line at the middle of its side. */
export function pathFrom(row: number): string {
  if (!Number.isInteger(row) || row < 0 || row >= SIDE) throw new RangeError(`No row ${row} in a side of ${SIDE}`);
  let path = `M0 ${row}`;
  for (let round = 1; round <= ROUNDS; round++) {
    const group = 2 ** round;
    path += `H${round}V${Math.floor(row / group) * group + (group - 1) / 2}`;
  }
  return `${path}H${ROUNDS + 1}`;
}

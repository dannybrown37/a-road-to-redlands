/*
 * One-point perspective for the orange grove, in cover units (400 x 600).
 * The page backdrop and the cover share this space, so their rows line up.
 */
export const VANISH_X = 200;
export const HORIZON_Y = 330;

const GROUND = 270;
const ROAD_HALF = 58;
const FIRST_ROW = 116;
const ROW_GAP = 104;
const CROWN = 88;

const round = (n: number): number => Math.round(n * 10) / 10;

// Offsets from the crown centre, in crown widths. Lines alternate so neighbours never match.
const FRUIT: [number, number][][] = [
  [
    [-0.31, -0.02],
    [-0.17, -0.27],
    [-0.09, 0.03],
    [0.11, -0.16],
    [0.3, -0.1],
    [0.17, 0.13],
    [-0.21, 0.21],
  ],
  [
    [-0.27, -0.17],
    [0.02, -0.34],
    [0.05, -0.07],
    [0.27, -0.2],
    [-0.2, 0.08],
    [0.34, 0.07],
    [0.04, 0.23],
  ],
  [
    [-0.35, 0.06],
    [-0.08, -0.17],
    [0.18, -0.28],
    [0.21, -0.01],
    [-0.13, 0.15],
    [0.1, 0.29],
  ],
];

export interface TreeLine {
  crowns: string;
  fruit: string;
  shadows: string;
  gap: number;
  size: number;
}

export function treeLines(nearest: number, farthest: number, count: number, reach: number): TreeLine[] {
  return Array.from({ length: count }, (_, i) => {
    const depth = farthest * (nearest / farthest) ** (i / (count - 1));
    const size = CROWN / depth;
    const groundY = HORIZON_Y + GROUND / depth;
    const start = FIRST_ROW / depth;
    // Zero-length dashes with round caps draw one dot per tree, so a whole line of grove is one path.
    const row = (y: number, shift = 0): string =>
      `M${round(VANISH_X - start + shift)} ${round(y)}H${VANISH_X - reach}M${round(VANISH_X + start + shift)} ${round(y)}H${VANISH_X + reach}`;
    const crownY = groundY - size * 0.5;
    const spots = FRUIT[i % FRUIT.length] ?? [];
    return {
      crowns: row(crownY),
      fruit: spots.map(([x, y]) => row(crownY + size * y, size * x)).join(''),
      shadows: row(groundY - size * 0.16),
      gap: round(ROW_GAP / depth),
      size: round(size),
    };
  });
}

export function groundWedge(fromX: number, toX: number, depth: number): string {
  const y = round(HORIZON_Y + GROUND / depth);
  return `M${VANISH_X} ${HORIZON_Y}L${round(VANISH_X + fromX / depth)} ${y}H${round(VANISH_X + toX / depth)}Z`;
}

export function road(depth: number): string {
  return groundWedge(-ROAD_HALF, ROAD_HALF, depth);
}

export interface Ridge {
  outline: string;
  shade: string;
}

function noise(seed: number): number {
  const x = Math.sin(seed * 127.1) * 43758.5453;
  return x - Math.floor(x);
}

export function ridge(seed: number, step: number, base: number, rise: number, reach: number): Ridge {
  const points: [number, number][] = [];
  const count = 4 * Math.ceil(reach / (2 * step));
  for (let i = 0; i <= count; i++) {
    const slot = i - count / 2;
    const x = VANISH_X + slot * step + (noise(seed + slot) - 0.5) * step * 0.9;
    const fromSun = Math.min(1, Math.abs(x - VANISH_X) / 260);
    const height = i % 2 === 0 ? base + rise * noise(seed + slot * 3) * (0.35 + 0.65 * fromSun) : base * 0.55;
    points.push([round(x), round(HORIZON_Y - height * (0.55 + 0.45 * fromSun))]);
  }
  const outline = `M${VANISH_X - reach} ${HORIZON_Y}L${points.map((p) => p.join(' ')).join('L')}V${HORIZON_Y}Z`;
  const shade = points
    .slice(0, -1)
    .filter((_, i) => i % 2 === 0)
    .map(([x, y], i) => {
      const [nextX, nextY] = points[i * 2 + 1] as [number, number];
      const drop = HORIZON_Y - y;
      return `M${x} ${y}L${nextX} ${nextY}V${HORIZON_Y}H${round(x + step * 0.2)}L${round(x - step * 0.12)} ${round(y + drop * 0.62)}L${round(x + step * 0.1)} ${round(y + drop * 0.4)}Z`;
    })
    .join('');
  return { outline, shade };
}

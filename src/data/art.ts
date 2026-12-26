// The site's drawings: each is one continuous line (points joined by a smooth curve), over paper shapes if it has any.
// A point is [x, y], or [x, y, 1] for a sharp corner. Everything here runs at build time.
type Pt = number[];
export interface Drawing {
  w: number;
  h: number;
  line: Pt[];
  /** Paper shapes behind the line. */
  cuts: { fill: string; pts: Pt[] }[];
  /** Small extra strokes that are not part of the one line. */
  extra?: string;
  /** Height at which the line runs in from the edge of the window. */
  runsIn?: number;
}

const f = (n: number) => +n.toFixed(1);
export function smooth(p: Pt[], closed = false) {
  const n = p.length;
  const at = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  const dir = (a: Pt, b: Pt, c: Pt) => {
    if (b[2]) return [0, 0];
    const l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1;
    return [(c[0] - a[0]) / l, (c[1] - a[1]) / l];
  };
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const h = Math.hypot(c[0] - b[0], c[1] - b[1]) * 0.36;
    const [t1, t2] = [dir(a, b, c), dir(b, c, e)];
    d += `C${f(b[0] + t1[0] * h)} ${f(b[1] + t1[1] * h)} ${f(c[0] - t2[0] * h)} ${f(c[1] - t2[1] * h)} ${f(c[0])} ${f(c[1])}`;
  }
  return d + (closed ? 'Z' : '');
}

const shift = (p: Pt[], dx: number, dy: number) => p.map(([x, y, c]) => [x + dx, y + dy, c]);
function arc(cx: number, cy: number, r: number, from: number, to: number): Pt[] {
  const n = Math.ceil(Math.abs(to - from) / 30);
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = ((from + ((to - from) * i) / n) * Math.PI) / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
}
/** A leaf that leaves the stem at (x, y), and comes back to it. */
function leaf(x: number, y: number, angle: number, len: number, w: number): Pt[] {
  const a = (angle * Math.PI) / 180;
  const at = (u: number, v: number, c?: number): Pt => [x + len * u * Math.cos(a) - v * Math.sin(a), y + len * u * Math.sin(a) + v * Math.cos(a), c ?? 0];
  return [at(0, 0, 1), at(0.3, -w * 0.8), at(0.62, -w * 0.75), at(1, 0, 1), at(0.62, w * 0.75), at(0.3, w * 0.8), at(0, 0, 1)];
}

/* Paper plane, for the contact section: the line ends in a message sent. */
const plane: Drawing = {
  w: 420,
  h: 260,
  line: [[0, 214], [14, 214], [76, 218], [140, 200], [176, 146], [150, 108], [116, 130], [128, 180], [190, 196], [262, 164], [296, 128, 1], [404, 24, 1], [232, 84, 1], [276, 118, 1], [404, 24, 1], [330, 172, 1], [296, 128, 1], [292, 176, 1], [312, 150, 1]],
  cuts: [{ fill: 'cream', pts: [[226, 78, 1], [414, 14, 1], [336, 182, 1], [300, 138, 1], [288, 184, 1], [276, 122, 1]] }],
  runsIn: 214,
};

/* Olive branch, for the About page. */
const olive: Drawing = (() => {
  const nodes: [number, number, number, number][] = [[96, 330, -160, 84], [118, 300, -20, 100], [142, 262, -152, 98], [222, 152, 4, 96], [246, 122, -128, 84], [280, 90, -40, 96]];
  const leaves = nodes.map(([x, y, a, l]) => leaf(x, y, a, l, 17));
  return {
    w: 400,
    h: 400,
    line: [[40, 400], [66, 366], ...leaves.slice(0, 3).flat(), [180, 208], ...leaves.slice(3).flat()],
    cuts: [...leaves.map((l, i) => ({ fill: i % 3 === 1 ? 'marigold' : 'leaf', pts: shift(l.slice(0, -1), 5, 6) })), ...[[222, 232], [142, 164]].map(([x, y]) => ({ fill: 'tomato', pts: arc(x + 4, y + 5, 19, 0, 330) }))],
    extra: 'M164 232q20-8 39-2M222 213a19 19 0 1 0 .1 0M190 194q-8-20-29-28M142 145a19 19 0 1 0 .1 0',
  };
})();

export const art = { plane, olive };
export type ArtName = keyof typeof art;

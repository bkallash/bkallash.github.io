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
  /** Centres of ticks, drawn one by one after the line. */
  ticks?: [number, number][];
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

/* One per service. Each line starts at (160, 18), the hole in the sheet where the thread arrives. */
// A question goes into a pile of files, and the lens finds the passage that answers it.
const answers: Drawing = {
  w: 320,
  h: 224,
  line: [[160, 18], [144, 52], [112, 72, 1], [28, 72, 1], [28, 138, 1], [48, 138, 1], [46, 162, 1], [72, 138, 1], [112, 138, 1], [112, 104, 1], [140, 108], [168, 100, 1], [168, 44, 1], [246, 44, 1], [270, 68, 1], [270, 198, 1], [168, 198, 1], [168, 100, 1], [180, 118], ...arc(222, 122, 40, 180, -315).slice(1, -1), [250.3, 150.3, 1], [294, 194, 1]],
  cuts: [
    { fill: 'leaf', pts: [[196, 36, 1], [300, 58, 1], [282, 180, 1], [178, 160, 1]] },
    { fill: 'tomato', pts: [[158, 58, 1], [248, 34, 1], [286, 172, 1], [190, 204, 1]] },
    { fill: 'cream', pts: [[174, 51, 1], [244, 49, 1], [277, 74, 1], [276, 205, 1], [173, 204, 1]] },
    { fill: 'cream', pts: [[34, 79, 1], [119, 77, 1], [118, 145, 1], [78, 144, 1], [51, 170, 1], [53, 145, 1], [33, 144, 1]] },
    { fill: 'bg', pts: [[263, 157, 1], [298, 192, 1], [291, 199, 1], [256, 164, 1]] },
    { fill: 'cream', pts: arc(222, 122, 39, 0, 330) },
    { fill: 'tomato', pts: [[191, 108, 1], [252, 106, 1], [253, 136, 1], [192, 138, 1]] },
  ],
  extra: 'M58 96q0-12 12-12t12 11q0 7-7 10-5 2-5 8M70 124h.1M246 44v24h24M182 62h40M182 76h22M182 182h52M203 118h38M203 127h22',
};

/** A four-pointed spark: the site's sign for AI. */
const spark = (x: number, y: number, r: number): Pt[] => [0, 1, 2, 3].flatMap((k) => {
  const [c, s] = [[0, -1], [1, 0], [0, 1], [-1, 0]][k];
  return [[x + c * r, y + s * r, 1], [x + (c - s) * r * 0.25, y + (s + c) * r * 0.25]];
});
// A request goes to the AI, which works down the list with the client's own tools and ticks each step off.
const agents: Drawing = {
  w: 320,
  h: 224,
  line: [[160, 18], [140, 30], [112, 44, 1], [112, 96, 1], [64, 96, 1], [42, 118, 1], [44, 96, 1], [28, 96, 1], [28, 44, 1], [112, 44, 1], [112, 96, 1], [92, 96, 1], ...arc(80, 162, 32, -70, -630), [126, 186], [150, 166, 1], [150, 206, 1], [292, 206, 1], [292, 50, 1], [150, 50, 1], [150, 166, 1]],
  cuts: [
    { fill: 'cream', pts: [[34, 51, 1], [119, 50, 1], [118, 103, 1], [68, 103, 1], [45, 127, 1], [48, 103, 1], [35, 103, 1]] },
    { fill: 'cream', pts: [[157, 57, 1], [300, 55, 1], [298, 214, 1], [156, 212, 1]] },
    { fill: 'marigold', pts: arc(84, 167, 31, 0, 330) },
    { fill: 'bg', pts: spark(80, 162, 18) },
    ...[86, 130, 174].map((y) => ({ fill: 'leaf', pts: arc(267, y + 1, 15, 0, 330) })),
  ],
  extra: 'M42 62h56M42 77h36M166 77h26v18h-26zM166 78l13 9 13-9M204 86h32M166 122h26v18h-26zM166 129h26M173 117v6M185 117v6M204 130h32M168 162h14l8 8v18h-22zM174 176h9M204 174h32',
  ticks: [[266, 86], [266, 130], [266, 174]],
};

const product: Drawing = {
  w: 320,
  h: 224,
  line: [[160, 18], [160, 48, 1], [284, 48, 1], [284, 194, 1], [36, 194, 1], [36, 48, 1], [160, 48, 1], [178, 84], ...spark(216, 138, 40), [216, 98, 1]],
  cuts: [
    { fill: 'cream', pts: [[42, 56, 1], [292, 53, 1], [290, 202, 1], [43, 200, 1]] },
    { fill: 'marigold', pts: spark(221, 143, 41) },
  ],
  extra: 'M36 74h248M52 61h.1M64 61h.1M76 61h.1M56 104h64M56 126h86M56 148h74M56 170h48',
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

export const art = { answers, agents, product, plane, olive };
export type ArtName = keyof typeof art;

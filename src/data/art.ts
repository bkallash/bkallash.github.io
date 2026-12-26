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
  /** Has a tick in it, which Arabic doesn't mirror. */
  upright?: boolean;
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
const answers: Drawing = {
  w: 320,
  h: 224,
  line: [[160, 18], [166, 40], [190, 48, 1], [250, 48, 1], [284, 82, 1], [284, 190, 1], [190, 190, 1], [190, 48, 1], [190, 128, 1], [168, 122], [146, 130, 1], [146, 92, 1], [36, 92, 1], [36, 164, 1], [56, 164, 1], [56, 190, 1], [82, 164, 1], [146, 164, 1], [146, 130, 1]],
  cuts: [
    { fill: 'cream', pts: [[196, 56, 1], [248, 53, 1], [292, 88, 1], [290, 198, 1], [195, 196, 1]] },
    { fill: 'cream', pts: [[43, 99, 1], [153, 97, 1], [152, 171, 1], [88, 170, 1], [61, 198, 1], [62, 171, 1], [42, 170, 1]] },
    { fill: 'tomato', pts: [[203, 112, 1], [274, 110, 1], [275, 132, 1], [204, 133, 1]] },
    { fill: 'tomato', pts: [[50, 130, 1], [124, 129, 1], [125, 150, 1], [51, 151, 1]] },
  ],
  extra: 'M250 48v34h34M206 96h32M206 151h62M206 170h42M52 112h72',
};

const disc = (x: number, y: number, r: number): Pt[] => arc(x + 4, y + 5, r, 0, 330);
const agents: Drawing = {
  w: 320,
  h: 224,
  upright: true,
  line: [[160, 18], [120, 32], ...arc(58, 90, 29, -90, -630), ...arc(160, 90, 29, 90, -270), ...arc(262, 90, 29, 90, -270), [298, 134], [290, 180], [236, 206], [160, 210], [122, 190], [128, 168], [140, 168], [157, 188, 1], [196, 142, 1]],
  cuts: [...[58, 160, 262].map((x) => ({ fill: 'cream', pts: disc(x, 90, 28) })), { fill: 'marigold', pts: disc(158, 168, 26) }],
  extra: 'M44 81h28v19H44zM44 82l14 10 14-10M149 75h14l9 9v22h-23zM156 92h9M248 80h28v23h-28zM248 88h28M255 75v6M269 75v6',
};

const product: Drawing = {
  w: 320,
  h: 224,
  line: [[160, 18], [160, 48, 1], [284, 48, 1], [284, 194, 1], [36, 194, 1], [36, 48, 1], [160, 48, 1], [178, 84], [216, 98, 1], [226, 128], [256, 138, 1], [226, 148], [216, 178, 1], [206, 148], [176, 138, 1], [206, 128], [216, 98, 1]],
  cuts: [
    { fill: 'cream', pts: [[42, 56, 1], [292, 53, 1], [290, 202, 1], [43, 200, 1]] },
    { fill: 'marigold', pts: [[220, 102, 1], [230, 133], [262, 143, 1], [231, 153], [221, 184, 1], [211, 153], [180, 143, 1], [211, 132]] },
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

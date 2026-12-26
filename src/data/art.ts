// The site's drawings: each is one continuous line (points joined by a smooth curve) over cut-paper shapes.
// A point is [x, y], or [x, y, 1] for a sharp corner. Everything here runs at build time.
type Pt = number[];
export interface Drawing {
  w: number;
  h: number;
  line: Pt[];
  /** Paper shapes behind the line. `cls` lets CSS animate one. */
  cuts: { fill: string; pts: Pt[]; cls?: string }[];
  /** Small extra strokes that are not part of the one line: in the line's colour, and in the page colour. */
  extra?: string;
  marks?: string;
  /** Eyes: a ring radius (0 for none) and a pupil that follows the cursor. */
  eyes?: { x: number; y: number; ring: number; r: number }[];
  /** Height of the ground line. Where the line starts or ends on it, it runs on past the edge of the window. */
  ground?: number;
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

const mirror = (p: Pt[], w = 400) => p.map(([x, y, c]) => [w - x, y, c]).reverse();
const shift = (p: Pt[], dx: number, dy: number) => p.map(([x, y, c]) => [x + dx, y + dy, c]);
function arc(cx: number, cy: number, r: number, from: number, to: number): Pt[] {
  const n = Math.ceil(Math.abs(to - from) / 30);
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = ((from + ((to - from) * i) / n) * Math.PI) / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
}
/** A tapering arm or tail: down one side of its centre line to the tip, back up the other. */
function limb(c: Pt[], w: number): Pt[] {
  const [near, far]: [Pt[], Pt[]] = [[], []];
  c.forEach(([x, y], i) => {
    const [a, b] = [c[Math.max(0, i - 1)], c[Math.min(c.length - 1, i + 1)]];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const [nx, ny] = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l];
    const half = (w * (1 - i / (c.length - 1)) ** 0.8) / 2 + 1.5;
    near.push([x - nx * half, y - ny * half]);
    far.unshift([x + nx * half, y + ny * half]);
  });
  return [...near, ...far];
}
/** A leaf that leaves the stem at (x, y), and comes back to it. */
function leaf(x: number, y: number, angle: number, len: number, w: number): Pt[] {
  const a = (angle * Math.PI) / 180;
  const at = (u: number, v: number, c?: number): Pt => [x + len * u * Math.cos(a) - v * Math.sin(a), y + len * u * Math.sin(a) + v * Math.cos(a), c ?? 0];
  return [at(0, 0, 1), at(0.3, -w * 0.8), at(0.62, -w * 0.75), at(1, 0, 1), at(0.62, w * 0.75), at(0.3, w * 0.8), at(0, 0, 1)];
}

/* Parrot: its talk is the scribble the line starts with. */
const talk: Pt[] = [0, 1, 2, 3, 4].flatMap((i) => {
  const [x, h] = [8 + i * 48, 14 + i * 7];
  return [[x, 238 + (i % 2) * 4], [x + 30, 232 - h * 0.2], [x + 38, 232 - h * 1.6], [x + 22, 232 - h * 2.05], [x + 11, 232 - h], [x + 26, 243]];
});
const parrot: Drawing = {
  w: 640,
  h: 610,
  line: [
    ...talk, [262, 244], [292, 234], [320, 210, 1], [312, 236], [296, 252, 1], [318, 264], [318, 300], [324, 356], [352, 412], [390, 444], [410, 478], [428, 540], [452, 594, 1],
    [464, 520], [468, 440], [476, 350], [470, 260], [448, 170], [406, 118], [354, 110], [314, 134], [284, 162], [270, 200], [280, 228, 1], [292, 210], [320, 206], [352, 224], [374, 262],
    [362, 320], [384, 380], [434, 426], [452, 344], [430, 282], [394, 270], [402, 344], [444, 432], [510, 488], [566, 490], [606, 478], [626, 476], [640, 476],
  ],
  cuts: [
    { fill: 'tomato', pts: [[300, 150], [350, 96], [414, 102], [466, 170], [490, 270], [486, 380], [478, 480], [464, 608, 1], [420, 524], [386, 450], [330, 398], [304, 320], [312, 240]] },
    { fill: 'sky', pts: [[364, 254, 1], [432, 268], [466, 340], [452, 452, 1], [390, 402], [358, 340]] },
    { fill: 'marigold', pts: [[320, 124, 1], [326, 210, 1], [308, 262, 1], [292, 250], [298, 226], [276, 240, 1], [260, 204], [280, 154]] },
  ],
  eyes: [{ x: 366, y: 164, ring: 18, r: 7 }],
  ground: 476,
};

/* Owl on an open book. */
const owlHalf: Pt[] = [[132, 336], [108, 290], [96, 230], [96, 150], [90, 66, 1], [126, 98], [168, 112]];
const owl: Drawing = {
  w: 400,
  h: 400,
  line: [
    [0, 352], [60, 353], [116, 352], ...owlHalf, [193, 146], ...arc(148, 170, 44, 0, 385), [200, 228, 1], ...arc(252, 170, 44, 155, 540), [207, 146], ...mirror(owlHalf).slice(0, -1),
    [262, 338], [200, 350], [152, 330], [136, 290], [140, 264, 1], [155, 282], [170, 264, 1], [185, 282], [200, 264, 1], [215, 282], [230, 264, 1], [245, 282], [260, 264, 1], [264, 304], [256, 338], [284, 352], [340, 353], [400, 352],
  ],
  cuts: [
    { fill: 'cream', pts: [[66, 336, 1], [130, 326], [200, 346, 1], [270, 326], [334, 336, 1], [340, 386, 1], [270, 376], [200, 394, 1], [130, 376], [60, 386, 1]] },
    { fill: 'marigold', pts: [[82, 54, 1], [150, 96], [238, 92], [320, 48, 1], [328, 170], [320, 280], [272, 344], [172, 354], [102, 310], [76, 220]] },
    { fill: 'tomato', pts: [[182, 196, 1], [224, 192, 1], [204, 242, 1]] },
  ],
  marks: 'M200 362v22M82 350q24-8 44-5M80 364q50-14 98 4M320 350q-24-8-44-5M322 364q-50-14-98 4',
  eyes: [{ x: 148, y: 170, ring: 0, r: 12 }, { x: 252, y: 170, ring: 0, r: 12 }],
  ground: 352,
};

/* Octopus with a tool in each arm. */
const armUp = limb([[128, 212], [98, 238], [62, 236], [40, 208], [42, 176], [60, 170]], 30);
const armDown = limb([[164, 236], [152, 284], [122, 316], [90, 318], [76, 298], [90, 284], [104, 294]], 30);
const octoHead: Pt[] = [[114, 194], [108, 142], [132, 86], [200, 60], [268, 86], [292, 142], [286, 194]];
const octopus: Drawing = {
  w: 400,
  h: 400,
  line: [[0, 352], [70, 353], [140, 352], [178, 334], [184, 290], ...armDown, ...armUp, ...octoHead, ...mirror(armUp), ...mirror(armDown), [216, 290], [222, 334], [260, 352], [330, 353], [400, 352]],
  cuts: [
    { fill: 'tomato', pts: [[104, 214], [94, 138], [128, 68], [208, 44], [286, 78], [308, 146], [294, 214], [262, 262], [200, 272], [138, 262]] },
    ...[shift(armUp, -4, 5), shift(armDown, -4, 5), shift(mirror(armUp), 6, 5), shift(mirror(armDown), 6, 5)].map((pts) => ({ fill: 'tomato', pts })),
    { fill: 'marigold', pts: [[14, 106, 1], [74, 100, 1], [78, 148, 1], [16, 150, 1]] },
    { fill: 'sky', pts: arc(356, 124, 29, 0, 330) },
    { fill: 'pink', pts: [[22, 280, 1], [62, 276, 1], [66, 330, 1], [24, 334, 1]] },
    { fill: 'leaf', pts: [[338, 280, 1], [380, 284, 1], [376, 318, 1], [354, 318, 1], [340, 332, 1]] },
  ],
  // Envelope, clock, document, chat bubble.
  extra: 'M18 104h56v42H18ZM18 106l28 22 28-22M356 98a26 26 0 1 0 .1 0M356 108v17l11 7M27 282h34v48H27ZM35 294h18M35 304h18M35 314h10M341 282h36v32h-20l-12 12v-12h-4Z',
  eyes: [{ x: 170, y: 152, ring: 20, r: 8 }, { x: 230, y: 152, ring: 20, r: 8 }],
  ground: 352,
};

/* Chameleon in an app window. */
const tail = limb([[146, 266], [110, 290], [68, 286], [42, 254], [48, 216], [80, 200], [108, 216], [110, 242], [90, 254], [76, 242]], 32);
const chameleon: Drawing = {
  w: 400,
  h: 400,
  line: [
    [0, 352], [70, 353], [132, 352], [158, 338], [164, 306], ...tail, [150, 220], [184, 184], [230, 164], [264, 148], [286, 100, 1], [320, 142], [352, 180], [366, 198], [352, 210], [318, 210, 1],
    [350, 220], [334, 234], [306, 240], [294, 268], [300, 312], [286, 340], [302, 354], [272, 354], [262, 318], [250, 282], [214, 288], [190, 304], [194, 336], [180, 353], [230, 353], [320, 353], [400, 352],
  ],
  cuts: [
    { fill: 'pink', pts: [[84, 58, 1], [386, 50, 1], [390, 352, 1], [88, 356, 1]] },
    { fill: 'leaf', cls: 'skin', pts: [[136, 246], [174, 178], [250, 142], [288, 84, 1], [334, 140], [376, 200], [334, 242], [300, 268], [252, 298], [180, 306], [108, 308], [54, 294], [28, 240], [58, 194], [112, 204], [118, 246]] },
  ],
  extra: 'M92 84H382M106 70h.1M122 70h.1M138 70h.1',
  eyes: [{ x: 310, y: 176, ring: 21, r: 7 }],
  ground: 352,
};

/* Paper plane: the line ends in a message sent. */
const plane: Drawing = {
  w: 420,
  h: 260,
  line: [[0, 214], [14, 214], [76, 218], [140, 200], [176, 146], [150, 108], [116, 130], [128, 180], [190, 196], [262, 164], [296, 128, 1], [404, 24, 1], [232, 84, 1], [276, 118, 1], [404, 24, 1], [330, 172, 1], [296, 128, 1], [292, 176, 1], [312, 150, 1]],
  cuts: [{ fill: 'cream', pts: [[226, 78, 1], [414, 14, 1], [336, 182, 1], [300, 138, 1], [288, 184, 1], [276, 122, 1]] }],
  ground: 214,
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

export const art = { parrot, owl, octopus, chameleon, plane, olive };
export type ArtName = keyof typeof art;

// The favicon is the About page's olive branch, drawn from the same data, with a thicker line so it reads at 16px.
import { art, smooth } from '../data/art';

const colors: Record<string, string> = { cream: '#fff3df', marigold: '#ffb627', tomato: '#ff6242', leaf: '#2fb67c' };
const a = art.olive;

export function GET() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-23 4 420 420"><rect x="-23" y="4" width="420" height="420" rx="88" fill="#12142b"/>${a.cuts
    .map((c) => `<path fill="${colors[c.fill]}" d="${smooth(c.pts, true)}"/>`)
    .join('')}<g fill="none" stroke="${colors.cream}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"><path d="${smooth(a.line)}"/><path d="${a.extra}"/></g></svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
}

type Pt = [number, number];
type Cubic = [Pt, Pt, Pt, Pt];

const f = (n: number) => n.toFixed(2);

/** A pen stroke: follows joined cubic curves, swelling to `width` and tapering to hairlines at both ends. */
function penStroke(start: Pt, curves: [Pt, Pt, Pt][], width: number, hair = 0.35) {
  const pts: Pt[] = [];
  let from = start;
  curves.forEach(([c1, c2, to], n) => {
    const b: Cubic = [from, c1, c2, to];
    for (let i = n ? 1 : 0; i <= 24; i++) {
      const t = i / 24;
      const u = 1 - t;
      const at = (k: 0 | 1) => u ** 3 * b[0][k] + 3 * u * u * t * b[1][k] + 3 * u * t * t * b[2][k] + t ** 3 * b[3][k];
      pts.push([at(0), at(1)]);
    }
    from = to;
  });
  const left: string[] = [];
  const right: string[] = [];
  pts.forEach(([x, y], i) => {
    const a = pts[Math.max(0, i - 1)];
    const c = pts[Math.min(pts.length - 1, i + 1)];
    const len = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1;
    const w = (hair + (width - hair) * Math.sin((Math.PI * i) / (pts.length - 1)) ** 1.4) / 2;
    const nx = (-(c[1] - a[1]) / len) * w;
    const ny = ((c[0] - a[0]) / len) * w;
    left.push(`${f(x + nx)} ${f(y + ny)}`);
    right.unshift(`${f(x - nx)} ${f(y - ny)}`);
  });
  return `M${left.join('L')}L${right.join('L')}Z`;
}

/** Leaf growing from the origin along +x, one unit long. */
const LEAF = 'M0 0C.22-.3.66-.32 1 0C.7.2.26.22 0 0Z';

function Gold({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#8f6626" />
      <stop offset=".35" stopColor="#d3a958" />
      <stop offset=".55" stopColor="#a87c34" />
      <stop offset=".8" stopColor="#d9b56a" />
      <stop offset="1" stopColor="#8f6626" />
    </linearGradient>
  );
}

const ROSE_TONES = {
  wine: ['#6a1229', '#8a2039', '#a53650', '#5a0e21'],
  blush: ['#d99a9d', '#e8b6b5', '#f3d0cb', '#b9696f'],
};

/** A small garden rose seen from above, radius ~1 before scaling. */
function Rose({ x, y, r, tone, turn = 0 }: { x: number; y: number; r: number; tone: keyof typeof ROSE_TONES; turn?: number }) {
  const [outer, mid, inner, line] = ROSE_TONES[tone];
  const ring = (n: number, dist: number, size: number, fill: string, offset: number) =>
    Array.from({ length: n }, (_, i) => {
      const a = ((i * 360) / n + offset) * (Math.PI / 180);
      return <circle key={`${dist}-${i}`} cx={f(Math.cos(a) * dist)} cy={f(Math.sin(a) * dist)} r={size} fill={fill} stroke={line} strokeWidth=".035" strokeOpacity=".55" />;
    });
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${r})`}>
      <g>
        {ring(5, 0.52, 0.5, outer, 0)}
        {ring(5, 0.32, 0.42, mid, 36)}
        {ring(3, 0.15, 0.32, inner, 10)}
        <path d="M-.2.02C-.18-.22.2-.24.2.02C.2.2-.08.2-.07.03C-.06-.07.08-.06.07.03" fill="none" stroke={line} strokeWidth=".06" strokeLinecap="round" />
      </g>
    </g>
  );
}

/* Right half of the flourish; the left is its mirror image. */
const FLOURISH_STROKES = [
  penStroke([174, 31], [[[196, 8], [226, 10], [250, 27]], [[268, 39], [292, 38], [314, 25]]], 2.6),
  penStroke([190, 20], [[[202, 38], [226, 48], [239, 37]], [[248, 28], [238, 17], [229, 23]], [[223, 28], [229, 35], [234, 30]]], 2),
  penStroke([246, 24], [[[256, 9], [278, 5], [282, 17]], [[284, 26], [272, 28], [272, 20]]], 1.6),
];
const FLOURISH_LEAVES: [number, number, number, number][] = [
  [205, 16, -52, 11],
  [218, 14.5, -28, 10],
  [287, 35, 42, 9],
  [297, 32.5, -48, 8],
];

/** Symmetrical calligraphic divider with a rose at its heart. */
export function Flourish({ className }: { className?: string }) {
  const half = (
    <>
      {FLOURISH_STROKES.map((d) => <path key={d} d={d} />)}
      {FLOURISH_LEAVES.map(([x, y, a, s]) => <path key={x} d={LEAF} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} />)}
    </>
  );
  return (
    <svg className={className} viewBox="0 0 320 56" aria-hidden>
      <defs><Gold id="fl-gold" /></defs>
      <g fill="url(#fl-gold)">
        <g>{half}</g>
        <g transform="translate(320 0) scale(-1 1)">{half}</g>
        {[-32, 0, 32].map((a) => (
          <g key={a}>
            <path d={LEAF} transform={`translate(166 30) rotate(${a}) scale(15)`} />
            <path d={LEAF} transform={`translate(154 30) rotate(${180 + a}) scale(15)`} />
          </g>
        ))}
      </g>
      <Rose x={160} y={30} r={9.5} tone="wine" turn={-90} />
    </svg>
  );
}

/** The couple's gold floral crest, with a glint of light that sweeps across it. */
export function Monogram({ a, b }: { a: string; b: string }) {
  return (
    <div className="monogram">
      <img src="/journey/monogram-dc.webp" width={720} height={720} alt={`${a} and ${b}`} />
      <span className="mono-shine" aria-hidden><i /></span>
    </div>
  );
}

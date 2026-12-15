import { memo, useMemo } from 'react';

/**
 * Original vector illustration: Baghdad at night on the Tigris.
 * Landmarks (simplified silhouettes): Baghdad Tower, the Martyr's Monument
 * (split turquoise dome), golden domes and minarets, the Freedom Monument,
 * a suspension bridge, modern towers and date palms on the near bank.
 * Everything is static SVG; motion is CSS only and is disabled for
 * prefers-reduced-motion. ViewBox 1600×900, horizon at y = 575.
 */

const H = 575; // horizon

function rng(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type B = { x: number; w: number; h: number };

function skyline(seed: number, from: number, to: number, minH: number, maxH: number, gaps: [number, number][] = []): B[] {
  const r = rng(seed);
  const out: B[] = [];
  let x = from;
  while (x < to) {
    const w = 14 + r() * 34;
    const fade = 1 - Math.max(0, (x - (to - 260)) / 260); // buildings shrink towards the open sky side
    const h = (minH + r() * (maxH - minH)) * Math.max(0.25, fade);
    if (!gaps.some(([a, b]) => x + w > a && x < b)) out.push({ x, w, h });
    x += w + r() * 4;
  }
  return out;
}

function windows(bs: B[], seed: number, density: number) {
  const r = rng(seed);
  const warm: { x: number; y: number }[] = [];
  const cool: { x: number; y: number }[] = [];
  bs.forEach(b => {
    for (let y = H - b.h + 8; y < H - 6; y += 9) {
      for (let x = b.x + 4; x < b.x + b.w - 4; x += 7) {
        const v = r();
        if (v < density) (v < density * 0.12 ? cool : warm).push({ x, y });
      }
    }
  });
  return { warm, cool };
}

function Palm({ x, y, s, flip = 1 }: { x: number; y: number; s: number; flip?: number }) {
  // Trunk bends slightly; fronds are simple strokes.
  const top = { x: x + 12 * s * flip, y: y - 150 * s };
  const fronds = [
    [-70, 18], [-55, 38], [-30, 52], [10, 56], [45, 44], [68, 22], [-80, -4], [78, 0], [-20, -22], [25, -20],
  ];
  return (
    <g>
      <path d={`M ${x} ${y} Q ${x + 4 * s * flip} ${y - 80 * s} ${top.x} ${top.y}`} stroke="#03080A" strokeWidth={7 * s} fill="none" strokeLinecap="round" />
      {fronds.map(([dx, dy], i) => (
        <path
          key={i}
          d={`M ${top.x} ${top.y} Q ${top.x + dx * 0.55 * s} ${top.y - 26 * s} ${top.x + dx * s} ${top.y + dy * s}`}
          stroke="#03080A"
          strokeWidth={4.2 * s}
          fill="none"
          strokeLinecap="round"
        />
      ))}
    </g>
  );
}

function BaghdadScene() {
  const data = useMemo(() => {
    const far = skyline(7, 0, 1060, 24, 70);
    const mid = skyline(21, 0, 980, 40, 150, [[205, 300], [505, 640], [700, 860], [80, 175]]);
    const towers = [
      { x: 330, w: 34, h: 205 }, { x: 368, w: 26, h: 245 }, { x: 398, w: 38, h: 180 }, { x: 440, w: 24, h: 150 },
      { x: 655, w: 30, h: 160 }, { x: 870, w: 40, h: 120 }, { x: 915, w: 26, h: 92 },
    ];
    const w1 = windows(far, 3, 0.1);
    const w2 = windows([...mid, ...towers], 11, 0.26);
    const r = rng(99);
    const stars = Array.from({ length: 70 }, () => ({ x: r() * 1600, y: r() * 420, o: 0.15 + r() * 0.5, s: r() < 0.1 ? 1.4 : 0.8 }));
    return { far, mid, towers, w1, w2, stars };
  }, []);

  return (
    <svg className="bf-scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMinYMax slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#040608" />
          <stop offset="0.55" stopColor="#07101A" />
          <stop offset="0.66" stopColor="#0C1A22" />
        </linearGradient>
        <radialGradient id="glowWarm" cx="0.24" cy="0.66" r="0.42">
          <stop offset="0" stopColor="#E3A35F" stopOpacity="0.36" />
          <stop offset="0.45" stopColor="#B36B3A" stopOpacity="0.12" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="glowTeal" cx="0.36" cy="0.64" r="0.34">
          <stop offset="0" stopColor="#18C8C6" stopOpacity="0.22" />
          <stop offset="1" stopColor="#18C8C6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="river" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#10262C" />
          <stop offset="0.35" stopColor="#0A1A20" />
          <stop offset="1" stopColor="#050C10" />
        </linearGradient>
        <linearGradient id="dome" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5FF0E6" />
          <stop offset="0.5" stopColor="#18A8A6" />
          <stop offset="1" stopColor="#0B4F53" />
        </linearGradient>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFE3A3" />
          <stop offset="0.55" stopColor="#D59A3E" />
          <stop offset="1" stopColor="#7A4E14" />
        </linearGradient>
        <linearGradient id="fog" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0E1E24" stopOpacity="0" />
          <stop offset="0.5" stopColor="#12262C" stopOpacity="0.55" />
          <stop offset="1" stopColor="#0E1E24" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="stream" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#82FFD4" stopOpacity="0" />
          <stop offset="0.5" stopColor="#82FFD4" />
          <stop offset="1" stopColor="#18C8C6" stopOpacity="0.2" />
        </linearGradient>
        <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <clipPath id="riverClip">
          <path d={`M 372 ${H + 2} C 320 650, 170 760, 0 900 L 1600 900 C 1180 800, 640 700, 478 ${H + 2} Z`} />
        </clipPath>
      </defs>

      {/* Sky and atmosphere */}
      <rect width="1600" height="900" fill="url(#sky)" />
      <g className="bf-stars">
        {data.stars.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#DDEFF0" opacity={s.o} />)}
      </g>
      <rect width="1600" height="900" fill="url(#glowWarm)" />
      <rect width="1600" height="900" fill="url(#glowTeal)" />

      <g className="bf-layer bf-layer-far">
        {/* Far skyline */}
        {data.far.map((b, i) => <rect key={i} x={b.x} y={H - b.h} width={b.w} height={b.h + 2} fill="#0B151A" />)}
        <g fill="#F0C27B" opacity="0.45">{data.w1.warm.map((w, i) => <rect key={i} x={w.x} y={w.y} width="2.4" height="3" />)}</g>
        <rect y={H - 90} width="1600" height="130" fill="url(#fog)" />
      </g>

      <g className="bf-layer bf-layer-mid">
        {/* Baghdad Tower */}
        <g>
          <path d={`M 246 ${H} L 252 300 L 262 300 L 268 ${H} Z`} fill="#0A1318" />
          <ellipse cx="257" cy="290" rx="26" ry="14" fill="#0D191F" />
          <ellipse cx="257" cy="272" rx="20" ry="9" fill="#0D191F" />
          <rect x="242" y="283" width="30" height="3" fill="#F0C27B" opacity="0.75" />
          <rect x="246" y="268" width="22" height="2" fill="#82FFD4" opacity="0.7" />
          <rect x="255.5" y="196" width="3" height="70" fill="#0D191F" />
          <circle className="bf-beacon" cx="257" cy="194" r="3" fill="#FF6B5E" />
        </g>

        {/* Golden domes and minarets */}
        <g>
          <rect x="92" y={H - 70} width="74" height="70" fill="#0A1318" />
          <path d={`M 98 ${H - 70} Q 98 ${H - 132} 129 ${H - 146} Q 160 ${H - 132} 160 ${H - 70} Z`} fill="url(#gold)" />
          <rect x="127.5" y={H - 166} width="3" height="22" fill="#E8B964" />
          <circle cx="129" cy={H - 168} r="3.2" fill="#FFE3A3" />
          {[84, 168].map(x => (
            <g key={x}>
              <rect x={x} y={H - 175} width="9" height="175" fill="#0B161B" />
              <rect x={x - 2} y={H - 132} width="13" height="6" fill="url(#gold)" />
              <path d={`M ${x} ${H - 175} L ${x + 4.5} ${H - 196} L ${x + 9} ${H - 175} Z`} fill="url(#gold)" />
            </g>
          ))}
          <ellipse cx="129" cy={H - 100} rx="90" ry="70" fill="#E3A35F" opacity="0.08" filter="url(#soft)" />
        </g>

        {/* Mid skyline and modern towers */}
        {data.mid.map((b, i) => <rect key={i} x={b.x} y={H - b.h} width={b.w} height={b.h + 2} fill="#0A1217" />)}
        {data.towers.map((b, i) => (
          <g key={i}>
            <rect x={b.x} y={H - b.h} width={b.w} height={b.h + 2} fill="#0B151B" />
            <rect x={b.x} y={H - b.h} width="1.5" height={b.h} fill="#82FFD4" opacity="0.18" />
          </g>
        ))}
        <g fill="#F4CB8A" className="bf-windows">{data.w2.warm.map((w, i) => <rect key={i} x={w.x} y={w.y} width="2.6" height="3.4" opacity="0.7" />)}</g>
        <g fill="#82FFD4" opacity="0.8">{data.w2.cool.map((w, i) => <rect key={i} x={w.x} y={w.y} width="2.6" height="3.4" />)}</g>

        {/* Martyr's Monument: split turquoise dome on a platform */}
        <g>
          <rect x="505" y={H - 14} width="140" height="14" fill="#0B161B" />
          <path d={`M 515 ${H - 14} A 46 62 0 0 1 568 ${H - 120} L 568 ${H - 14} Z`} fill="url(#dome)" />
          <path d={`M 582 ${H - 14} L 582 ${H - 126} A 46 62 0 0 1 636 ${H - 20} L 636 ${H - 14} Z`} fill="url(#dome)" opacity="0.92" />
          <rect x="571" y={H - 104} width="8" height="90" fill="#F0C27B" opacity="0.6" />
          <ellipse cx="575" cy={H - 60} rx="90" ry="70" fill="#18C8C6" opacity="0.12" filter="url(#soft)" />
        </g>

        {/* Freedom Monument: long slab on short pillars */}
        <g>
          <rect x="712" y={H - 56} width="136" height="30" fill="#0D1A20" />
          <g stroke="#2A4A50" strokeWidth="1.2" opacity="0.9">
            {Array.from({ length: 14 }, (_, i) => <line key={i} x1={720 + i * 9.4} y1={H - 52} x2={720 + i * 9.4} y2={H - 30} />)}
          </g>
          <rect x="722" y={H - 26} width="6" height="26" fill="#0A1318" />
          <rect x="832" y={H - 26} width="6" height="26" fill="#0A1318" />
          <rect x="712" y={H - 58} width="136" height="2" fill="#F0C27B" opacity="0.5" />
        </g>
      </g>

      {/* Tigris */}
      <g className="bf-layer bf-layer-river">
        <path d={`M 372 ${H + 2} C 320 650, 170 760, 0 900 L 1600 900 C 1180 800, 640 700, 478 ${H + 2} Z`} fill="url(#river)" />
        <g clipPath="url(#riverClip)">
          {/* Reflections of the lit city */}
          <g className="bf-reflect" filter="url(#soft)">
            <rect x="96" y={H + 6} width="66" height="160" fill="#E3A35F" opacity="0.2" />
            <rect x="246" y={H + 6} width="22" height="220" fill="#F0C27B" opacity="0.16" />
            <rect x="515" y={H + 6} width="120" height="180" fill="#18C8C6" opacity="0.2" />
            <rect x="330" y={H + 6} width="110" height="150" fill="#F4CB8A" opacity="0.1" />
          </g>
          <g className="bf-ripples" stroke="#9FD9D6" strokeWidth="1" opacity="0.16">
            {Array.from({ length: 16 }, (_, i) => {
              const y = H + 14 + i * i * 1.25;
              return <line key={i} x1={300 - i * 18} y1={y} x2={560 + i * 46} y2={y} strokeDasharray={`${18 + i * 3} ${30 + i * 5}`} />;
            })}
          </g>
          {/* Data streams travelling down the river */}
          <g filter="url(#glow)" fill="none" strokeLinecap="round">
            <path className="bf-stream" d={`M 420 ${H + 3} C 400 640, 330 760, 210 900`} stroke="url(#stream)" strokeWidth="2.2" pathLength={100} />
            <path className="bf-stream bf-stream-2" d={`M 430 ${H + 3} C 450 650, 560 770, 760 900`} stroke="#18C8C6" strokeWidth="1.8" pathLength={100} />
            <path className="bf-stream bf-stream-3" d={`M 425 ${H + 3} C 420 660, 420 780, 470 900`} stroke="#82FFD4" strokeWidth="1.6" pathLength={100} />
            <path className="bf-stream bf-stream-4" d={`M 436 ${H + 3} C 520 640, 820 760, 1150 900`} stroke="#18C8C6" strokeWidth="1.4" pathLength={100} />
          </g>
        </g>
      </g>

      {/* Suspension bridge across the river */}
      <g className="bf-layer bf-layer-bridge">
        <path d={`M 200 640 L 760 610`} stroke="#0A1419" strokeWidth="7" />
        <path d={`M 200 646 L 760 616`} stroke="#13252B" strokeWidth="2" />
        {[350, 600].map(x => (
          <g key={x}>
            <rect x={x - 4} y={x === 350 ? 548 : 536} width="8" height={x === 350 ? 92 : 82} fill="#0A1419" />
            <circle cx={x} cy={x === 350 ? 546 : 534} r="2.2" fill="#FF6B5E" className="bf-beacon" />
          </g>
        ))}
        <g fill="none" stroke="#2C4C52" strokeWidth="1.3">
          <path d="M 200 638 Q 275 600 350 550" />
          <path d="M 350 550 Q 475 640 600 538" />
          <path d="M 600 538 Q 680 590 760 608" />
        </g>
        <g fill="#F4CB8A">
          {Array.from({ length: 22 }, (_, i) => {
            const x = 210 + i * 25;
            return <circle key={i} cx={x} cy={640 - ((x - 200) / 560) * 30 - 4} r="1.4" opacity="0.85" />;
          })}
        </g>
        <path className="bf-traffic" d="M 200 642 L 760 612" stroke="#82FFD4" strokeWidth="1.6" fill="none" pathLength={100} />
      </g>

      {/* Near bank with date palms */}
      <g className="bf-layer bf-layer-near">
        <path d="M 0 700 C 60 690, 120 720, 170 780 C 200 820, 230 860, 250 900 L 0 900 Z" fill="#03080A" />
        <Palm x={60} y={735} s={1.05} />
        <Palm x={138} y={770} s={0.85} flip={-1} />
        <Palm x={22} y={760} s={0.7} flip={-1} />
        <path d="M 1600 860 C 1500 850, 1420 870, 1360 900 L 1600 900 Z" fill="#03080A" />
      </g>
    </svg>
  );
}

export default memo(BaghdadScene);

'use client';

import { AETHYRS, TIER_COLORS, ARC } from '../data/aethyrs';
import { toRad } from '../data/utils';

export default function AethyrRings({ selNum, onSelect }) {
  const W = 320, H = 320, cx = 160, cy = 160, mn = 10, mx = 148;

  const hept = r => [0,1,2,3,4,5,6].map(i => {
    const a = toRad(i * 360 / 7 - 90);
    return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
  }).join(' ');

  return (
    <svg width={W} height={H} style={{ display: 'block', maxWidth: '100%', overflow: 'visible' }}>
      <defs>
        <filter id="gr">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feComposite in="SourceGraphic" in2="b" operator="over" />
        </filter>
        <radialGradient id="bgR" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="#1a0f30" />
          <stop offset="100%" stopColor="#07040e" />
        </radialGradient>
      </defs>

      <circle cx={cx} cy={cy} r={158} fill="url(#bgR)" />
      <circle cx={cx} cy={cy} r={157} fill="none" stroke="#2a2040" strokeWidth="1" />

      {/* Tier zone backgrounds */}
      {[
        { o: mn + 4  * (mx - mn) / 29, c: '#d4a843' },
        { o: mn + 14 * (mx - mn) / 29, c: '#9b7fd4' },
        { o: mn + 27 * (mx - mn) / 29, c: '#4a9eff' },
        { o: mx, c: '#4ade80' },
      ].map((z, i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={z.o} fill={`${z.c}07`} />
          <circle cx={cx} cy={cy} r={z.o} fill="none" stroke={`${z.c}20`} strokeWidth="0.6" />
        </g>
      ))}

      {/* Heptagon guides */}
      <polygon points={hept(100)} fill="none" stroke="#2a2040" strokeWidth="1" />
      <polygon points={hept(72)}  fill="none" stroke="#1e1830" strokeWidth="0.6" />

      {/* 30 rings */}
      {AETHYRS.map(a => {
        const r    = mn + ((a.num - 1) / 29) * (mx - mn);
        const tc   = TIER_COLORS[a.tier];
        const isSel = selNum === a.num;
        const isArc = a.num === ARC;
        return (
          <g key={a.num} onClick={() => onSelect(a.num)} style={{ cursor: 'pointer' }}>
            <circle cx={cx} cy={cy} r={r} fill="none"
              stroke={isSel ? tc : isArc ? '#4ade80' : `${tc}38`}
              strokeWidth={isSel ? 2.5 : isArc ? 1.8 : 0.7}
              filter={(isSel || isArc) ? 'url(#gr)' : undefined} />
            {/* Wide invisible hit area */}
            <circle cx={cx} cy={cy} r={r} fill="none" stroke="transparent" strokeWidth="10" />
          </g>
        );
      })}

      {/* Labels (selected, Arcoverde, and every 5th) */}
      {AETHYRS.map(a => {
        const r    = mn + ((a.num - 1) / 29) * (mx - mn);
        const tc   = TIER_COLORS[a.tier];
        const isSel = selNum === a.num;
        const isArc = a.num === ARC;
        if (!isSel && !isArc && a.num % 5 !== 1) return null;
        return (
          <text key={`l${a.num}`} x={cx} y={cy - r - 3} textAnchor="middle"
            fontSize={isSel ? 11 : isArc ? 9.5 : 7}
            fill={isSel ? tc : isArc ? '#4ade80' : `${tc}90`}
            fontFamily="'Share Tech Mono',monospace"
            filter={(isSel || isArc) ? 'url(#gr)' : undefined}
            onClick={() => onSelect(a.num)} style={{ cursor: 'pointer' }}>
            {a.name}
          </text>
        );
      })}

      {/* Selected pulse indicator */}
      {(() => {
        const a  = AETHYRS[selNum - 1];
        const r  = mn + ((a.num - 1) / 29) * (mx - mn);
        const tc = TIER_COLORS[a.tier];
        return (
          <g>
            <circle cx={cx} cy={cy - r} r={6} fill={tc} filter="url(#gr)" />
            <circle cx={cx} cy={cy - r} r={6} fill="none" stroke={tc} strokeWidth="1.2" opacity="0.6">
              <animate attributeName="r"       values="5;14;5"   dur="2.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.6;0;0.6" dur="2.5s" repeatCount="indefinite" />
            </circle>
          </g>
        );
      })()}

      {/* Center IAD */}
      <circle cx={cx} cy={cy} r={8} fill="#0c0918" stroke="#c9a22730" strokeWidth="1" />
      <text x={cx} y={cy + 3} textAnchor="middle" fontSize="6"
        fill="#c9a22750" fontFamily="'Share Tech Mono',monospace">IAD</text>

      {/* Cardinal labels */}
      {[{l:'N',x:cx,y:8},{l:'S',x:cx,y:H-3},{l:'L',x:W-5,y:cy+3},{l:'O',x:7,y:cy+3}].map((d, i) => (
        <text key={i} x={d.x} y={d.y} textAnchor="middle" fontSize="9"
          fill="#4a3a65" fontFamily="'Cinzel',serif">{d.l}</text>
      ))}
    </svg>
  );
}

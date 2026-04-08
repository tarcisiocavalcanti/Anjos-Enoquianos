'use client';

import { TC } from '../data/aethyrs';
import { toXY } from '../data/utils';

const CONTINENTS = [
  { c:'#9b7fd4', p:'120,88 148,76 170,72 192,75 202,84 212,82 230,79 242,85 247,95 240,108 228,112 215,116 202,120 188,122 174,118 160,114 147,108 133,100 122,94' },
  { c:'#d4a843', p:'162,125 175,120 193,118 208,122 218,128 222,142 226,165 228,190 224,218 219,243 213,265 206,282 198,292 190,297 182,292 174,280 166,262 160,240 156,215 153,190 152,163 154,140 162,125' },
  { c:'#4a9eff', p:'212,84 242,80 278,73 318,68 362,64 408,61 452,65 482,74 496,84 502,94 486,104 466,112 446,118 424,118 402,112 380,108 356,110 332,115 308,112 290,108 272,104 254,99 234,94 215,88' },
  { c:'#ff6b4a', p:'25,70 52,63 80,58 102,64 116,73 120,85 114,97 104,108 92,115 78,118 65,122 55,130 50,148 44,165 38,172 30,167 24,154 20,137 18,115 20,93 22,77' },
  { c:'#4a9eff', p:'88,170 100,162 114,158 122,164 127,176 130,196 128,220 124,242 118,262 112,280 104,298 96,308 86,306 78,296 72,280 70,258 68,232 68,205 72,180 80,170' },
  { c:'#4ade80', p:'520,222 546,213 570,210 592,216 606,228 612,244 608,256 596,264 578,268 558,266 540,258 524,246 516,232 518,222' },
];

export default function WorldMap({ aethyr, selGov, onSelGov, userPt }) {
  const W = 860, H = 420;
  const tc = TC[aethyr.th];

  return (
    <svg width="100%" viewBox={`0 0 ${W} ${H}`}
      style={{ display: 'block', background: '#08050e', border: '1px solid #2a2040', borderRadius: 2 }}>
      <defs>
        <filter id="dg">
          <feGaussianBlur stdDeviation="3.5" result="b" />
          <feComposite in="SourceGraphic" in2="b" operator="over" />
        </filter>
      </defs>

      {/* Grid lines */}
      {[...Array(13)].map((_, i) => (
        <line key={`v${i}`} x1={i*(W/12)} y1={0} x2={i*(W/12)} y2={H} stroke="#1e1830" strokeWidth="0.4" />
      ))}
      {[...Array(9)].map((_, i) => (
        <line key={`h${i}`} x1={0} y1={i*(H/8)} x2={W} y2={i*(H/8)} stroke="#1e1830" strokeWidth="0.4" />
      ))}

      {/* Equator */}
      <line x1={0} y1={H*0.5} x2={W} y2={H*0.5} stroke="#3a2a52" strokeWidth="0.8" strokeDasharray="4,8" />
      <text x={5} y={H*0.5-3} fontSize="8" fill="#3a2a52" fontFamily="'Share Tech Mono',monospace">EQ</text>

      {/* Continent outlines */}
      {CONTINENTS.map((c, i) => (
        <polygon key={i} points={c.p} fill={`${c.c}0c`} stroke={`${c.c}40`} strokeWidth="1.2" />
      ))}

      {/* Jerusalem origin */}
      {(() => {
        const { x, y } = toXY(35.22, 31.77, W, H);
        return (
          <g>
            <circle cx={x} cy={y} r={3} fill="#c9a227" stroke="#fff" strokeWidth="0.8" />
            <text x={x+6} y={y+3} fontSize="8" fill="#c9a22780" fontFamily="'Share Tech Mono',monospace">JER</text>
          </g>
        );
      })()}

      {/* Governor dots */}
      {aethyr.parts.map((p, i) => {
        const { x, y } = toXY(p.lng, p.lat, W, H);
        const isSel = selGov === p.gov;
        return (
          <g key={i} onClick={() => onSelGov(isSel ? null : p.gov)} style={{ cursor: 'pointer' }}>
            {isSel && (
              <circle cx={x} cy={y} r={18} fill="none" stroke={tc} strokeWidth="0.8" opacity="0.5">
                <animate attributeName="r"       values="8;22;8"   dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.5;0;0.5" dur="2s" repeatCount="indefinite" />
              </circle>
            )}
            <circle cx={x} cy={y} r={isSel ? 7 : 5}
              fill={isSel ? tc : `${tc}85`}
              stroke={isSel ? '#fff' : tc}
              strokeWidth={isSel ? 1.5 : 0.8}
              filter={isSel ? 'url(#dg)' : undefined} />
            <text x={x} y={y-9} textAnchor="middle"
              fontSize={isSel ? 10 : 8}
              fill={isSel ? '#fff' : `${tc}cc`}
              fontFamily="'Share Tech Mono',monospace"
              fontWeight={isSel ? '700' : '400'}>
              {p.gov}
            </text>
          </g>
        );
      })}

      {/* Arcoverde fixed marker */}
      {(() => {
        const { x, y } = toXY(-37.05, -8.42, W, H);
        return (
          <g>
            <circle cx={x} cy={y} r={4} fill="#4ade80" stroke="#fff" strokeWidth="1">
              <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
            </circle>
            <text x={x+7} y={y+3} fontSize="8" fill="#4ade80" fontFamily="'Share Tech Mono',monospace">Arcoverde</text>
          </g>
        );
      })()}

      {/* User GPS marker */}
      {userPt && (() => {
        const { x, y } = toXY(userPt.lng, userPt.lat, W, H);
        return (
          <g>
            <circle cx={x} cy={y} r={6} fill="none" stroke="#f5c842" strokeWidth="1.5" strokeDasharray="3,2" />
            <circle cx={x} cy={y} r={3} fill="#f5c842" />
            <text x={x+9} y={y+3} fontSize="8" fill="#f5c842" fontFamily="'Share Tech Mono',monospace">Você</text>
          </g>
        );
      })()}
    </svg>
  );
}

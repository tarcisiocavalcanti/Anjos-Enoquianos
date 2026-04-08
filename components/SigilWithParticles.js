'use client';

import { useRef, useCallback } from 'react';
import { buildSigil } from '../data/utils';

export default function SigilWithParticles({ name, color, size = 170 }) {
  const ref = useRef(null);
  const { path, cx, cy, hept, cR } = buildSigil(name);

  const burst = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    for (let i = 0; i < 30; i++) {
      const p = document.createElement('div');
      p.style.cssText = [
        'position:absolute',
        'width:4px',
        'height:4px',
        'border-radius:50%',
        `background:${color}`,
        'pointer-events:none',
        `left:${42 + Math.random() * 16}%`,
        `top:${42 + Math.random() * 16}%`,
        `box-shadow:0 0 8px ${color}`,
        `--px:${(Math.random() - 0.5) * 210}px`,
        `--py:${(Math.random() - 0.5) * 200 - 60}px`,
        `animation:pFloat ${3 + Math.random() * 4}s ease forwards`,
      ].join(';');
      el.appendChild(p);
      setTimeout(() => p.remove(), 7000);
    }
  }, [color]);

  const W = 200, H = 215;

  return (
    <div
      ref={ref}
      style={{ position: 'relative', display: 'inline-block', cursor: 'pointer' }}
      onClick={burst}
      title="Clique para ativar partículas"
    >
      <svg width={size} height={size} viewBox={`0 0 ${W} ${H}`} style={{ display: 'block' }}>
        <defs>
          <linearGradient id={`sg${name}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%"   stopColor={color} stopOpacity="0.9" />
            <stop offset="100%" stopColor={color} stopOpacity="0.3" />
          </linearGradient>
          <filter id={`sf${name}`}>
            <feGaussianBlur stdDeviation="3" result="b" />
            <feComposite in="SourceGraphic" in2="b" operator="over" />
          </filter>
        </defs>

        {/* Outer halo */}
        <circle cx={cx} cy={cy} r={80} fill="none" stroke={`${color}15`} strokeWidth="18" />

        {/* Heptagon */}
        <polygon points={hept} fill="none" stroke={`${color}25`} strokeWidth="1.2" />

        {/* Sigil path — animated draw */}
        <path
          d={path} fill="none"
          stroke={`url(#sg${name})`}
          strokeWidth="11"
          strokeLinejoin="round"
          strokeLinecap="round"
          filter={`url(#sf${name})`}
          style={{ strokeDasharray: 1400, strokeDashoffset: 1400, animation: 'traceSigil 3.5s ease forwards' }}
        />

        {/* Center circle */}
        <circle
          cx={cx} cy={cy} r={cR}
          fill="none" stroke={color} strokeWidth="5"
          style={{ strokeDasharray: 300, strokeDashoffset: 300, animation: 'traceSigil 2s ease 1s forwards' }}
        />
        <circle cx={cx} cy={cy} r={4} fill={color} opacity="0.85" />

        {/* Name label */}
        <text x={cx} y={H - 4} textAnchor="middle" fontSize="10"
          fill={`${color}bb`} fontFamily="'Share Tech Mono',monospace" letterSpacing="3">
          {name}
        </text>
      </svg>

      <div style={{ position: 'absolute', bottom: 0, right: 2, fontSize: 8, color: `${color}60`, fontFamily: "'Cinzel',serif" }}>
        ✦
      </div>
    </div>
  );
}

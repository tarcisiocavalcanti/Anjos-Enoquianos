'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { playTones } from '../data/utils';
import { TIER_FREQ } from '../data/aethyrs';

export default function AudioPlayer({ aethyr, tc }) {
  const [playing, setPlaying] = useState(null);
  const ctxRef = useRef(null);

  const stop = useCallback(() => {
    if (ctxRef.current) { try { ctxRef.current.close(); } catch (e) {} ctxRef.current = null; }
    setPlaying(null);
  }, []);

  const go = useCallback((freqs, label, dur) => {
    stop();
    ctxRef.current = playTones(freqs, dur);
    setPlaying(label);
    setTimeout(stop, dur * 1000);
  }, [stop]);

  useEffect(() => () => stop(), [stop]);

  const fr = TIER_FREQ[aethyr.tier];
  const buttons = [
    { l: 'Meditação',    f: [fr[0]],          d: 20, i: '◎', s: `${fr[0]} Hz` },
    { l: 'Harmônico',    f: [fr[0], fr[1]],   d: 15, i: '◈', s: `${fr[0]}+${fr[1]} Hz` },
    { l: 'Templo Pleno', f: fr,               d: 18, i: '✦', s: 'Tríade planetária' },
  ];

  return (
    <div style={{ border: `1px solid ${tc}35`, background: `${tc}08`, padding: '13px', marginBottom: 12 }}>
      <div className="tag">SOM RITUAL — {aethyr.name}</div>
      {buttons.map(b => (
        <button key={b.l}
          onClick={() => playing === b.l ? stop() : go(b.f, b.l, b.d)}
          style={{
            width: '100%', padding: '8px 11px', marginBottom: 5,
            border: `1px solid ${playing === b.l ? tc : tc + '40'}`,
            background: playing === b.l ? `${tc}20` : 'transparent',
            color: playing === b.l ? tc : '#a090be',
            cursor: 'pointer', fontFamily: "'Cinzel',serif", fontSize: 11,
            display: 'flex', alignItems: 'center', gap: 10, transition: 'all 0.2s',
          }}>
          <span style={{ fontSize: 14 }}>{b.i}</span>
          <div style={{ textAlign: 'left', flex: 1 }}>
            <div>{b.l}</div>
            <div style={{ fontSize: 9, color: playing === b.l ? `${tc}bb` : '#5a4a78', marginTop: 1 }}>{b.s}</div>
          </div>
          {playing === b.l && (
            <div style={{ display: 'flex', gap: 2, alignItems: 'flex-end' }}>
              {[3, 5, 4, 6, 3, 5].map((h, i) => (
                <div key={i} style={{
                  width: 3, background: tc, borderRadius: 2, height: h + 3,
                  animation: `bar ${0.4 + i * 0.1}s ease-in-out infinite alternate`,
                }} />
              ))}
            </div>
          )}
        </button>
      ))}
    </div>
  );
}

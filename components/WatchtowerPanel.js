'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { WATCHTOWERS } from '../data/watchtowers';

export default function WatchtowerPanel({ currentTh, compact = false }) {
  const [sel, setSel] = useState(null);
  const [inv, setInv] = useState(null);
  const ctxRef = useRef(null);

  const invoke = useCallback((t) => {
    setInv(t.id);
    if (ctxRef.current) { try { ctxRef.current.close(); } catch (e) {} }
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    ctxRef.current = ctx;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sawtooth';
    o.frequency.value = t.freq;
    g.gain.setValueAtTime(0.001, ctx.currentTime);
    g.gain.linearRampToValueAtTime(0.16, ctx.currentTime + 1.5);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 7);
    o.connect(g).connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + 7);
    setTimeout(() => { try { ctx.close(); } catch (e) {} setInv(null); }, 7000);
  }, []);

  useEffect(() => () => { if (ctxRef.current) try { ctxRef.current.close(); } catch (e) {} }, []);

  return (
    <div style={{ padding: compact ? '10px' : '14px 16px', flex: 1, overflowY: 'auto' }}>
      <div className="tag">WATCHTOWERS — TORRES DE VIGIA (GOLDEN DAWN)</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {WATCHTOWERS.map(t => {
          const isSel = sel?.id === t.id;
          const isInv = inv === t.id;
          const isCur = currentTh === t.id;
          return (
            <div key={t.id}
              onClick={() => setSel(isSel ? null : t)}
              style={{
                border: `2px solid ${isSel ? t.color : t.color + '35'}`,
                background: isSel ? `${t.color}14` : '#100d1c',
                padding: '16px 14px', cursor: 'pointer',
                transition: 'all 0.25s', position: 'relative',
              }}>
              {isCur && (
                <div style={{
                  position: 'absolute', top: 6, right: 7,
                  fontSize: 9, color: t.color,
                  border: `1px solid ${t.color}50`, padding: '1px 6px',
                  background: `${t.color}18`, fontFamily: "'Cinzel',serif",
                }}>ATIVO</div>
              )}

              <div style={{ fontSize: 26, marginBottom: 7 }}>{t.sym}</div>
              <div style={{ fontFamily: "'Share Tech Mono',monospace", fontSize: 13, color: isSel ? t.color : '#c8b8e0', letterSpacing: '0.1em', marginBottom: 3 }}>
                {t.element}
              </div>
              <div style={{ fontSize: 11, color: isSel ? `${t.color}cc` : '#8070a0', marginBottom: 4 }}>
                {t.dir} · {t.king}
              </div>
              <div style={{ fontSize: 10, color: '#7a6a96', lineHeight: 1.6 }}>{t.desc}</div>

              {isSel && (
                <div onClick={e => e.stopPropagation()} style={{ marginTop: 12 }}>
                  {/* Key text */}
                  <div style={{
                    fontSize: 10, color: `${t.color}bb`, fontStyle: 'italic',
                    lineHeight: 1.7, marginBottom: 8, padding: '8px 10px',
                    background: 'rgba(0,0,0,0.3)', borderLeft: `2px solid ${t.color}50`,
                  }}>"{t.key}"</div>
                  <div style={{ fontSize: 10, color: '#8070a0', fontStyle: 'italic', lineHeight: 1.7, marginBottom: 10 }}>
                    {t.keypt}
                  </div>

                  {/* Seniores */}
                  <div style={{ fontSize: 10, color: '#7a6a96', marginBottom: 7 }}>Seniores:</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 12 }}>
                    {t.seniors.map((s, i) => (
                      <span key={i} style={{
                        fontFamily: "'Share Tech Mono',monospace", fontSize: 10,
                        color: `${t.color}cc`, padding: '2px 7px',
                        border: `1px solid ${t.color}30`, background: `${t.color}0c`,
                      }}>{s}</span>
                    ))}
                  </div>

                  {/* Invoke button */}
                  <button
                    onClick={() => invoke(t)}
                    disabled={!!isInv}
                    style={{
                      width: '100%', padding: '11px', border: 'none',
                      background: isInv ? '#1e1830' : t.color,
                      color: isInv ? '#555' : '#07040e',
                      cursor: isInv ? 'default' : 'pointer',
                      fontFamily: "'Cinzel',serif", fontSize: 11,
                      fontWeight: 700, letterSpacing: '0.1em',
                      transition: 'all 0.2s',
                    }}>
                    {isInv ? '⟳ INVOCANDO...' : 'INVOCAR — ' + t.element.toUpperCase()}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

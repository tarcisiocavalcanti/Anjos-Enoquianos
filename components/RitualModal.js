'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { WATCHTOWERS } from '../data/watchtowers';
import { playTones } from '../data/utils';

export default function RitualModal({ steps, title, color, onClose }) {
  const [step,    setStep]    = useState(0);
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef(null);

  const s  = steps[step];
  const wt = s.tw ? WATCHTOWERS.find(t => t.id === s.tw) : null;
  const ac = wt?.color || color;

  const stopAudio = useCallback(() => {
    if (ctxRef.current) { try { ctxRef.current.close(); } catch (e) {} ctxRef.current = null; }
    setPlaying(false);
  }, []);

  const playStep = useCallback(() => {
    stopAudio();
    ctxRef.current = playTones(s.audio, s.dur);
    setPlaying(true);
    setTimeout(stopAudio, s.dur * 1000);
  }, [s, stopAudio]);

  useEffect(() => { stopAudio(); }, [step, stopAudio]);
  useEffect(() => () => stopAudio(), [stopAudio]);

  const goNext = () => { stopAudio(); setStep(n => n + 1); };
  const goPrev = () => { stopAudio(); setStep(n => n - 1); };

  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: 'rgba(0,0,0,0.90)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 1000, padding: 20,
    }}>
      <div style={{
        background: '#0e0b1a', border: `1px solid ${ac}50`,
        width: '100%', maxWidth: 520, maxHeight: '90vh',
        overflowY: 'auto', padding: 26, position: 'relative',
      }}>
        {/* Close */}
        <button onClick={onClose} style={{
          position: 'absolute', top: 12, right: 14,
          background: 'transparent', border: 'none',
          color: '#5a4a78', fontSize: 18, cursor: 'pointer',
        }}>✕</button>

        {/* Title + progress */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontFamily: "'Cinzel Decorative',serif", fontSize: 12, color: ac, letterSpacing: '0.14em', marginBottom: 8 }}>
            {title}
          </div>
          <div style={{ display: 'flex', gap: 4 }}>
            {steps.map((_, i) => (
              <div key={i}
                onClick={() => { stopAudio(); setStep(i); }}
                style={{
                  flex: 1, height: 3, borderRadius: 2,
                  background: i <= step ? ac : '#2a2040',
                  transition: 'background 0.3s', cursor: 'pointer',
                }} />
            ))}
          </div>
          <div style={{ fontSize: 10, color: '#6a5a82', marginTop: 4, fontFamily: "'Share Tech Mono',monospace" }}>
            Passo {step + 1} / {steps.length}
          </div>
        </div>

        {/* Step content */}
        <div style={{
          border: `1px solid ${ac}40`, background: `${ac}0d`,
          padding: '18px', marginBottom: 18,
          animation: 'fadeUp 0.3s ease',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 13 }}>
            <div style={{
              width: 46, height: 46, borderRadius: '50%', flexShrink: 0,
              border: `2px solid ${ac}60`, background: `${ac}18`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22,
            }}>{s.icon}</div>
            <div style={{ fontFamily: "'Cinzel',serif", fontSize: 12, color: ac, letterSpacing: '0.1em', lineHeight: 1.4 }}>
              {s.title}
            </div>
          </div>
          <div style={{
            fontSize: 12, color: '#b0a0c8', lineHeight: 2,
            whiteSpace: 'pre-line',
            padding: '12px 14px', background: 'rgba(0,0,0,0.25)',
            borderLeft: `2px solid ${ac}40`,
          }}>{s.text}</div>
        </div>

        {/* Audio controls */}
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 16 }}>
          <button onClick={playStep} style={{
            flex: 1, padding: '10px',
            border: `1px solid ${ac}50`,
            background: playing ? `${ac}25` : `${ac}10`,
            color: ac, cursor: 'pointer',
            fontFamily: "'Cinzel',serif", fontSize: 11, letterSpacing: '0.1em',
            transition: 'all 0.2s',
          }}>
            {playing ? (
              <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                <span>♪ Reproduzindo</span>
                <span style={{ display: 'flex', gap: 2, alignItems: 'flex-end' }}>
                  {[3,5,4,6,3].map((h, i) => (
                    <div key={i} style={{
                      width: 3, background: ac, borderRadius: 1, height: h + 2,
                      animation: `bar ${0.4 + i*0.1}s ease-in-out infinite alternate`,
                    }} />
                  ))}
                </span>
              </span>
            ) : '♪ Ativar Tom Ritual'}
          </button>
          {playing && (
            <button onClick={stopAudio} style={{
              padding: '10px 14px', border: '1px solid #3a2a52',
              background: 'transparent', color: '#7a6a96', cursor: 'pointer', fontSize: 18,
            }}>■</button>
          )}
        </div>

        {/* Navigation */}
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={goPrev} disabled={step === 0} style={{
            flex: 1, padding: '10px', border: '1px solid #2a2040',
            background: 'transparent', color: step === 0 ? '#2a2040' : '#a090be',
            cursor: step === 0 ? 'default' : 'pointer',
            fontFamily: "'Cinzel',serif", fontSize: 11,
          }}>← Anterior</button>

          {step < steps.length - 1 ? (
            <button onClick={goNext} style={{
              flex: 2, padding: '10px', border: `1px solid ${ac}60`,
              background: `${ac}18`, color: ac, cursor: 'pointer',
              fontFamily: "'Cinzel',serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.08em',
            }}>Próximo →</button>
          ) : (
            <button onClick={onClose} style={{
              flex: 2, padding: '10px', border: '1px solid #4ade8060',
              background: 'rgba(74,222,128,0.15)', color: '#4ade80', cursor: 'pointer',
              fontFamily: "'Cinzel',serif", fontSize: 11, fontWeight: 600,
            }}>✓ Concluir Ritual</button>
          )}
        </div>
      </div>
    </div>
  );
}

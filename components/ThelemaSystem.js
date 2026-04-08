'use client';

import { useState, useRef, useCallback } from 'react';
import SigilWithParticles from './SigilWithParticles';
import { THELEMA_AETHYRS, THELEMA_FORMULAS, THELEMA_COLOR } from '../data/thelema';
import { playTones } from '../data/utils';

const AC = THELEMA_COLOR; // '#ff6b4a'
const AC2 = '#ff6b4a80';

function FormulaCard({ f }) {
  return (
    <div style={{
      padding: '10px 14px', border: `1px solid ${AC}30`,
      background: `${AC}08`, marginBottom: 6,
    }}>
      <div style={{
        fontFamily: "'Share Tech Mono',monospace", fontSize: 13,
        color: AC, letterSpacing: '0.12em', marginBottom: 3,
      }}>{f.formula}</div>
      <div style={{ fontSize: 11, color: '#a090be', lineHeight: 1.6 }}>{f.meaning}</div>
    </div>
  );
}

export default function ThelemaSystem() {
  const [selNum,   setSelNum]   = useState(29); // Default: RII (Arcoverde)
  const [tab,      setTab]      = useState('vision'); // 'vision' | 'formulas'
  const [playing,  setPlaying]  = useState(false);
  const ctxRef = useRef(null);

  const a    = THELEMA_AETHYRS.find(x => x.num === selNum) || THELEMA_AETHYRS[0];
  const prev = THELEMA_AETHYRS.find(x => x.num === selNum - 1);
  const next = THELEMA_AETHYRS.find(x => x.num === selNum + 1);

  const stopAudio = useCallback(() => {
    if (ctxRef.current) { try { ctxRef.current.close(); } catch (e) {} ctxRef.current = null; }
    setPlaying(false);
  }, []);

  const playVision = useCallback(() => {
    stopAudio();
    ctxRef.current = playTones(a.freq, 14);
    setPlaying(true);
    setTimeout(stopAudio, 14000);
  }, [a, stopAudio]);

  return (
    <div style={{
      flex: 1, display: 'flex', flexDirection: 'column',
      overflow: 'hidden', background: '#07040e',
    }}>

      {/* Sub-header */}
      <div style={{
        padding: '8px 18px', borderBottom: '1px solid #2a2040',
        display: 'flex', alignItems: 'center', gap: 12,
        background: `${AC}08`, flexShrink: 0, flexWrap: 'wrap',
      }}>
        <div style={{
          fontFamily: "'Share Tech Mono',monospace",
          fontSize: 18, color: AC, letterSpacing: '0.2em',
          textShadow: `0 0 20px ${AC}`,
        }}>93</div>
        <div>
          <div style={{ fontSize: 12, color: AC, letterSpacing: '0.12em' }}>
            THELEMA · Vision and the Voice
          </div>
          <div style={{ fontSize: 10, color: '#6a5a82' }}>
            Aleister Crowley · Liber 418 · 1909
          </div>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 0 }}>
          {[['vision','🔮 Visões'], ['formulas','∴ Fórmulas']].map(([k, l], i) => (
            <button key={k}
              className={`btn${tab === k ? ' on' : ''}`}
              onClick={() => setTab(k)}
              style={{
                '--ac': AC, '--ac-50': `${AC}50`, '--ac-12': `${AC}18`,
                borderRight: i === 0 ? 'none' : undefined, fontSize: 10,
              }}>{l}</button>
          ))}
        </div>
      </div>

      {/* Body */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>

        {/* LEFT: Aethyr list */}
        <div style={{
          width: 190, flexShrink: 0,
          borderRight: '1px solid #2a2040',
          background: '#09060f', overflowY: 'auto',
        }}>
          <div style={{ padding: '8px 10px', borderBottom: '1px solid #1e1830',
            fontSize: 9, color: '#5a4a78', letterSpacing: '0.15em', fontFamily: "'Cinzel',serif" }}>
            30 ÉTHERES DE CROWLEY
          </div>
          {THELEMA_AETHYRS.map(e => {
            const isSel = selNum === e.num;
            const isArc = e.arcoverde;
            return (
              <div key={e.num}
                className={`arow${isSel ? ' sel' : ''}`}
                style={{ '--tc': AC, '--tc-12': `${AC}18` }}
                onClick={() => setSelNum(e.num)}>
                <div style={{
                  width: 24, height: 24, borderRadius: '50%', flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: `1px solid ${AC}${isSel ? '' : '40'}`,
                  background: isSel ? `${AC}20` : 'transparent',
                  fontFamily: "'Share Tech Mono',monospace",
                  fontSize: 10, color: isSel ? AC : `${AC}80`,
                }}>{e.num}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <span style={{
                      fontFamily: "'Share Tech Mono',monospace", fontSize: 12,
                      color: isSel ? AC : '#c8b8e0', letterSpacing: '0.1em',
                    }}>{e.name}</span>
                    {isArc && <span style={{ fontSize: 7, color: AC, border: `1px solid ${AC}40`, padding: '0 4px', flexShrink: 0 }}>★</span>}
                    {e.warning && <span style={{ fontSize: 9 }}>⚠</span>}
                  </div>
                  <div style={{ fontSize: 9, color: isSel ? `${AC}cc` : '#6a5a78', marginTop: 1,
                    fontFamily: "'Share Tech Mono',monospace", overflow: 'hidden',
                    textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 110 }}>
                    {e.crowley.split(' — ')[0]}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CENTER + RIGHT */}
        {tab === 'vision' && (
          <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>

            {/* Main vision panel */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>

              {/* Aethyr header */}
              <div style={{
                padding: '18px 20px',
                border: a.warning ? '2px solid #ff4444' : `1px solid ${AC}50`,
                background: a.warning ? 'rgba(255,68,68,0.08)' : `${AC}0e`,
                animation: 'fadeUp 0.3s ease',
              }}>
                {a.warning && (
                  <div style={{
                    background: '#ff444415', border: '1px solid #ff444440',
                    padding: '8px 14px', marginBottom: 14, fontSize: 11,
                    color: '#ff6666', lineHeight: 1.6,
                  }}>
                    ⚠ ZAX — O GRANDE ABISMO · CHORONZON 333<br/>
                    <span style={{ fontSize: 10, color: '#9a5555' }}>
                      Crowley atravessou este Éther em 1909 no deserto da Argélia.
                      Apenas Mestres do Templo (Grau 8°=3°) podem entrar.
                    </span>
                  </div>
                )}

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: 14 }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                      <div style={{
                        fontFamily: "'Share Tech Mono',monospace", fontSize: 28,
                        color: a.warning ? '#ff4444' : AC,
                        letterSpacing: '0.25em', lineHeight: 1,
                        textShadow: `0 0 20px ${a.warning ? '#ff444480' : AC}`,
                      }}>{a.name}</div>
                      <div style={{
                        fontFamily: "'Share Tech Mono',monospace", fontSize: 12,
                        color: `${AC}80`, letterSpacing: '0.1em',
                      }}>Éther {a.num}/30</div>
                    </div>

                    {/* Crowley's English description */}
                    <div style={{
                      fontSize: 12, color: `${AC}cc`, fontStyle: 'italic',
                      marginBottom: 10, lineHeight: 1.6,
                    }}>"{a.crowley}"</div>

                    {/* Portuguese vision */}
                    <div style={{
                      fontSize: 13, color: '#d8cce8', lineHeight: 1.8,
                      padding: '12px 16px',
                      background: 'rgba(0,0,0,0.3)',
                      borderLeft: `3px solid ${a.warning ? '#ff4444' : AC}`,
                    }}>{a.vision}</div>
                  </div>
                </div>

                {/* Angel + note */}
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <div style={{
                    padding: '8px 14px', border: `1px solid ${AC}30`,
                    background: `${AC}0c`,
                  }}>
                    <div style={{ fontSize: 9, color: '#5a4a78', letterSpacing: '0.15em', marginBottom: 3 }}>ANJO DO ÉTHER</div>
                    <div style={{
                      fontFamily: "'Share Tech Mono',monospace", fontSize: 13,
                      color: a.warning ? '#ff6666' : AC, letterSpacing: '0.15em',
                    }}>{a.angel}</div>
                  </div>
                  {a.note && (
                    <div style={{
                      flex: 1, padding: '8px 14px', border: '1px solid #2a2040',
                      background: '#100d1c', fontSize: 10, color: '#8070a0',
                      lineHeight: 1.6, fontStyle: 'italic',
                    }}>{a.note}</div>
                  )}
                </div>
              </div>

              {/* Audio */}
              <div style={{
                border: `1px solid ${AC}35`, background: `${AC}08`,
                padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12,
              }}>
                <div style={{ flex: 1 }}>
                  <div className="tag" style={{ marginBottom: 4 }}>TOM DA VISÃO — {a.freq.join(' · ')} Hz</div>
                  <div style={{ fontSize: 10, color: '#6a5a78' }}>
                    Frequência correspondente ao Éther {a.name} segundo a escala Thelêmica
                  </div>
                </div>
                <button onClick={playing ? stopAudio : playVision} style={{
                  padding: '9px 18px',
                  border: `1px solid ${playing ? AC : AC + '50'}`,
                  background: playing ? `${AC}25` : `${AC}10`,
                  color: AC, cursor: 'pointer',
                  fontFamily: "'Cinzel',serif", fontSize: 11,
                  letterSpacing: '0.08em', transition: 'all 0.2s',
                  display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0,
                }}>
                  {playing ? (
                    <>
                      <span>■ Parar</span>
                      <div style={{ display: 'flex', gap: 2, alignItems: 'flex-end' }}>
                        {[3,5,4,6,3].map((h, i) => (
                          <div key={i} style={{
                            width: 3, background: AC, borderRadius: 1, height: h + 2,
                            animation: `bar ${0.4 + i*0.1}s ease-in-out infinite alternate`,
                          }} />
                        ))}
                      </div>
                    </>
                  ) : '♪ Ativar Tom'}
                </button>
              </div>

              {/* Navigation between aethyrs */}
              <div style={{ display: 'flex', gap: 10 }}>
                {prev ? (
                  <button onClick={() => setSelNum(prev.num)} style={{
                    flex: 1, padding: '9px', border: '1px solid #2a2040',
                    background: 'transparent', color: '#8070a0', cursor: 'pointer',
                    fontFamily: "'Cinzel',serif", fontSize: 10, letterSpacing: '0.08em',
                  }}>← {prev.num}. {prev.name}</button>
                ) : <div style={{ flex: 1 }} />}
                {next && (
                  <button onClick={() => setSelNum(next.num)} style={{
                    flex: 1, padding: '9px', border: `1px solid ${AC}40`,
                    background: `${AC}10`, color: AC, cursor: 'pointer',
                    fontFamily: "'Cinzel',serif", fontSize: 10, letterSpacing: '0.08em',
                  }}>{next.num}. {next.name} →</button>
                )}
              </div>
            </div>

            {/* Right: Sigil + quote */}
            <div style={{
              width: 220, flexShrink: 0,
              borderLeft: '1px solid #2a2040',
              background: '#09060f', padding: '16px 14px',
              display: 'flex', flexDirection: 'column', gap: 14, overflowY: 'auto',
            }}>
              {/* Sigil */}
              <div className="tag">SIGILO — {a.angel}</div>
              <div style={{ display: 'flex', justifyContent: 'center',
                padding: '10px', background: '#0c0918', border: '1px solid #2a2040' }}>
                <SigilWithParticles name={a.angel} color={AC} size={155} />
              </div>

              <div className="sep" />

              {/* Liber AL quote for this Aethyr number */}
              <div>
                <div className="tag">LIBER AL — {a.num}:*</div>
                <div style={{
                  fontSize: 11, color: '#a090be', lineHeight: 1.8,
                  fontStyle: 'italic', padding: '10px 12px',
                  border: `1px solid ${AC}25`, background: `${AC}08`,
                }}>
                  {LIBER_AL_QUOTES[a.num] || '"Every man and every woman is a star." — AL I:3'}
                </div>
              </div>

              <div className="sep" />

              {/* 93 Current */}
              <div>
                <div className="tag">CURRENT 93</div>
                <div style={{ fontSize: 11, color: '#7a6a96', lineHeight: 1.7 }}>
                  <div style={{ color: AC, fontFamily: "'Share Tech Mono',monospace", fontSize: 13, marginBottom: 4 }}>
                    Thelema = 93
                  </div>
                  <div>Agapé = 93</div>
                  <div style={{ marginTop: 6, color: '#5a4a78', fontSize: 10, fontStyle: 'italic' }}>
                    "Do what thou wilt shall be the whole of the Law.
                    Love is the law, love under will."
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'formulas' && (
          <div style={{ flex: 1, overflowY: 'auto', padding: '18px 20px' }}>
            <div className="tag">FÓRMULAS DO THELEMA</div>
            <div style={{ marginBottom: 20 }}>
              {THELEMA_FORMULAS.map((f, i) => <FormulaCard key={i} f={f} />)}
            </div>

            <div className="sep" />

            <div className="tag">OS TRÊS AEONS</div>
            {[
              { name:'Aeon de Ísis',    years:'Pré-história – ~2000 a.C.', desc:'Matriarcado, adoração da Deusa, fertilidade. A Mãe governa.', color:'#4ade80' },
              { name:'Aeon de Osíris',  years:'~2000 a.C. – 1904 d.C.',   desc:'Patriarcado, sacrifício e ressurreição. O Pai que morre e ressurge.', color:'#4a9eff' },
              { name:'Aeon de Horus',   years:'1904 d.C. – presente',     desc:'A Criança Coroada e Conquistadora. Thelema — Vontade individual soberana.', color:AC, current:true },
            ].map((aeon, i) => (
              <div key={i} style={{
                padding: '14px 16px', marginBottom: 8,
                border: `1px solid ${aeon.color}${aeon.current ? '60' : '30'}`,
                background: aeon.current ? `${aeon.color}12` : `${aeon.color}06`,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                  <div style={{ fontFamily: "'Cinzel',serif", fontSize: 13, color: aeon.color }}>{aeon.name}</div>
                  {aeon.current && <div style={{ fontSize: 9, color: aeon.color, border: `1px solid ${aeon.color}50`, padding: '1px 7px' }}>ATUAL</div>}
                </div>
                <div style={{ fontSize: 10, color: `${aeon.color}90`, marginBottom: 5, fontFamily: "'Share Tech Mono',monospace" }}>{aeon.years}</div>
                <div style={{ fontSize: 11, color: '#9080b0', lineHeight: 1.6 }}>{aeon.desc}</div>
              </div>
            ))}

            <div className="sep" />

            <div className="tag">BABALON · A MULHER ESCARLATE</div>
            <div style={{ textAlign: 'center', padding: '10px' }}>
              <SigilWithParticles name="BABALON" color={AC} size={160} />
              <div style={{ fontSize: 11, color: `${AC}cc`, marginTop: 8, lineHeight: 1.7 }}>
                BABALON · A Mulher Escarlate · 156<br/>
                O Cálice que recebe toda a luz do universo.
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Selected Liber AL quotes per Aethyr number
const LIBER_AL_QUOTES = {
  1:  '"Had! The manifestation of Nuit." — AL II:1',
  2:  '"Nu! the hiding of Hadit." — AL I:1',
  3:  '"In the sphere I am everywhere the centre." — AL II:3',
  4:  '"Every man and every woman is a star." — AL I:3',
  5:  '"Thou hast no right but to do thy will." — AL I:42',
  6:  '"Do what thou wilt shall be the whole of the Law." — AL I:40',
  7:  '"Love is the law, love under will." — AL I:57',
  8:  '"There is no law beyond Do what thou wilt." — AL III:60',
  9:  '"I am the Magician and the Exorcist." — AL III:72',
  10: '"The word of Sin is Restriction." — AL I:41',
  11: '"My number is 11, as all their numbers who are of us." — AL I:60',
  12: '"Come forth, o children, under the stars." — AL I:12',
  13: '"Every number is infinite; there is no difference." — AL I:4',
  14: '"Nothing is a secret key of this law." — AL I:46',
  15: '"Invoke me under my stars!" — AL I:57',
  16: '"I am the Snake that giveth Knowledge & Delight." — AL II:22',
  17: '"Wisdom says: be strong!" — AL II:70',
  18: '"Be strong, o man! lust, enjoy all things of sense and rapture." — AL II:70',
  19: '"The word of the Law is Thelema." — AL I:39',
  20: '"For pure will, unassuaged of purpose... is every way perfect." — AL I:44',
  21: '"Bind nothing! Let there be no difference made among you." — AL I:22',
  22: '"My disciples are proud and beautiful." — AL I:68',
  23: '"Compassion is the vice of kings." — AL II:21',
  24: '"The rituals of the elements and feasts of the times..." — AL II:36',
  25: '"I give unimaginable joys on earth." — AL II:22',
  26: '"Fear not at all; fear neither men nor Fates." — AL II:17',
  27: '"There is success." — AL III:1',
  28: '"Every man and every woman is a star." — AL I:3',
  29: '"Remember all ye that existence is pure joy." — AL II:9',
  30: '"This is the creation of the world." — AL I:2',
};

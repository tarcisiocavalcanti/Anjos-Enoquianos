'use client';

import { useState, useCallback } from 'react';
import { AETHYRS, TIER_COLORS, TC, TN, TK, ARC } from '../data/aethyrs';
import { findClosest } from '../data/utils';
import SigilWithParticles from './SigilWithParticles';
import AudioPlayer from './AudioPlayer';
import AethyrRings from './AethyrRings';
import WorldMap from './WorldMap';

export default function DeeSystem() {
  const [selNum,  setSelNum]  = useState(ARC);
  const [selGov,  setSelGov]  = useState('VASTRIM');
  const [view,    setView]    = useState('map');
  const [search,  setSearch]  = useState('');
  const [userPt,  setUserPt]  = useState(null);
  const [closest, setClosest] = useState(null);
  const [locErr,  setLocErr]  = useState(null);
  const [locLoad, setLocLoad] = useState(false);

  const aethyr    = AETHYRS[selNum - 1];
  const tc        = TC[aethyr.th];
  const tierColor = TIER_COLORS[aethyr.tier];
  const govData   = aethyr.parts.find(p => p.gov === selGov);

  const selA = useCallback((n) => {
    setSelNum(n);
    setSelGov(AETHYRS[n - 1].parts[0].gov);
  }, []);

  const detectLoc = useCallback(() => {
    if (!navigator.geolocation) { setLocErr('GPS indisponível.'); return; }
    setLocLoad(true); setLocErr(null);
    navigator.geolocation.getCurrentPosition(
      pos => {
        const { latitude: lat, longitude: lng } = pos.coords;
        setUserPt({ lat, lng });
        const c = findClosest(lat, lng, AETHYRS);
        setClosest(c); setLocLoad(false);
        selA(c.aethyr.num); setSelGov(c.part.gov);
      },
      () => { setLocErr('Localização não obtida.'); setLocLoad(false); }
    );
  }, [selA]);

  const filtered = search.length > 1
    ? AETHYRS.filter(a =>
        a.name.toLowerCase().includes(search.toLowerCase()) ||
        a.parts.some(p =>
          p.gov.toLowerCase().includes(search.toLowerCase()) ||
          p.mod.toLowerCase().includes(search.toLowerCase())
        )
      )
    : AETHYRS;

  return (
    <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>

      {/* ═══ LEFT: Aethyr list ═══ */}
      <div style={{
        width: 205, flexShrink: 0,
        borderRight: '1px solid #2a2040',
        background: '#09060f',
        display: 'flex', flexDirection: 'column', overflow: 'hidden',
      }}>
        {/* GPS + search */}
        <div style={{ padding: '8px 10px', borderBottom: '1px solid #1e1830', flexShrink: 0 }}>
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Buscar Éther, Anjo, Região..."
            style={{
              width: '100%', padding: '6px 9px',
              background: '#100d1c', border: '1px solid #2a2040',
              color: '#d8cce8', fontFamily: "'Share Tech Mono',monospace",
              fontSize: 11, outline: 'none',
            }} />
        </div>

        {/* GPS button */}
        <div style={{ padding: '6px 10px', borderBottom: '1px solid #1e1830', flexShrink: 0 }}>
          <button
            onClick={detectLoc} disabled={locLoad}
            style={{
              width: '100%', padding: '6px', border: '1px solid #2a2040',
              background: '#100d1c', color: '#a090be', cursor: 'pointer',
              fontFamily: "'Cinzel',serif", fontSize: 10, letterSpacing: '0.08em',
              transition: 'all 0.15s',
            }}>
            {locLoad ? '⟳ Detectando...' : '📍 Minha Localização'}
          </button>
          {locErr && <div style={{ fontSize: 9, color: '#ff6b4a', marginTop: 3 }}>{locErr}</div>}
          {closest && (
            <div style={{ fontSize: 9, color: '#4ade80', marginTop: 3, fontFamily: "'Share Tech Mono',monospace" }}>
              ★ {closest.part.gov} · {closest.aethyr.name} · {closest.dist}km
            </div>
          )}
        </div>

        {/* Tier legend */}
        <div style={{ display: 'flex', gap: 6, padding: '5px 10px', borderBottom: '1px solid #1e1830', flexShrink: 0, flexWrap: 'wrap' }}>
          {Object.entries(TIER_COLORS).map(([t, c]) => (
            <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: c, flexShrink: 0 }} />
              <span style={{ fontSize: 8, color: `${c}cc`, fontFamily: "'Cinzel',serif" }}>{t}</span>
            </div>
          ))}
        </div>

        {/* Aethyr list */}
        <div style={{ overflowY: 'auto', flex: 1 }}>
          {filtered.map(a => {
            const atc  = TIER_COLORS[a.tier];
            const isSel = selNum === a.num;
            const isArc = a.num === ARC;
            return (
              <div key={a.num}
                className={`arow${isSel ? ' sel' : ''}`}
                style={{ '--tc': atc, '--tc-12': `${atc}1e` }}
                onClick={() => selA(a.num)}>
                <div style={{
                  width: 24, height: 24, borderRadius: '50%', flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: `1px solid ${atc}${isSel ? '' : '40'}`,
                  background: isSel ? `${atc}20` : 'transparent',
                  fontFamily: "'Share Tech Mono',monospace",
                  fontSize: 10, color: isSel ? atc : `${atc}90`,
                }}>{a.num}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <span style={{ fontFamily: "'Share Tech Mono',monospace", fontSize: 12, color: isSel ? atc : '#c8b8e0', letterSpacing: '0.1em' }}>{a.name}</span>
                    {isArc && <span style={{ fontSize: 7, color: '#4ade80', border: '1px solid #4ade8040', padding: '0 4px', flexShrink: 0 }}>★</span>}
                  </div>
                  <div style={{ fontSize: 9, color: isSel ? `${atc}cc` : '#7a6a96', marginTop: 1 }}>{a.tier} · {a.parts.length}×</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ═══ CENTER: Map/Rings ═══ */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>

        {/* View tabs */}
        <div style={{ display: 'flex', padding: '8px 14px 0', borderBottom: '1px solid #1e1830', gap: 0, flexShrink: 0 }}>
          {[['map','🗺 Mapa'], ['rings','◎ Anéis']].map(([k, l], i) => (
            <button key={k}
              className={`btn${view === k ? ' on' : ''}`}
              onClick={() => setView(k)}
              style={{
                '--ac': tc, '--ac-50': `${tc}50`, '--ac-12': `${tc}1e`,
                borderRight: i === 0 ? 'none' : undefined, fontSize: 10,
              }}>{l}</button>
          ))}
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>

          {view === 'map' && (
            <>
              <div className="tag">MAPA — {aethyr.name} · {aethyr.tier}</div>
              <WorldMap aethyr={aethyr} selGov={selGov} onSelGov={setSelGov} userPt={userPt} />

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {aethyr.parts.map((p, i) => {
                  const isSel = selGov === p.gov;
                  return (
                    <div key={i}
                      className={`gcard${isSel ? ' sel' : ''}`}
                      style={{ '--tc': tc, '--tc-10': `${tc}1a`, flex: '1 1 175px', minWidth: 155 }}
                      onClick={() => setSelGov(isSel ? null : p.gov)}>
                      <div style={{
                        fontFamily: "'Share Tech Mono',monospace", fontSize: isSel ? 15 : 12,
                        color: isSel ? tc : '#c8b8e0', letterSpacing: '0.13em',
                        '--gc': tc, '--gc2': `${tc}80`,
                        animation: isSel ? 'gName 3s ease-in-out infinite' : undefined,
                        marginBottom: 4,
                      }}>{p.gov}</div>
                      <div style={{ fontSize: 11, color: '#a090be', lineHeight: 1.5 }}>📍 {p.mod}</div>
                      {p.arc && <div style={{ marginTop: 4, fontSize: 10, color: '#4ade80', border: '1px solid #4ade8030', padding: '1px 7px', background: 'rgba(74,222,128,0.06)', display: 'inline-block' }}>★ Seu governador local</div>}
                    </div>
                  );
                })}
              </div>

              <div style={{ padding: '10px 14px', border: `1px solid ${tierColor}35`, background: `${tierColor}0a`, fontSize: 11, color: '#a090be', lineHeight: 1.8, fontStyle: 'italic' }}>
                <strong style={{ color: tierColor, fontStyle: 'normal' }}>{aethyr.name} — {aethyr.tier}</strong> · {aethyr.desc}
              </div>
            </>
          )}

          {view === 'rings' && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
              <div className="tag">30 ÉTHERES — CLIQUE NOS ANÉIS PARA NAVEGAR</div>
              <AethyrRings selNum={selNum} onSelect={selA} />
              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center' }}>
                {[
                  { l:'Superior (1–5)',  c:'#d4a843', d:'Europa — acesso elevado' },
                  { l:'Médio (6–15)',    c:'#9b7fd4', d:'ZAX = Grande Abismo' },
                  { l:'Inferior (16–27)',c:'#4a9eff', d:'Américas · Ásia · África' },
                  { l:'Externo (28–30)', c:'#4ade80', d:'Oceania · Antártida' },
                ].map((t, i) => (
                  <div key={i} style={{ textAlign: 'center' }}>
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: t.c, margin: '0 auto 4px' }} />
                    <div style={{ fontSize: 11, color: t.c }}>{t.l}</div>
                    <div style={{ fontSize: 9, color: '#5a4a78', marginTop: 1 }}>{t.d}</div>
                  </div>
                ))}
              </div>
              <div style={{ padding: '12px 20px', border: `1px solid ${tierColor}40`, background: `${tierColor}0d`, fontSize: 12, color: '#a090be', lineHeight: 1.8, fontStyle: 'italic', maxWidth: 440, textAlign: 'center' }}>
                <strong style={{ color: tierColor, fontStyle: 'normal' }}>{aethyr.name} · {selNum}/30</strong><br />{aethyr.desc}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ═══ RIGHT: Detail panel ═══ */}
      <div style={{ width: 268, flexShrink: 0, borderLeft: '1px solid #2a2040', background: '#09060f', overflowY: 'auto', padding: '12px 11px' }}>

        {/* Aethyr header */}
        <div style={{ padding: '12px', marginBottom: 11, border: `1px solid ${tierColor}40`, background: `${tierColor}0e`, animation: 'fadeUp 0.3s ease' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 9 }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', flexShrink: 0, border: `2px solid ${tierColor}60`, background: `${tierColor}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ fontFamily: "'Share Tech Mono',monospace", fontSize: 13, color: tierColor, fontWeight: 700 }}>{aethyr.num}</div>
            </div>
            <div>
              <div style={{
                fontFamily: "'Share Tech Mono',monospace", fontSize: 22,
                color: tierColor, letterSpacing: '0.2em', lineHeight: 1,
                textShadow: `0 0 16px ${tierColor}`,
                '--gc': tierColor, '--gc2': `${tierColor}80`,
                animation: 'gName 4s ease-in-out infinite',
              }}>{aethyr.name}</div>
              <div style={{ fontSize: 10, color: `${tierColor}cc`, marginTop: 3 }}>{aethyr.tier} · {TN[aethyr.th]}</div>
            </div>
          </div>
          <div style={{ fontSize: 11, color: '#a090be', lineHeight: 1.8, fontStyle: 'italic', padding: '7px 10px', borderLeft: `2px solid ${tierColor}40`, background: 'rgba(0,0,0,0.2)' }}>
            {aethyr.desc}
          </div>
        </div>

        {/* Distance bar */}
        <div style={{ marginBottom: 11 }}>
          <div className="tag">DIST. DE JERUSALÉM</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 11px', background: '#100d1c', border: '1px solid #2a2040' }}>
            <div style={{ flex: 1 }}>
              <div style={{ height: 4, background: '#1e1830', borderRadius: 2 }}>
                <div style={{ height: '100%', width: `${((aethyr.num-1)/29)*100}%`, background: `linear-gradient(90deg,${tierColor}70,${tierColor})`, borderRadius: 2, transition: 'width 0.4s ease' }} />
              </div>
            </div>
            <span style={{ fontFamily: "'Share Tech Mono',monospace", fontSize: 10, color: tierColor, flexShrink: 0 }}>
              ~{aethyr.dMin.toLocaleString('pt-BR')}km
            </span>
          </div>
          {aethyr.num === ARC && (
            <div style={{ fontSize: 10, color: '#4ade80', marginTop: 4, padding: '3px 9px', border: '1px solid #4ade8030', background: 'rgba(74,222,128,0.06)' }}>
              ★ Arcoverde está neste Éther
            </div>
          )}
        </div>

        <div className="sep" />

        {/* Sigil */}
        {govData && (
          <>
            <div className="tag">SIGILO — {govData.gov}</div>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 11, padding: '9px', background: '#0c0918', border: '1px solid #2a2040' }}>
              <SigilWithParticles name={govData.gov} color={tc} size={155} />
            </div>
          </>
        )}

        {/* Governors */}
        <div className="tag">GOVERNADORES</div>
        {aethyr.parts.map((p, i) => {
          const isSel = selGov === p.gov;
          return (
            <div key={i}
              className={`gcard${isSel ? ' sel' : ''}`}
              style={{ '--tc': tc, '--tc-10': `${tc}1a`, marginBottom: 6 }}
              onClick={() => setSelGov(isSel ? null : p.gov)}>
              <div style={{
                fontFamily: "'Share Tech Mono',monospace", fontSize: 12,
                color: isSel ? tc : '#c8b8e0', letterSpacing: '0.12em', marginBottom: 3,
                '--gc': tc, '--gc2': `${tc}80`,
                animation: isSel ? 'gName 3s ease-in-out infinite' : undefined,
              }}>{p.gov}</div>
              <div style={{ fontSize: 10, color: '#a090be', lineHeight: 1.5 }}>📍 {p.mod}</div>
              {p.arc && <div style={{ marginTop: 4, fontSize: 9, color: '#4ade80', border: '1px solid #4ade8030', padding: '1px 6px', background: 'rgba(74,222,128,0.06)', display: 'inline-block' }}>★ Governador de Arcoverde</div>}
            </div>
          );
        })}

        <div className="sep" />
        <AudioPlayer aethyr={aethyr} tc={tc} />
        <div className="sep" />

        {/* Chain of authority */}
        <div className="tag">CADEIA DE AUTORIDADE</div>
        <div style={{ fontSize: 11, color: '#9080b0', lineHeight: 2, padding: '10px 12px', background: '#100d1c', border: '1px solid #2a2040' }}>
          <div><span style={{ color: '#6a5a82' }}>Torre: </span><span style={{ color: tc, fontFamily: "'Share Tech Mono',monospace" }}>{TN[aethyr.th]}</span></div>
          <div><span style={{ color: '#6a5a82' }}>Rei: </span><span style={{ color: tc, fontFamily: "'Share Tech Mono',monospace" }}>{TK[aethyr.th]}</span></div>
          <div><span style={{ color: '#6a5a82' }}>Éther: </span><span style={{ color: tierColor, fontFamily: "'Share Tech Mono',monospace" }}>{aethyr.name} · {aethyr.num}/30</span></div>
          {govData && <div><span style={{ color: '#6a5a82' }}>Governador: </span><span style={{ color: tc, fontFamily: "'Share Tech Mono',monospace" }}>{govData.gov}</span></div>}
          <div style={{ fontSize: 9, color: '#5a4a78', fontStyle: 'italic', borderTop: '1px solid #2a2040', paddingTop: 5, marginTop: 5, lineHeight: 1.7 }}>
            Ordem de invocação: Rei → Senior planetário → Governador
          </div>
        </div>
      </div>
    </div>
  );
}

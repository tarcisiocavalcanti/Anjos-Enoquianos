'use client';

import { useState } from 'react';
import Welcome from '../components/Welcome';
import DeeSystem from '../components/DeeSystem';
import GdSystem from '../components/GdSystem';
import ThelemaSystem from '../components/ThelemaSystem';
import RitualModal from '../components/RitualModal';
import { OPENING, CLOSING } from '../data/rituals';

export default function Home() {
  const [system, setSystem] = useState(null);
  const [modal,  setModal]  = useState(null);

  if (!system) return <Welcome onSelect={setSystem} />;

  const showDee     = system === 'dee'     || system === 'both';
  const showGD      = system === 'gd'      || system === 'both';
  const showThelema = system === 'thelema' || system === 'both';

  const SYSTEMS = [
    { id:'dee',     label:'📜 Dee',     color:'#d4a843' },
    { id:'gd',      label:'🏛 GD',      color:'#4a9eff' },
    { id:'thelema', label:'93 Thelema', color:'#ff6b4a' },
    { id:'both',    label:'✦ Todos',    color:'#9b7fd4' },
  ];

  const activeColor = system === 'thelema' ? '#ff6b4a'
    : system === 'gd' ? '#4a9eff'
    : system === 'both' ? '#9b7fd4'
    : '#d4a843';

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', background: '#07040e', overflow: 'hidden' }}>

      {/* HEADER */}
      <header style={{
        padding: '9px 18px', borderBottom: '1px solid #2a2040',
        background: 'linear-gradient(180deg,rgba(25,12,48,0.7) 0%,transparent 100%)',
        display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0, flexWrap: 'wrap',
      }}>
        <div onClick={() => setSystem(null)} style={{ cursor: 'pointer' }}>
          <div style={{ fontFamily: "'Cinzel Decorative',serif", fontSize: 12, color: '#e8d8ff', letterSpacing: '0.14em', textShadow: `0 0 24px ${activeColor}55` }}>
            ✦ Anjos Enoquianos ✦
          </div>
          <div style={{ fontSize: 9, color: '#5a4a72', letterSpacing: '0.13em', marginTop: 1 }}>
            DEE & KELLEY 1582 · GOLDEN DAWN · THELEMA 93 · clique para voltar
          </div>
        </div>

        <div style={{ display: 'flex', gap: 0 }}>
          {SYSTEMS.map(({ id, label, color }, i) => (
            <button key={id}
              className={`btn${system === id ? ' on' : ''}`}
              onClick={() => setSystem(id)}
              style={{
                '--ac': color, '--ac-50': `${color}50`, '--ac-12': `${color}18`,
                borderRight: i < SYSTEMS.length - 1 ? 'none' : undefined, fontSize: 10,
              }}>{label}</button>
          ))}
        </div>

        {(showGD || system === 'both') && (
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => setModal('opening')} style={{ padding: '7px 14px', border: '1px solid #d4a84350', background: 'rgba(212,168,67,0.12)', color: '#d4a843', cursor: 'pointer', fontFamily: "'Cinzel',serif", fontSize: 11, letterSpacing: '0.08em' }}>🛡 Opening</button>
            <button onClick={() => setModal('closing')} style={{ padding: '7px 14px', border: '1px solid #4a9eff50', background: 'rgba(74,158,255,0.10)', color: '#4a9eff', cursor: 'pointer', fontFamily: "'Cinzel',serif", fontSize: 11, letterSpacing: '0.08em' }}>🔒 Closing</button>
          </div>
        )}

        <div style={{ marginLeft: 'auto', padding: '4px 11px', border: '1px solid #4ade8030', background: 'rgba(74,222,128,0.05)', fontSize: 9, color: '#4ade80cc', fontFamily: "'Share Tech Mono',monospace" }}>
          Arcoverde → RII · VASTRIM · 93
        </div>
      </header>

      {/* BODY */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {showDee     && <DeeSystem />}
        {showGD      && !showDee && !showThelema && <GdSystem />}
        {showThelema && !showDee && !showGD      && <ThelemaSystem />}
        {system === 'both' && (
          <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
            <div style={{ flex: 2, borderRight: '1px solid #2a2040', overflow: 'hidden', display: 'flex' }}>
              <DeeSystem />
            </div>
            <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <ThelemaSystem />
            </div>
          </div>
        )}
      </div>

      {modal === 'opening' && <RitualModal steps={OPENING} title="OPENING BY WATCHTOWER — Abertura do Templo" color="#d4a843" onClose={() => setModal(null)} />}
      {modal === 'closing' && <RitualModal steps={CLOSING} title="CLOSING BY WATCHTOWER — Fechamento do Templo" color="#4a9eff" onClose={() => setModal(null)} />}
    </div>
  );
}

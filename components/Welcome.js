'use client';

export default function Welcome({ onSelect }) {
  const cards = [
    { id:'dee',     icon:'📜', label:'John Dee',         sub:'30 Étheres · 91 Governadores · Mapa · Anéis · GPS · Sigilos · Som Ritual', color:'#d4a843' },
    { id:'gd',      icon:'🏛', label:'Golden Dawn',      sub:'4 Watchtowers · Opening by Watchtower · Closing guiado passo a passo',       color:'#4a9eff' },
    { id:'thelema', icon:'93', label:'Thelema',          sub:'Liber 418 · Visões de Crowley · Current 93 · Aeons · BABALON',               color:'#ff6b4a' },
    { id:'both',    icon:'✦',  label:'Sistema Completo', sub:'Todos os três sistemas integrados — a fonte completa do Enochiano',           color:'#9b7fd4' },
  ];

  return (
    <div style={{
      height: '100vh',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      background: '#07040e',
      backgroundImage: [
        'radial-gradient(ellipse at 20% 20%, rgba(60,20,110,0.25) 0%, transparent 50%)',
        'radial-gradient(ellipse at 80% 80%, rgba(10,50,25,0.2) 0%, transparent 50%)',
        'radial-gradient(ellipse at 50% 50%, rgba(255,107,74,0.05) 0%, transparent 60%)',
      ].join(','),
      fontFamily: "'Cinzel', serif",
      color: '#d8cce8',
      gap: 36,
      padding: 24,
    }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{
          fontFamily: "'Cinzel Decorative', serif",
          fontSize: 22, color: '#e8d8ff',
          letterSpacing: '0.18em', marginBottom: 8,
          textShadow: '0 0 40px rgba(201,162,39,0.4)',
        }}>
          ✦ Anjos Enoquianos ✦
        </div>
        <div style={{ fontSize: 12, color: '#6a5a82', letterSpacing: '0.18em' }}>
          SISTEMA ENOQUIANO · DEE & KELLEY 1582 · GOLDEN DAWN · THELEMA 93
        </div>
      </div>

      <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', justifyContent: 'center', maxWidth: 900 }}>
        {cards.map(c => (
          <div key={c.id}
            onClick={() => onSelect(c.id)}
            style={{
              width: 200, padding: '26px 20px', textAlign: 'center',
              border: `2px solid ${c.color}40`, background: '#100d1c',
              cursor: 'pointer', transition: 'all 0.25s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = c.color; e.currentTarget.style.background = c.color + '12'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = c.color + '40'; e.currentTarget.style.background = '#100d1c'; }}
          >
            <div style={{
              fontSize: c.icon === '93' ? 22 : 32,
              fontFamily: c.icon === '93' ? "'Share Tech Mono',monospace" : 'inherit',
              color: c.icon === '93' ? c.color : 'inherit',
              marginBottom: 12,
              textShadow: c.icon === '93' ? `0 0 20px ${c.color}` : 'none',
            }}>{c.icon}</div>
            <div style={{ fontSize: 14, color: c.color, letterSpacing: '0.1em', marginBottom: 7 }}>{c.label}</div>
            <div style={{ fontSize: 10, color: '#7a6a96', lineHeight: 1.7 }}>{c.sub}</div>
          </div>
        ))}
      </div>

      <div style={{ fontSize: 10, color: '#3a2a52', letterSpacing: '0.15em', textAlign: 'center' }}>
        Arcoverde, PE · Éther RII (29) · Governador VASTRIM · Torre da Água · Current 93
      </div>
    </div>
  );
}

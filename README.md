# Anjos Enoquianos
**Sistema Enoquiano Completo** — John Dee & Golden Dawn · Liber Scientiae 1582–1584

## 🌍 Sobre
Aplicação web interativa baseada no sistema enochiano de John Dee e Edward Kelley.
Mapeamento dos 30 Étheres e 91 Governadores sobre o globo terrestre,
com sigilos procedurais, som ritual e rituais guiados passo a passo.

**Arcoverde, PE → Éther RII (29) · Governador VASTRIM · Torre da Água**

---

## 🚀 Deploy no Vercel (recomendado)

### 1. Instalar dependências
```bash
npm install
```

### 2. Rodar localmente
```bash
npm run dev
# Acesse http://localhost:3000
```

### 3. Deploy na Vercel
```bash
# Instalar CLI
npm i -g vercel

# Deploy
vercel --prod
```

Ou pelo painel: **vercel.com → New Project → Import Git Repository**

---

## 📁 Estrutura
```
anjos-enoquianos/
├── app/
│   ├── globals.css       ← Estilos globais + animações
│   ├── layout.js         ← Layout root + metadata PWA
│   └── page.js           ← Entry point principal
├── components/
│   ├── Welcome.js         ← Tela de boas-vindas
│   ├── DeeSystem.js       ← Sistema John Dee completo
│   ├── GdSystem.js        ← Sistema Golden Dawn
│   ├── WatchtowerPanel.js ← 4 Torres com invocação sonora
│   ├── RitualModal.js     ← Opening/Closing guiado
│   ├── AethyrRings.js     ← 30 anéis SVG interativos
│   ├── WorldMap.js        ← Mapa planisfério SVG
│   ├── SigilWithParticles.js ← Sigilos + partículas
│   └── AudioPlayer.js     ← Player de som ritual
├── data/
│   ├── aethyrs.js         ← 30 Étheres + 91 Governadores
│   ├── watchtowers.js     ← 4 Torres Golden Dawn
│   ├── rituals.js         ← Opening + Closing (6 passos cada)
│   └── utils.js           ← Haversine, sigil builder, audio
├── public/
│   └── icons/             ← Ícones PWA (adicionar manualmente)
├── manifest.json          ← PWA manifest
└── next.config.js
```

---

## ✦ Funcionalidades

### Sistema John Dee
- Lista dos 30 Étheres com busca em tempo real
- **Mapa planisfério** SVG com os 3 Governadores do Éther selecionado
- **Diagrama de anéis** — 30 anéis concêntricos clicáveis
- **GPS automático** — detecta sua localização e encontra o Governador mais próximo
- **Sigilo procedural** animado + partículas ao clicar
- **Player de som ritual** — 3 modos (Meditação/Harmônico/Templo Pleno)
- Cadeia de autoridade: Torre → Rei → Éther → Governador

### Sistema Golden Dawn
- **4 Watchtowers** com Chave enochiana, Seniores e frequência de invocação
- Botão de **invocação sonora** (onda dente-de-serra + sustain 7s)
- **Opening by Watchtower** — 6 passos guiados com tom ritual por passo
- **Closing by Watchtower** — 6 passos de encerramento

### Dados geográficos
- Coordenadas reais de todos os 91 Governadores
- Arcoverde (8°25'S 37°03'O) → Éther RII, Governador VASTRIM
- Cálculo de distância de Jerusalém via fórmula de Haversine

---

## 🎵 Frequências Rituais por Nível

| Nível     | Frequências Hz         |
|-----------|------------------------|
| Superior  | 432 · 528 · 639        |
| Médio     | 396 · 417 · 741        |
| Inferior  | 285 · 528 · 852        |
| Externo   | 174 · 285 · 432        |

---

## 📱 PWA (Progressive Web App)
Adicione ícones em `public/icons/icon-192.png` e `icon-512.png`
para instalar como app no celular via "Adicionar à tela inicial".

---

*Sistema baseado no Liber Scientiae Auxilii et Victoriae Terrestris*
*John Dee & Edward Kelley · Londres/Praga · 1582–1584*

// ═══════════════════════════════════════════════════════
// SISTEMA THELEMA — Visões de Crowley nos Étheres
// Liber 418 "The Vision and the Voice" · Aleister Crowley
// ═══════════════════════════════════════════════════════

export const THELEMA_COLOR = '#ff6b4a';

// Crowley's visions for each of the 30 Aethyrs
// Source: Liber 418 (1909, Algeria & Mexico)
export const THELEMA_AETHYRS = [
  { num:1,  name:"LIL",
    crowley:"Pure Divine Light — the Limitless Light of Ain Soph Aur.",
    vision:"Visão de Deus Absoluto, sem forma, sem nome. A Luz que não tem origem.",
    angel:"PARAOAN", note:"Só os iniciados do grau mais elevado podem entrar aqui.",
    freq:[963] },

  { num:2,  name:"ARN",
    crowley:"The Vision of the Wheel of Fortune — Fortuna herself spinning.",
    vision:"Visão da Roda do Destino. Tudo gira — o Mago aprende que não há acaso.",
    angel:"AETHYR", note:"A Roda de Fortune revelando os ciclos cósmicos.",
    freq:[852] },

  { num:3,  name:"ZOM",
    crowley:"The Vision of Sorrow — Binah, the Great Sea of Understanding.",
    vision:"Visão da Grande Tristeza. Binah, o Mar da Compreensão. BABALON aguarda.",
    angel:"BABALON", note:"A Mulher Escarlate e o Cálice de Abominações.",
    freq:[741] },

  { num:4,  name:"PAZ",
    crowley:"The Vision of the Palace of the World — order and law established.",
    vision:"Visão do Palácio do Mundo. A Lei estabelecida, a ordem cósmica revelada.",
    angel:"THOTANF", note:"Chesed — a misericórdia e a sabedoria do Rei do Universo.",
    freq:[639] },

  { num:5,  name:"LIT",
    crowley:"The Vision of the Sword — Geburah, the terrible angel of strength.",
    vision:"Visão da Espada Flamejante. Geburah — força, julgamento, destruição do falso.",
    angel:"LAZDIXI", note:"A espada que corta os laços do ego.",
    freq:[528] },

  { num:6,  name:"MAZ",
    crowley:"The Vision of Atu VI — the Lovers, Tiphereth, the heart of the Sun.",
    vision:"Visão do Amado. Tiphereth — o coração do Sol e o Sagrado Casamento.",
    angel:"SAXTOMP", note:"A união do Micro e do Macrocosmo.",
    freq:[639] },

  { num:7,  name:"DEO",
    crowley:"The Vision of the Chariot — Netzach and the triumph of the Will.",
    vision:"Visão do Carro Triunfante. A Vontade como força irresistível.",
    angel:"OPMACAS", note:"A Besta conquista todos os obstáculos pela Vontade pura.",
    freq:[528] },

  { num:8,  name:"ZID",
    crowley:"The Vision of the Adjustment — Ma'at weighing every soul.",
    vision:"Visão da Balança. Ma'at pesando cada ação. Justiça absoluta e sem misericórdia.",
    angel:"ZAMFRES", note:"Libra — o equilíbrio perfeito entre os opostos.",
    freq:[417] },

  { num:9,  name:"ZIP",
    crowley:"The Vision of the Hermit — Yod, the Secret Seed of all things.",
    vision:"Visão do Eremita. A Semente Secreta de todas as coisas. O Verme que devora o cosmos.",
    angel:"ODDIORG", note:"A Lanterna que ilumina apenas para si mesmo.",
    freq:[396] },

  { num:10, name:"ZAX",
    crowley:"The Abyss — Choronzon, the Dweller, the demon of Dispersion.",
    vision:"O GRANDE ABISMO. CHORONZON — o Guardião, o Demônio da Dispersão. 333.",
    angel:"CHORONZON", note:"⚠ Apenas Mestres do Templo podem atravessar. Crowley o atravessou em 1909.",
    freq:[396], warning:true },

  { num:11, name:"ICH",
    crowley:"The Vision of the Magician — Chokhmah, the Father of Light.",
    vision:"Visão do Mago Primordial. Chokhmah — o Pai da Luz, a sabedoria sem forma.",
    angel:"MOLPAND", note:"O número 2 — a primeira distinção no Ain Soph.",
    freq:[432] },

  { num:12, name:"LOE",
    crowley:"The Vision of the High Priestess — Luna, the veil between worlds.",
    vision:"Visão da Sacerdotisa Suprema. A Lua como véu entre os mundos visível e invisível.",
    angel:"TAPAMAL", note:"O Caminho de Gimel — o abismo entre Kether e Tiphereth.",
    freq:[528] },

  { num:13, name:"ZIM",
    crowley:"The Vision of the Universe — Malkuth, the Kingdom, the Holy Guardian Angel.",
    vision:"Visão do Universo completo. Malkuth — o Reino. O Anjo da Guarda se revela.",
    angel:"GEAORSD", note:"A Terra como reflexo perfeito dos mundos superiores.",
    freq:[285] },

  { num:14, name:"UTA",
    crowley:"The Vision of the City of the Pyramids — Masters who have crossed the Abyss.",
    vision:"Visão da Cidade das Pirâmides. Os Mestres do Templo habitam aqui sem nome.",
    angel:"TEDOAND", note:"Os Mestres que cruzaram o Abismo jazem aqui como poeira.",
    freq:[285] },

  { num:15, name:"OXO",
    crowley:"The Vision of the Fool — Aleph, the pure breath of Spirit.",
    vision:"Visão do Louco Divino. Aleph — o sopro puro do Espírito antes da criação.",
    angel:"TAHANDO", note:"A ingenuidade sagrada que precede toda manifestação.",
    freq:[174] },

  { num:16, name:"LEA",
    crowley:"The Vision of the Lion — Leo, the Beast, 666.",
    vision:"Visão do Leão Solar. A Besta 666 como símbolo da Vontade Solar desencadeada.",
    angel:"CUCNRPT", note:"A força bruta da Natureza em sua magnificência plena.",
    freq:[396] },

  { num:17, name:"TAN",
    crowley:"The Vision of the Twins — Gemini, the eternal duality of mind.",
    vision:"Visão dos Gêmeos. A dualidade eterna da mente — Horus e Set, luz e sombra.",
    angel:"SIGMORF", note:"A reconciliação dos opostos no plano mental.",
    freq:[417] },

  { num:18, name:"ZEN",
    crowley:"The Vision of the Moon — Cancer, the Waters of Night.",
    vision:"Visão da Lua sobre as Águas da Noite. O inconsciente coletivo desperta.",
    angel:"NABAOMI", note:"As águas primordiais sob a luz do reflexo lunar.",
    freq:[528] },

  { num:19, name:"POP",
    crowley:"The Vision of the Sun — Atu XIX, the twin children dancing.",
    vision:"Visão do Sol. As crianças gêmeas dançando — a alegria do Thelema manifestada.",
    angel:"TORZOXI", note:"Nuit e Hadit em união perfeita — a festa da vida.",
    freq:[639] },

  { num:20, name:"KHR",
    crowley:"The Vision of the Judgement — Shin, the Great Fire.",
    vision:"Visão do Julgamento. O Grande Fogo — Shin como força de transformação final.",
    angel:"ZILDRON", note:"A ressurreição dos mortos — Osiris que ressurge como Horus.",
    freq:[741] },

  { num:21, name:"ASP",
    crowley:"The Vision of the Universe as Garden — Pan, the All.",
    vision:"Visão do Jardim do Universo. Pan — o Todo. A natureza em sua perfeiçãopagã.",
    angel:"CHIRZPA", note:"Thelema como aceitação total da natureza selvagem do ser.",
    freq:[432] },

  { num:22, name:"LIN",
    crowley:"The Vision of the Scales — Ma'at, perfect justice of the Law.",
    vision:"Visão da Lei Perfeita. Ma'at — a justiça absoluta do Thelema manifestada.",
    angel:"OZIDAIA", note:"'Every man and every woman is a star.' — Liber AL I:3.",
    freq:[528] },

  { num:23, name:"TOR",
    crowley:"The Vision of the Hanged Man — Water, sacrifice and redemption.",
    vision:"Visão do Enforcado. Sacrifício voluntário — a morte do ego como ato sagrado.",
    angel:"RONOAMB", note:"O caminho de Mem — a morte iniciática que precede o renascimento.",
    freq:[396] },

  { num:24, name:"NIA",
    crowley:"The Vision of Death and the Serpent — Scorpio and transformation.",
    vision:"Visão da Morte e da Serpente. Escorpião — morte como portal de transformação.",
    angel:"ORANCIR", note:"Kundalini — a serpente que sobe através de todas as mortes.",
    freq:[285] },

  { num:25, name:"VTI",
    crowley:"The Vision of the Arrow — Sagittarius, the Quest of the Holy Grail.",
    vision:"Visão da Flecha e do Arco. Sagitário — a busca pelo Santo Graal como Vontade Verdadeira.",
    angel:"MIRZIND", note:"A jornada interior que não tem fim — o peregrino é a própria flecha.",
    freq:[417] },

  { num:26, name:"DES",
    crowley:"The Vision of the Devil — Pan, earthly force and the body sacred.",
    vision:"Visão do Diabo como Pan. O corpo sagrado — a matéria como expressão divina.",
    angel:"POPHAND", note:"'The body is a sacrament.' A carne como templo do Espírito.",
    freq:[285] },

  { num:27, name:"ZAA",
    crowley:"The Vision of the Tower struck by Lightning — sudden illumination.",
    vision:"Visão da Torre Destruída. A iluminação súbita que destrói todas as estruturas falsas.",
    angel:"SAZIAMI", note:"Marte — a destruição necessária para a construção do verdadeiro eu.",
    freq:[396] },

  { num:28, name:"BAG",
    crowley:"The Vision of the Star — Aquarius, hope and the infinite cosmos.",
    vision:"Visão da Estrela de Esperança. Aquário — Nuit como corpo de estrelas infinitas.",
    angel:"LABNIXP", note:"'Every man and every woman is a star' — cada ser é um universo.",
    freq:[528] },

  { num:29, name:"RII",
    crowley:"The Vision of the Moon of Earth — the astral light of the body.",
    vision:"Visão da Lua Terrestre. Arcoverde — a luz astral do corpo físico no Nordeste do Brasil.",
    angel:"VASTRIM", note:"★ Seu Éther local. A Lua como espelho da alma individual.",
    freq:[432], arcoverde:true },

  { num:30, name:"TEX",
    crowley:"The Vision of the Outermost — the veil of the material world.",
    vision:"Visão do Mais Externo. O véu do mundo material — o ponto de entrada do Thelema.",
    angel:"TAONGLA", note:"O início de tudo — o ponto mais baixo que é também o portal mais acessível.",
    freq:[174] },
];

// Key Thelema formulas
export const THELEMA_FORMULAS = [
  { formula:"93",        meaning:"Thelema (Vontade) = Agapé (Amor) — ambas = 93 em gematria grega" },
  { formula:"Do what thou wilt", meaning:"Faz o que queres — a totalidade da Lei" },
  { formula:"Love is the law",   meaning:"O Amor é a Lei — amor sob Vontade" },
  { formula:"666",       meaning:"A Besta Solar — o número do homem iluminado" },
  { formula:"NUIT",      meaning:"Nossa Senhora das Estrelas — o Espaço infinito" },
  { formula:"HADIT",     meaning:"O Ponto no Centro — a Chama que habita cada ser" },
  { formula:"HORUS",     meaning:"O Herdeiro — o Aeon atual (desde 1904)" },
  { formula:"BABALON",   meaning:"A Grande Mãe — o Cálice que recebe toda luz" },
];

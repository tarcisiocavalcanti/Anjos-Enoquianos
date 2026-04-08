// ── Geometry ─────────────────────────────────────────────────────
export const toRad = d => (d * Math.PI) / 180;

export function haversine(la1, ln1, la2, ln2) {
  const R = 6371;
  const dLa = toRad(la2 - la1);
  const dLn = toRad(ln2 - ln1);
  const a = Math.sin(dLa / 2) ** 2 + Math.cos(toRad(la1)) * Math.cos(toRad(la2)) * Math.sin(dLn / 2) ** 2;
  return R * 2 * Math.asin(Math.sqrt(a));
}

export function findClosest(lat, lng, aethyrs) {
  let best = null, bd = Infinity;
  aethyrs.forEach(a =>
    a.parts.forEach(p => {
      const d = haversine(lat, lng, p.lat, p.lng);
      if (d < bd) { bd = d; best = { aethyr: a, part: p, dist: Math.round(d) }; }
    })
  );
  return best;
}

export function toXY(lng, lat, W = 860, H = 420) {
  return { x: ((lng + 180) / 360) * W, y: ((85 - lat) / 170) * H };
}

// ── Sigil builder ────────────────────────────────────────────────
export function buildSigil(name) {
  const s = name.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const r = (n, mx = 1, mn = 0) => mn + (((s * (n + 1) * 2654435769) % 1000) / 1000) * (mx - mn);
  const cx = 100, cy = 95;
  const pts = name.split('').map((c, i) => {
    const angle = (i / name.length) * Math.PI * 2 + r(i) * 0.8;
    const rad   = 38 + r(i + 7, 38);
    return { x: cx + rad * Math.cos(angle), y: cy + rad * Math.sin(angle) };
  });
  const path = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ') + ' Z';
  const hept = [0,1,2,3,4,5,6].map(i => {
    const a = (i / 7) * Math.PI * 2;
    return `${(cx + 58 * Math.cos(a)).toFixed(1)},${(cy + 58 * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
  return { path, cx, cy, hept, cR: 20 + r(3, 15) };
}

// ── Audio ────────────────────────────────────────────────────────
export function playTones(freqs, dur = 12) {
  if (typeof window === 'undefined') return null;
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  freqs.forEach((f, i) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = i === 0 ? 'sine' : i === 1 ? 'triangle' : 'sine';
    o.frequency.value = f;
    g.gain.setValueAtTime(0.001, ctx.currentTime);
    g.gain.linearRampToValueAtTime(0.10 / freqs.length, ctx.currentTime + 2);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    o.connect(g).connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + dur);
  });
  return ctx;
}

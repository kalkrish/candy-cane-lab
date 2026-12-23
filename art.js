/* All drawing. Units are world units (16 x 12) with y pointing DOWN inside this file. */
const Art = (E) => {
  const W = E.W, H = E.H, T = Math.PI * 2;
  let c; // current 2d context
  const F = f => { c.fillStyle = f; c.fill(); };
  const S = (s, w = .06) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
  const rr = (x, y, w, h, r = .1, f) => { c.beginPath(); c.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2)); if (f) F(f); };
  const ci = (x, y, r, f) => { c.beginPath(); c.arc(x, y, r, 0, T); if (f) F(f); };
  const pg = (p, f) => { c.beginPath(); p.forEach((q, i) => c[i ? 'lineTo' : 'moveTo'](q[0], q[1])); c.closePath(); if (f) F(f); };
  const ln = (p, s, w) => { c.beginPath(); p.forEach((q, i) => c[i ? 'lineTo' : 'moveTo'](q[0], q[1])); c.lineCap = c.lineJoin = 'round'; S(s, w); };
  const gr = (y0, y1, ...st) => { const g = c.createLinearGradient(0, y0, 0, y1); st.forEach((s, i) => g.addColorStop(i / (st.length - 1), s)); return g; };
  const star = (x, y, r, f, n = 5, k = .45) => { const p = []; for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n - Math.PI / 2, q = i % 2 ? r * k : r; p.push([x + q * Math.cos(a), y + q * Math.sin(a)]); } pg(p, f); };
  const at = (x, y, s, f) => { c.save(); c.translate(x, y); c.scale(s, s); f(); c.restore(); };
  const rnd = s => () => (s = (s * 48271) % 2147483647) / 2147483647;
  const lights = (x0, y0, x1, y1, sag, n = 9) => {
    c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + sag * 2, x1, y1); S('rgba(20,20,30,.6)', .03);
    for (let i = 1; i < n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = (1 - t) ** 2 * y0 + 2 * t * (1 - t) * ((y0 + y1) / 2 + sag * 2) + t * t * y1; ci(x, y + .08, .09, ['#ff5a5a', '#ffd45e', '#6fe0b0', '#7fc4ff'][i % 4]); }
  };

  /* ---------- landmarks, drawn with the base at y = 0 ---------- */
  const tree = (x, y, s, f = '#0f4a45', snow = 1) => at(x, y, s, () => {
    c.fillStyle = '#3b2a26'; c.fillRect(-.12, -.4, .24, .4);
    for (const [w, a, b] of [[1.1, -.3, -1.5], [.9, -1, -2.2], [.65, -1.7, -3]]) { pg([[-w, a], [0, b], [w, a]], f); if (snow) pg([[-w * .45, b + (a - b) * .45], [0, b], [w * .45, b + (a - b) * .45], [w * .15, b + (a - b) * .36], [-w * .12, b + (a - b) * .5]], '#e8f4f5'); }
  });
  const needle = (x, y, s, f = '#d7e6e8', d = '#8fb0b6') => at(x, y, s, () => {
    c.beginPath(); c.moveTo(-.9, 0); c.quadraticCurveTo(-.12, -2.6, -.32, -5.6); c.lineTo(.32, -5.6); c.quadraticCurveTo(.12, -2.6, .9, 0); c.lineTo(.6, 0); c.quadraticCurveTo(.1, -2, 0, -3); c.quadraticCurveTo(-.1, -2, -.6, 0); F(f);
    c.beginPath(); c.ellipse(0, -5.75, 1.35, .22, 0, 0, T); F(d); c.beginPath(); c.ellipse(0, -5.95, 1.15, .24, 0, 0, T); F(f);
    pg([[-.8, -6.1], [.8, -6.1], [.16, -6.65], [-.16, -6.65]], d); pg([[-.07, -6.6], [.07, -6.6], [0, -8]], f);
    for (let i = -3; i <= 3; i++) ci(i * .32, -5.78, .06, '#ffd45e'); star(0, -8.1, .34, '#ffd45e');
  });
  const gopuram = (x, y, s, f = '#c9694b', l = '#f0a765') => at(x, y, s, () => {
    c.fillStyle = f; c.fillRect(-1.7, -1.1, 3.4, 1.1); rr(-.38, -.85, .76, .85, .3, '#5b2430');
    for (let i = 0; i < 6; i++) { const w = 1.6 - i * .19, t = -1.1 - i * .62; c.fillStyle = i % 2 ? f : l; c.fillRect(-w, t - .62, w * 2, .62); c.fillStyle = 'rgba(80,20,40,.28)'; c.fillRect(-w, t - .1, w * 2, .1); for (let k = -3; k <= 3; k++) { rr(k * w * .27 - .07, t - .47, .14, .32, .07, i % 2 ? '#ffd9a0' : '#7fc1b2'); } }
    rr(-.6, -5.3, 1.2, .5, .25, f); for (let k = -2; k <= 2; k++) pg([[k * .22 - .06, -5.28], [k * .22, -5.68], [k * .22 + .06, -5.28]], '#ffd45e');
  });
  const palm = (x, y, s, f = '#4c2a3a') => at(x, y, s, () => {
    c.beginPath(); c.moveTo(-.14, 0); c.quadraticCurveTo(.4, -2, .22, -4); c.lineTo(.4, -4); c.quadraticCurveTo(.7, -2, .16, 0); F(f);
    for (const [dx, dy] of [[-1.7, .5], [-1.4, -.6], [-.5, -1.2], [.8, -1.2], [1.7, -.6], [1.9, .5]]) { c.beginPath(); c.moveTo(.3, -4); c.quadraticCurveTo(.3 + dx * .5, -4 + dy - .5, .3 + dx, -4 + dy); c.quadraticCurveTo(.3 + dx * .45, -4 + dy * .4 + .05, .3, -3.85); F(f); }
    ci(.2, -3.8, .13, '#7a4a35'); ci(.45, -3.78, .13, '#7a4a35');
  });
  const fuji = (x, y, w, h, f = '#6e64a8', far) => { c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x - w * .32, y - h * .45, x - w * .14, y - h); c.lineTo(x + w * .14, y - h); c.quadraticCurveTo(x + w * .32, y - h * .45, x + w, y); F(f);
    c.beginPath(); c.moveTo(x - w * .14, y - h); c.lineTo(x + w * .14, y - h); c.quadraticCurveTo(x + w * .2, y - h * .77, x + w * .31, y - h * .58); c.lineTo(x + w * .17, y - h * .68); c.lineTo(x + w * .08, y - h * .52); c.lineTo(x - w * .03, y - h * .68); c.lineTo(x - w * .14, y - h * .5); c.lineTo(x - w * .2, y - h * .66); c.lineTo(x - w * .31, y - h * .57); c.quadraticCurveTo(x - w * .2, y - h * .77, x - w * .14, y - h); F(far || '#fff'); };
  const pagoda = (x, y, s, f = '#8f2f3c') => at(x, y, s, () => { for (let i = 0; i < 5; i++) { const w = 1.25 - i * .15, t = -i * .95; c.fillStyle = '#f4dcc0'; c.fillRect(-w * .6, t - .7, w * 1.2, .7); rr(-.13, t - .55, .26, .4, .04, '#ffd45e'); c.beginPath(); c.moveTo(-w * 1.25, t - .62); c.quadraticCurveTo(-w * .6, t - .78, -w * .5, t - 1.05); c.lineTo(w * .5, t - 1.05); c.quadraticCurveTo(w * .6, t - .78, w * 1.25, t - .62); F(f); ln([[-w, t - .8], [w, t - .8]], 'rgba(255,255,255,.75)', .07); } ln([[0, -4.8], [0, -6]], '#e8b84a', .07); });
  const torii = (x, y, s, f = '#d8402f') => at(x, y, s, () => { pg([[-1.1, 0], [-.95, -2.6], [-.7, -2.6], [-.8, 0]], f); pg([[1.1, 0], [.95, -2.6], [.7, -2.6], [.8, 0]], f); c.fillStyle = f; c.fillRect(-1.25, -2.15, 2.5, .24); c.beginPath(); c.moveTo(-1.7, -3); c.quadraticCurveTo(0, -2.65, 1.7, -3); c.lineTo(1.55, -2.55); c.quadraticCurveTo(0, -2.4, -1.55, -2.55); F('#3a1f2c'); c.beginPath(); c.moveTo(-1.5, -2.62); c.quadraticCurveTo(0, -2.45, 1.5, -2.62); S(f, .13); });
  const paperStar = (x, y0, y, r, f) => { ln([[x, y0], [x, y - r]], 'rgba(60,20,40,.5)', .03); ci(x, y, r * 1.5, 'rgba(255,240,180,.22)'); star(x, y, r, f, 7, .5); star(x, y, r * .5, '#fff3c4', 7, .5); };

  /* ---------- backdrops ---------- */
  const back = {
    Seattle() {
      c.fillStyle = gr(0, 11, '#123f57', '#2f7f8d', '#a9d3cc'); c.fillRect(0, 0, W, H);
      const r = rnd(5); for (let i = 0; i < 40; i++) ci(r() * W, r() * 6, .015 + r() * .03, 'rgba(255,255,255,.75)');
      // Mount Rainier: broad, with a rounded, lopsided top
      c.beginPath(); c.moveTo(4.5, 10.2); c.bezierCurveTo(8, 8.6, 9, 6.9, 10.1, 6); c.bezierCurveTo(10.8, 5.3, 11.6, 5.2, 12.2, 5.7); c.bezierCurveTo(12.9, 5.9, 13.2, 6.7, 14.2, 7.5); c.bezierCurveTo(15, 8.2, 16, 9, 17.5, 10.2); F('#6fa9b2');
      c.beginPath(); c.moveTo(8.3, 7.65); c.bezierCurveTo(9.2, 6.8, 9.5, 6.5, 10.1, 6); c.bezierCurveTo(10.8, 5.3, 11.6, 5.2, 12.2, 5.7); c.bezierCurveTo(12.9, 5.9, 13.2, 6.7, 14.2, 7.5); c.lineTo(15.1, 8.25); for (const q of [[13.9, 7.9], [13.6, 8.7], [12.6, 7.6], [12, 8.9], [11.2, 7.5], [10.4, 8.6], [9.9, 7.5], [9, 8.3], [9.1, 7.5]]) c.lineTo(...q); c.closePath(); F('#dcefee');
      c.beginPath(); c.moveTo(0, 9.4); c.bezierCurveTo(4, 8.3, 7, 9.8, 10, 9); c.bezierCurveTo(13, 8.4, 15, 9.4, W, 8.9); c.lineTo(W, H); c.lineTo(0, H); F('#4a8b92');
      for (const [x, h, w] of [[4.6, 2.2, .7], [5.5, 3.1, .8], [6.5, 2.5, .6], [7.2, 1.8, .9]]) { c.fillStyle = '#3a7680'; c.fillRect(x, 10.3 - h, w, h); for (let i = 0; i < h * 3; i++) for (let k = 0; k < 2; k++) if (r() > .45) { c.fillStyle = 'rgba(255,214,110,.75)'; c.fillRect(x + .12 + k * w * .45, 10.45 - h + i * .33, .13, .15); } }
      needle(2.3, 10.4, .88, '#b9d6d8', '#7ba5ac');
      c.fillStyle = gr(10, 11.4, '#2d6a78', '#1d5262'); c.fillRect(0, 10.2, W, 2);
      at(12.2, 10.6, .8, () => { pg([[-1.9, -.35], [1.9, -.35], [1.6, .15], [-1.6, .15]], '#eef6f4'); c.fillStyle = '#eef6f4'; c.fillRect(-1.3, -.85, 2.6, .5); c.fillRect(-.5, -1.2, 1, .4); c.fillStyle = '#1e7a63'; c.fillRect(-1.75, -.2, 3.5, .12); for (let i = -4; i < 5; i++) ci(i * .27, -.6, .06, '#ffd45e'); });
      tree(.3, 11.2, .8, '#1a5a58'); tree(15.6, 11.3, 1, '#1a5a58'); tree(14.5, 11.2, .6, '#226663');
    },
    Chennai() {
      c.fillStyle = gr(0, 9, '#8f3a5e', '#e8694f', '#ffc27a'); c.fillRect(0, 0, W, H);
      ci(11.8, 7.8, 1.5, '#ffe3a1'); ci(11.8, 7.8, 2.4, 'rgba(255,227,161,.25)');
      c.fillStyle = gr(8.4, 11, '#d9786a', '#8a4b6e'); c.fillRect(0, 8.4, W, 4);
      for (const [x, y, w] of [[10.4, 8.7, 2.8], [10.9, 9.1, 2], [10.2, 9.6, 3], [11.2, 10, 1.4]]) rr(x, y, w, .09, .05, 'rgba(255,232,170,.75)');
      at(14.6, 9.2, .75, () => { pg([[-.42, 0], [-.27, -4], [.27, -4], [.42, 0]], '#f7e3cf'); c.fillStyle = '#c23b3b'; c.fillRect(-.38, -1.4, .76, .7); c.fillRect(-.32, -2.9, .64, .7); rr(-.4, -4.5, .8, .5, .08, '#ffd45e'); pg([[-.45, -4.5], [0, -5], [.45, -4.5]], '#c23b3b'); });
      gopuram(3.1, 10.7, 1.15, '#c25a4c', '#e08a5c');
      palm(.5, 11.2, 1.25, '#6b2e4a'); palm(15.3, 11.3, 1.2, '#6b2e4a'); palm(6.7, 11, .8, '#85405a');
      for (const [x, y, r, f] of [[1.6, 1.9, .5, '#ffd45e'], [5.7, 1.2, .38, '#ff8f7a'], [10.3, 1.3, .42, '#8fe0cf'], [14.4, 1.9, .5, '#ffd45e']]) paperStar(x, 0, y, r, f);
    },
    Japan() {
      c.fillStyle = gr(0, 10.5, '#2a2a63', '#7a5aa6', '#f3a9ae'); c.fillRect(0, 0, W, H);
      const r = rnd(11); for (let i = 0; i < 45; i++) ci(r() * W, r() * 5.5, .015 + r() * .03, 'rgba(255,255,255,.8)');
      ci(13.2, 2.4, .85, '#fff1d6'); fuji(6.6, 10.6, 6.6, 6, '#8b78bd', '#f7ecf6');
      c.beginPath(); c.moveTo(0, 10); c.bezierCurveTo(4, 9.2, 8, 10.4, 11, 9.8); c.bezierCurveTo(13, 9.4, 15, 10, W, 9.7); c.lineTo(W, H); c.lineTo(0, H); F('#735a9b');
      pagoda(13.6, 10.9, .92, '#a5405a'); torii(2.2, 11, .95, '#d5535a'); tree(.4, 11.2, .75, '#4d4380'); tree(15.6, 11.2, .7, '#4d4380'); tree(11.5, 11.1, .55, '#5a4e8d');
      lights(0, .5, 5.4, .3, .5); lights(5.4, .3, 10.8, .3, .5); lights(10.8, .3, 16, .5, .5);
    },
    Everywhere() {
      c.fillStyle = gr(0, 11, '#0c1640', '#23427a', '#5a86a8'); c.fillRect(0, 0, W, H);
      const r = rnd(21); for (let i = 0; i < 90; i++) ci(r() * W, r() * 8, .015 + r() * .035, 'rgba(255,255,255,.8)');
      for (const [y, f] of [[3.4, 'rgba(110,235,190,.17)'], [4.3, 'rgba(180,140,255,.17)']]) { c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(5, y - 3, 10, y + 2.5, 16, y - 1.6); c.lineTo(16, y + .2); c.bezierCurveTo(10, y + 4, 5, y - 1, 0, y + 1.8); F(f); }
      fuji(13, 10.9, 4, 3.4, '#4d6da0', '#d5e2f3'); needle(2, 11, .72, '#6f93b8', '#5479a2'); gopuram(7.9, 11, .82, '#47669a', '#5b7db0'); pagoda(13.2, 11.1, .55, '#3b5587');
      at(8, 1.7, .42, () => { for (let i = 0; i < 3; i++) { const x = -6 + i * 1.7; rr(x, -.4, 1, .45, .2, '#0a1130'); ln([[x + .9, -.3], [x + 1.25, -.9]], '#0a1130', .16); ln([[x + .15, 0], [x - .15, .55]], '#0a1130', .1); ln([[x + .85, 0], [x + 1.15, .5]], '#0a1130', .1); } });
    },
  };
  const cache = {};
  function scene(city, w) {
    const k = city + w; if (cache[k]) return cache[k];
    const o = document.createElement('canvas'), keep = c; o.width = w; o.height = Math.round(w * .75);
    c = o.getContext('2d'); c.scale(w / W, w / W); back[city](); c = keep;
    for (const q in cache) if (!q.endsWith(w)) delete cache[q];
    return cache[k] = o;
  }
  function pano(cv) { // three cities side by side
    c = cv.getContext('2d'); const w = cv.width, h = cv.height, s = Math.max(h / 12, w / 3 / 12), cw = w / 3;
    ['Seattle', 'Chennai', 'Japan'].forEach((k, i) => {
      c.save(); c.beginPath(); const l = h * .12;
      c.moveTo(i ? i * cw + l : 0, 0); c.lineTo(i < 2 ? (i + 1) * cw + l : w, 0); c.lineTo(i < 2 ? (i + 1) * cw - l : w, h); c.lineTo(i ? i * cw - l : 0, h); c.clip();
      const focus = [3.4, 4, 5.4][i]; const x = Math.max(w > cw * 3 ? 0 : -1e9, 0) + i * cw + cw / 2 - focus * s;
      c.fillStyle = ['#2f7f8d', '#e8694f', '#7a5aa6'][i]; c.fillRect(0, 0, w, h);
      const sc = scene(k, Math.round(16 * s)); let px = Math.min(i * cw - l, x); px = Math.max(px, (i + 1) * cw + l - 16 * s); c.drawImage(sc, px, h - 12 * s); c.restore();
      if (i) { c.lineCap = 'butt'; const a = [i * cw + l, -9], b = [i * cw - l, h + 9], t = Math.max(8, w / 90); for (const [col, d] of [['#fff', []], ['#d92b3a', [t * 1.2, t * 1.2]]]) { c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.setLineDash(d); S(col, t); } c.setLineDash([]); }
    });
    c.fillStyle = gr(h * .8, h, 'rgba(13,58,61,0)', '#0d3a3d'); c.fillRect(0, h * .8, w, h * .21);
  }

  /* ---------- things in a level (origin at the body centre, y down) ---------- */
  const snowTop = (x, y, w, t = .2) => { c.beginPath(); c.moveTo(x, y + t); const n = Math.max(2, Math.round(w / .9)); c.lineTo(x, y); c.lineTo(x + w, y); c.lineTo(x + w, y + t); for (let i = n; i > 0; i--) c.quadraticCurveTo(x + (i - .5) * w / n, y + t * (i % 2 ? 2.1 : 1.3), x + (i - 1) * w / n, y + t); F('#fff'); };
  const gift = (w, h, a = '#d92b3a', b = '#ffd45e') => { rr(-w / 2, -h / 2, w, h, .06, a); c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(w * .1, -h / 2, w * .4, h); c.fillStyle = b; c.fillRect(-w * .1, -h / 2, w * .2, h); c.fillRect(-w / 2, -h * .1, w, h * .2); c.beginPath(); c.ellipse(-w * .14, -h * .5, w * .16, h * .1, .5, 0, T); c.ellipse(w * .14, -h * .5, w * .16, h * .1, -.5, 0, T); F(b); };
  const orn = (r, a, b, mark) => { rr(-.12, -r - .1, .24, .2, .04, '#e8b84a'); ci(0, 0, r, a); c.save(); ci(0, 0, r); c.clip(); c.fillStyle = b; c.fillRect(-r, -r * .3, r * 2, r * .6); mark?.(); ci(r * .5, r * .55, r, 'rgba(0,0,0,.13)'); c.restore(); ci(-r * .35, -r * .45, r * .17, 'rgba(255,255,255,.8)'); };
  const ground = { Seattle: ['#d8ebee', '#a9cdd4'], Chennai: ['#f2cd8f', '#d99f63'], Japan: ['#efe6f5', '#c3b2da'], Everywhere: ['#dfe9f6', '#a5bbd8'] };
  const slab = (p, city) => { const [a, b] = ground[city], h = p.h, w = p.w; c.fillStyle = gr(-h / 2, h / 2, b, b); c.fillRect(-w / 2, -h / 2, w, h); if (city === 'Chennai') { c.fillStyle = a; c.fillRect(-w / 2, -h / 2, w, .22); } else snowTop(-w / 2, -h / 2, w, .16); };
  const wheel = (r, f = '#2a2430') => { ci(0, 0, r, f); ci(0, 0, r * .55, '#f3ead9'); c.fillStyle = f; c.fillRect(-r * .5, -.035, r, .07); c.fillRect(-.035, -r * .5, .07, r); };
  const skin = {
    ground: (p, L) => slab(p, L.city),
    wood: p => { rr(-p.w / 2, -p.h / 2, p.w, p.h, .08, '#8a5636'); ln([[-p.w / 2 + .2, 0], [p.w / 2 - .2, 0]], '#6d4028', .04); if (p.w > 1) snowTop(-p.w / 2, -p.h / 2 - .02, p.w, .08); },
    crate: p => { const h = p.h; if (p.k === 'cup') { rr(-p.w / 2, -h, p.w, h, .05, 'rgba(110,64,36,.55)'); for (let i = 0; i < 4; i++) { rr(-p.w / 2, -h + i * h / 4 + .04, p.w, h / 4 - .08, .04, i % 2 ? '#b77b4a' : '#c78a55'); } c.fillStyle = '#8a5636'; c.fillRect(-p.w / 2, -h, .2, h); c.fillRect(p.w / 2 - .2, -h, .2, h); rr(-.75, -h * .72, 1.5, .5, .06, '#fff8ee'); c.fillStyle = '#b51f2d'; c.font = '800 .33px "Baloo 2",sans-serif'; c.textAlign = 'center'; c.fillText('MARKET', 0, -h * .72 + .38); } else { rr(-p.w / 2, -h / 2, p.w, h, .06, '#b77b4a'); ln([[-p.w / 2 + .1, h / 2 - .1], [p.w / 2 - .1, -h / 2 + .1]], '#8a5636', .1); snowTop(-p.w / 2, -h / 2 - .02, p.w, .09); } },
    snowbank: (p, L) => { pg(p.pts.map(q => [q[0], -q[1]]), '#8fbcc6'); const t = p.pts.slice(2); ln(t.map(q => [q[0], -q[1] + .12]), '#fff', .26); },
    sand: p => { pg(p.pts.map(q => [q[0], -q[1]]), '#c98a56'); ln(p.pts.slice(1).map(q => [q[0], -q[1] + .07]), '#f7d9a2', .15); },
    track: p => { pg(p.pts.map(q => [q[0], -q[1]]), '#5d5486'); const t = p.pts.slice(2); ln(t.map(q => [q[0], -q[1] + .1]), '#fff', .2); ln(t.map(q => [q[0], -q[1] + .03]), '#40395f', .06); },
    roof: p => { const f = '#3b4f80'; if (p.k === 'box') { c.fillStyle = f; c.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); snowTop(-p.w / 2, -p.h / 2, p.w, .13); } else { pg(p.pts.map(q => [q[0], -q[1]]), f); ln(p.pts.slice(2).map(q => [q[0], -q[1] + .08]), '#fff', .17); } c.fillStyle = '#ffd45e'; const [x, y] = p.k === 'box' ? [p.w > 2 ? -2.2 : 9, -.6] : [1.2, -2.6]; for (let i = 0; i < 3; i++) if (x < 9) rr(x + i * 1.2, y, .5, .7, .06, '#ffd45e'); },
    peg: () => { ci(0, 0, .27, '#8a5a10'); ci(0, 0, .2, '#ffc94d'); ci(-.06, -.07, .06, '#fff3c4'); },
    stone: p => { rr(-p.w / 2, -p.h / 2, p.w, p.h, .06, '#8d8296'); c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(-p.w / 2, -p.h / 2, p.w, .14); },
    ornament: p => orn(p.r, '#d92b3a', '#ffd45e'), oS: p => orn(p.r, '#1f8a8a', '#fff', () => at(0, .26, .085, () => needle(0, 0, 1, '#0f5a5f', '#0f5a5f'))), oC: p => orn(p.r, '#e0662f', '#ffe1a6', () => star(0, 0, .19, '#b51f2d', 7, .5)), oJ: p => orn(p.r, '#fff', '#fff', () => ci(0, 0, .2, '#d92b3a')),
    snowball: p => { ci(0, 0, p.r, '#fff'); c.save(); ci(0, 0, p.r); c.clip(); ci(p.r * .4, p.r * .5, p.r, 'rgba(120,170,190,.3)'); c.restore(); ci(-.16, -.1, .05, '#23393c'); ci(.14, -.1, .05, '#23393c'); c.beginPath(); c.arc(0, .02, .17, .4, 2.7); S('#23393c', .04); ci(0, 0, p.r); S('#7fa9b4', .04); },
    mug: p => { const { w, h } = p; c.beginPath(); c.arc(w / 2, -h * .5, .4, -1.4, 1.4); S('#b51f2d', .16); rr(-w / 2, -h, w, h, .14, '#d92b3a'); c.fillStyle = 'rgba(0,0,0,.14)'; c.fillRect(w * .15, -h + .1, w * .35 - .02, h - .15); c.fillStyle = '#fff'; c.fillRect(-w / 2, -h * .62, w, .5); star(0, -h * .62 + .25, .2, '#1f8a8a'); c.beginPath(); c.ellipse(0, -h, w / 2, .16, 0, 0, T); F('#5b2d1c'); ci(-.18, -h, .13, '#fff'); ci(.14, -h - .03, .12, '#fff'); },
    cricket: p => { ci(0, 0, p.r, '#b51f2d'); c.beginPath(); c.ellipse(0, 0, p.r * .3, p.r, 0, 0, T); S('#ffe9d0', .05); ci(-.13, -.17, .07, 'rgba(255,255,255,.6)'); },
    stump: p => { rr(-p.w / 2, -p.h / 2, p.w, p.h, .07, '#ffe2ad'); c.fillStyle = '#d92b3a'; c.fillRect(-p.w / 2, -p.h / 2 + .25, p.w, .14); rr(-p.w / 2, -p.h / 2, p.w, p.h, .07); S('#8a4a2a', .04); },
    diya: p => { const { w, h } = p; c.beginPath(); c.moveTo(-w / 2, -h); c.quadraticCurveTo(-w / 2, 0, -w / 4, 0); c.lineTo(w / 4, 0); c.quadraticCurveTo(w / 2, 0, w / 2, -h); F('#b5651d'); c.beginPath(); c.moveTo(-w / 2, -h); c.lineTo(w / 2, -h); S('#ffd45e', .1); },
    gopuram: p => { pg(p.pts.map(q => [q[0], -q[1]]), '#a93f4d'); for (let i = 0; i < 7; i++) { const k = i / 7, w = 1.7 - k * .8, y = -1 - i; c.fillStyle = i % 2 ? '#ffb765' : '#4aa59a'; c.fillRect(8 - w + .06, y - .62, w * 2 - .12, .42); for (let q = -2; q <= 2; q++) rr(8 + q * w * .36 - .1, y - .58, .2, .34, .1, '#6b1f35'); } for (let q = -2; q <= 2; q++) pg([[8 + q * .34 - .08, -8], [8 + q * .34, -8.01], [8 + q * .34 + .08, -8]], '#ffd45e'); },
    auto: p => { const w = p.w, h = p.h; rr(-w / 2, -h, w, h * .95, .22, '#ffc928'); rr(-w / 2, -h * .42, w, h * .42, .08, '#1d6b45'); rr(-w * .12, -h * .86, w * .3, h * .42, .06, '#3a2a33'); rr(w * .25, -h * .86, w * .18, h * .42, .06, '#bfe5ea'); ci(w / 2 - .04, -h * .3, .09, '#fff3c4'); star(-w * .3, -h * .66, .17, '#d92b3a'); },
    idli: p => { c.beginPath(); c.ellipse(0, 0, p.r, p.r * .97, 0, 0, T); F('#fffaf0'); ci(.08, .1, p.r * .72, '#f1e6d2'); for (const [x, y] of [[-.15, -.1], [.1, -.18], [.02, .1], [.2, .07], [-.12, .18]]) ci(x, y, .035, '#d8c7a8'); ci(0, 0, p.r); S('#b89d74', .04); },
    steel: p => { const { w, h } = p; rr(-w / 2, -h, w, h, .2, '#c5ced6'); c.fillStyle = '#eef3f6'; c.fillRect(-w / 2 + .3, -h + .2, .22, h - .4); c.fillStyle = '#94a3b0'; c.fillRect(-w / 2, -h * .35, w, .1); rr(-w / 2 - .1, -h - .06, w + .2, .16, .08, '#94a3b0'); for (const x of [-.6, 0, .6]) { c.beginPath(); c.moveTo(x, -h - .3); c.quadraticCurveTo(x + .25, -h - .6, x, -h - .9); S('rgba(255,255,255,.55)', .08); } },
    brass: p => beamArt(p, '#e8b84a', '#a86f12'), red: p => beamArt(p, '#d92b3a', '#8f1622'),
    gift: p => gift(p.w, p.h, p.id === 'g1' ? '#1f8a5a' : '#d92b3a', p.id === 'g1' ? '#fff' : '#ffd45e'),
    palm: p => { rr(-p.w / 2, -p.h / 2, p.w, p.h, .1, '#7a4a35'); for (let i = 0; i < 7; i++) ln([[-p.w / 2 + .05, -p.h / 2 + .3 + i * .55], [p.w / 2 - .05, -p.h / 2 + .4 + i * .55]], '#57301f', .05); },
    star: p => { ci(0, 0, p.r * 1.5, 'rgba(255,240,170,.35)'); star(0, 0, p.r * 1.08, '#ffb52e', 7, .62); star(0, 0, p.r * .6, '#fff3c4', 7, .55); ci(0, 0, p.r); S('rgba(150,70,20,.55)', .04); },
    train: p => { const { w, h } = p; c.beginPath(); c.moveTo(-w / 2, 0); c.lineTo(-w / 2, -h + .1); c.lineTo(w * .1, -h); c.quadraticCurveTo(w * .45, -h * .9, w / 2 + .3, -.15); c.quadraticCurveTo(w / 2 + .3, 0, w / 2, 0); c.closePath(); F('#fff'); c.fillStyle = '#2456b8'; c.fillRect(-w / 2, -h * .38, w * .98, .16); for (let i = 0; i < 4; i++) rr(-w / 2 + .18 + i * .4, -h * .78, .26, .24, .05, '#2b3557'); pg([[w * .24, -h * .84], [w * .36, -h * .7], [w * .42, -h * .52], [w * .24, -h * .52]], '#2b3557'); },
    cake: p => { const { w, h } = p; rr(-w / 2, -h / 2, w, h, .1, '#ffe3a8'); for (const y of [-.25, .55]) { c.fillStyle = '#fff'; c.fillRect(-w / 2, y, w, .32); for (let i = 0; i < 6; i++) pg([[-w / 2 + .3 + i * .62, y + .04], [-w / 2 + .62 + i * .62, y + .04], [-w / 2 + .46 + i * .62, y + .3]], '#e23b4d'); } snowTop(-w / 2, -h / 2, w, .34); },
    berry: p => { c.beginPath(); c.moveTo(0, p.r); c.bezierCurveTo(-p.r * 1.3, p.r * .1, -p.r, -p.r, 0, -p.r * .85); c.bezierCurveTo(p.r, -p.r, p.r * 1.3, p.r * .1, 0, p.r); F('#e0243a'); for (const [x, y] of [[-.15, -.1], [.12, -.12], [0, .08], [-.1, .2], [.13, .15]]) ci(x, y, .03, '#ffe08a'); star(0, -p.r * .8, .22, '#2f9a55'); },
    lantern: p => { const { w, h } = p, y = -h / 2; c.fillStyle = '#8c86a0'; c.fillRect(-w * .22, y + h * .4, w * .44, h * .5); rr(-w / 2, h / 2 - .28, w, .28, .05, '#77708c'); rr(-w * .44, y + h * .2, w * .88, h * .24, .05, '#a7a1b8'); rr(-w * .22, y + h * .23, w * .44, h * .17, .05, '#ffd45e'); pg([[-w / 2, y + h * .2], [-w * .2, y + .06], [w * .2, y + .06], [w / 2, y + h * .2]], '#77708c'); ln([[-w * .4, y + h * .16], [-w * .15, y + .06], [w * .15, y + .06], [w * .4, y + h * .16]], '#fff', .12); },
    fuji: () => { pg([[6.6, -1], [8.7, -5.2], [9.5, -5.2], [11.6, -1]], '#5b4f97'); pg([[8.7, -5.2], [9.5, -5.2], [10.3, -3.6], [9.8, -3.9], [9.45, -3.3], [9.05, -3.9], [8.6, -3.35], [8.35, -3.9], [7.9, -3.6]], '#fff'); },
    tub: p => { const { w, h } = p; for (const x of [-.7, 0, .7]) { c.beginPath(); c.moveTo(x, -h - .15); c.quadraticCurveTo(x + .3, -h - .5, x, -h - .85); S('rgba(255,255,255,.6)', .08); } rr(-w / 2, -h, w, h, .08, '#c98f5a'); for (let i = 1; i < 7; i++) ln([[-w / 2 + i * w / 7, -h + .05], [-w / 2 + i * w / 7, -.05]], '#a26c3d', .04); c.fillStyle = '#7a8594'; c.fillRect(-w / 2, -h * .78, w, .12); c.fillRect(-w / 2, -h * .25, w, .12); rr(-w / 2 + .2, -h, w - .4, h * .55, .05, 'rgba(143,214,222,.85)'); },
    yuzu: p => { ci(0, 0, p.r, '#ffcf3a'); ci(.08, .1, p.r * .75, '#f7b81f'); ci(-.14, -.16, .06, '#fff3c4'); star(0, -p.r * .85, .13, '#2f9a55'); },
    sleigh: p => sleigh(p.w, 1.0), bigsleigh: p => { sleigh(p.w, p.h); ln([[-p.w / 2 - .15, -.03], [p.w / 2 + .2, -.03], [p.w / 2 + .5, -.35]], '#ffc94d', .12); },
  };
  const sleigh = (w, h) => { c.beginPath(); c.moveTo(-w / 2, 0); c.lineTo(-w / 2 - .12, -h - .12); c.quadraticCurveTo(-w * .3, -h * .55, 0, -h * .55); c.quadraticCurveTo(w * .35, -h * .55, w / 2, -h); c.lineTo(w / 2, 0); c.closePath(); F('#d92b3a'); c.fillStyle = '#d92b3a'; c.fillRect(-w / 2, -h, .2, h); c.fillRect(w / 2 - .2, -h, .2, h); ln([[-w / 2, -.12], [w / 2, -.12]], '#ffd45e', .1); star(0, -h * .32, .17, '#ffd45e'); };
  const beamArt = (p, a, b) => { rr(-p.w / 2, -.15, p.w, .3, .08, a); c.fillStyle = b; c.fillRect(-p.w / 2, .04, p.w, .1); if (p.lip) for (const d of [-1, 1]) rr(d * (p.w / 2 - .1) - .1, -.15 - p.lip, .2, p.lip + .1, .05, b); };
  const pivot = p => { pg([[p.x - .75, H - 1], [p.x - .14, H - p.y], [p.x + .14, H - p.y], [p.x + .75, H - 1]], '#5a3a2a'); };
  const target = {
    cabin: t => { const x = 14.4, y = H - 3.55; tree(12.6, y - .05, .75); rr(x - 1.2, y - 1.7, 2.4, 1.75, .04, '#8a4a30'); for (let i = 0; i < 5; i++) ln([[x - 1.2, y - .2 - i * .34], [x + 1.2, y - .2 - i * .34]], '#6d3722', .04); pg([[x - 1.6, y - 1.6], [x, y - 3], [x + 1.6, y - 1.6]], '#fff'); rr(x - .8, y - 1.2, .55, .5, .05, '#ffd45e'); rr(x + .1, y - 1.25, .65, 1.25, .05, '#d92b3a'); c.beginPath(); c.arc(x + .42, y - .85, .17, 0, T); S('#1f8a5a', .1); },
    gate: () => { for (const x of [13.1, 15.5]) { c.fillStyle = '#a93f4d'; c.fillRect(x - .16, H - 4.3, .32, 3.3); } rr(12.8, H - 4.75, 3, .5, .1, '#a93f4d'); for (let i = 0; i <= 10; i++) { const x = 13.1 + i * .24, y = H - 4.15 + Math.sin(i / 10 * Math.PI) * .55; ci(x, y, .15, i % 2 ? '#ff9d2e' : '#ffd45e'); } },
    station: () => { const y = H - 3.75; for (const x of [12.9, 15.5]) { c.fillStyle = '#40395f'; c.fillRect(x - .08, y - 2.7, .16, 2.7); } c.beginPath(); c.moveTo(12.3, y - 2.6); c.quadraticCurveTo(14.2, y - 3.5, 16, y - 2.6); c.closePath(); F('#a5405a'); ln([[12.5, y - 2.72], [14.2, y - 3.1], [15.9, y - 2.72]], '#fff', .12); rr(13.5, y - 2.4, 1.4, .5, .06, '#fff'); c.fillStyle = '#2456b8'; c.font = '800 .36px sans-serif'; c.textAlign = 'center'; c.fillText('東京', 14.2, y - 2.02); },
    village: () => { for (const [x, s, f] of [[12.7, .9, '#a5405a'], [14.8, 1.1, '#40395f']]) at(x, H - 1, s, () => { c.fillStyle = '#f4dcc0'; c.fillRect(-.8, -1.1, 1.6, 1.1); pg([[-1.15, -1.05], [0, -2.1], [1.15, -1.05]], f); ln([[-1.1, -1.1], [0, -2.12], [1.1, -1.1]], '#fff', .14); rr(-.5, -.8, .4, .4, .03, '#ffd45e'); rr(.1, -.85, .45, .85, .03, '#8a5636'); }); },
    chimney: () => { const y = H - 3.8; c.save(); c.translate(-1, 0); c.fillStyle = '#a14a3c'; c.fillRect(13.4, y - 1.9, 1.2, 1.9); for (let i = 0; i < 5; i++) ln([[13.4, y - .35 - i * .36], [14.6, y - .35 - i * .36]], '#7d3429', .04); snowTop(13.25, y - 2.05, 1.5, .16); star(14, y - 2.8, .38, '#ffd45e'); c.restore(); },
  };

  /* ---------- one frame ---------- */
  let flakes = null, no = null; const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const cane = (pts) => { // a drawn line is a candy cane
    c.lineCap = c.lineJoin = 'round'; const path = () => { c.beginPath(); pts.forEach((q, i) => c[i ? 'lineTo' : 'moveTo'](q[0], q[1])); if (pts.length === 1) c.lineTo(pts[0][0] + .01, pts[0][1]); };
    path(); S('#4a0d16', .36); path(); S('#fff', .27); c.lineCap = 'butt'; c.setLineDash([.2, .24]); path(); S('#d92b3a', .27); c.setLineDash([]);
  };
  function draw(cv, g, t, bits, dt) {
    c = cv.getContext('2d'); const L = g.level, s = cv.width / W;
    c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(scene(L.city, cv.width), 0, 0); c.setTransform(s, 0, 0, s, 0, 0);
    c.fillStyle = 'rgba(10,20,40,.1)'; c.fillRect(0, 0, W, H);
    if (L.city !== 'Chennai') {
      if (!flakes) { const r = rnd(3); flakes = Array.from({ length: 45 }, () => [r() * W, r() * H, .03 + r() * .05, .4 + r() * .8]); }
      for (const f of flakes) { if (!still) { f[1] += f[3] * dt; if (f[1] > H) f[1] = 0; } ci(f[0] + Math.sin(t * .6 + f[1]) * .25, f[1], f[2], 'rgba(255,255,255,.7)'); }
    }
    for (const z of L.no) { // no-draw areas
      const x = z.x0, y = H - z.y1, w = z.x1 - z.x0, h = z.y1 - z.y0; c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = 'rgba(12,16,40,.24)'; c.fillRect(x, y, w, h);
      c.beginPath(); for (let i = -h; i < w; i += .55) { c.moveTo(x + i, y + h); c.lineTo(x + i + h, y); } c.lineCap = 'butt'; S('rgba(255,255,255,.13)', .07); c.restore();
      c.setLineDash([.25, .18]); c.beginPath(); c.rect(x, y, w, h); S('rgba(255,255,255,.75)', .05); c.setLineDash([]);
      if (w > 2.4) { c.fillStyle = 'rgba(255,255,255,.92)'; c.font = '700 .42px "Baloo 2",sans-serif'; c.textAlign = 'center'; c.fillText('No drawing', x + w / 2, y + .6); }
    }
    if (L.water) { const z = L.water; c.fillStyle = '#17627a'; c.fillRect(z.x0, H - z.y1, z.x1 - z.x0, z.y1); for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(z.x0 + .45 + i * .9, H - z.y1, .45, 0, Math.PI); F('#2b86a0'); } }
    const hl = L.line || L.lineG; if (hl) { c.setLineDash([.35, .22]); ln([[.2, H - hl], [W - .2, H - hl]], '#ffd45e', .08); c.setLineDash([]); star(.7, H - hl, .36, '#ffd45e'); star(W - .7, H - hl, .36, '#ffd45e'); }
    if (L.skinT) target[L.skinT]();
    for (const { p } of g.items) if (p.k === 'beam') pivot(p);
    const lit = id => g.state !== 'ready' && g.drawn(id);
    const place = (b, f) => { const q = b.getPosition(); c.save(); c.translate(q.x, H - q.y); c.rotate(-b.getAngle()); f(); c.restore(); };
    const order = [...g.items].sort((a, b) => (a.p.k === 'cup') - (b.p.k === 'cup') || !!a.p.dyn - !!b.p.dyn);
    if (g.state === 'ready') for (const { p } of g.items) if (p.k === 'ball' && p.dyn && p.y > 9.5) ln([[p.x, 0], [p.x, H - p.y - p.r]], 'rgba(255,255,255,.75)', .05); // hung on a thread until play starts
    const front = p => p.k === 'cup' && p.skin !== 'diya';
    for (const { p, body } of order) if (!front(p)) place(body, () => skin[p.skin](p, L));
    for (const w of g.wheels) place(w.body, () => wheel(w.r));
    for (const { p, body } of order) if (front(p)) { // containers stay see-through so you can tell what is inside
      place(body, () => skin[p.skin](p, L));
    }
    for (const { p, body } of order) if (p.k === 'ball' && p.dyn && order.some(o => front(o.p))) place(body, () => skin[p.skin](p, L));
    for (const { p, body } of g.items) if (p.skin === 'diya') place(body, () => { if (lit(p.id)) ci(0, -1.1, 1, 'rgba(255,214,110,.4)'); c.beginPath(); c.moveTo(0, -1.35 - Math.sin(t * 7) * .05); c.quadraticCurveTo(.3, -.85, 0, -.7); c.quadraticCurveTo(-.3, -.85, 0, -1.35); F(lit(p.id) ? '#ffd45e' : 'rgba(60,20,30,.45)'); });
    for (const h of g.shapes) place(h.body, () => cane(h.pts.map(q => [q[0], -q[1]])));
    if (g.stroke) { c.globalAlpha = .85; cane(g.stroke.map(q => [q[0], H - q[1]])); c.globalAlpha = 1; }
    if (no && (no.t -= dt) > 0) { ln([[no.x - .25, no.y - .25], [no.x + .25, no.y + .25]], '#fff', .2); ln([[no.x + .25, no.y - .25], [no.x - .25, no.y + .25]], '#fff', .2); ln([[no.x - .25, no.y - .25], [no.x + .25, no.y + .25]], '#d92b3a', .11); ln([[no.x + .25, no.y - .25], [no.x - .25, no.y + .25]], '#d92b3a', .11); }
    if (L.hold > .5 && g.held > 0) { const w = 5, x = 8 - w / 2; rr(x - .08, .32, w + .16, .56, .28, 'rgba(8,38,40,.85)'); rr(x, .4, Math.max(.4, w * Math.min(1, g.held / L.hold)), .4, .2, '#ffd45e'); c.fillStyle = '#fff'; c.font = '800 .5px "Baloo 2",sans-serif'; c.textAlign = 'center'; c.fillText(`Hold… ${Math.max(0, L.hold - g.held).toFixed(1)}`, 8, 1.4); }
    if (bits.length) { for (const b of bits) { b.vy += 9 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.w * dt; c.save(); c.translate(b.x, b.y); c.rotate(b.a); c.fillStyle = b.f; c.fillRect(-.12, -.06, .24, .12); c.restore(); } if (bits.every(b => b.y > H + 1)) bits.length = 0; }
  }
  const confetti = () => Array.from({ length: 90 }, () => ({ x: 8, y: 7, vx: (Math.random() - .5) * 13, vy: -5 - Math.random() * 8, a: 0, w: (Math.random() - .5) * 14, f: ['#d92b3a', '#fff', '#ffd45e', '#3fb58f'][Math.random() * 4 | 0] }));
  /* ---------- coaching: what to use, where it goes, how to draw ---------- */
  const pill = (x, y, text, bg, fg) => {
    c.font = '800 .56px "Baloo 2",sans-serif'; c.textAlign = 'center'; const w = c.measureText(text).width + .6; x = Math.max(w / 2 + .15, Math.min(W - w / 2 - .15, x));
    rr(x - w / 2 - .05, y - .5, w + .1, .96, .48, 'rgba(8,38,40,.85)'); rr(x - w / 2, y - .45, w, .86, .43, bg); c.fillStyle = fg; c.fillText(text, x, y + .17);
  };
  function coach(cv, L, t) {
    c = cv.getContext('2d'); const s = cv.width / W; c.setTransform(s, 0, 0, s, 0, 0); if (still) t = 0;
    const m = L.show.map(([x, y, q, text]) => ({ x, y: H - y, q, text })), to = m[1];
    const p = 1 + Math.sin(t * 4) * .06;
    m.forEach((a, i) => { c.setLineDash([]); ci(a.x, a.y, a.q * p); S('rgba(8,38,40,.7)', .2); ci(a.x, a.y, a.q * p); S(i === 1 ? '#7dffb8' : '#ffd45e', .11); });
    for (const a of m) if (a !== to && to) { // arrow from each thing to where it goes
      const dx = to.x - a.x, dy = to.y - a.y, l = Math.hypot(dx, dy); if (l < a.q + to.q + .8) continue;
      const ux = dx / l, uy = dy / l, x0 = a.x + ux * (a.q + .2), y0 = a.y + uy * (a.q + .2), x1 = to.x - ux * (to.q + .25), y1 = to.y - uy * (to.q + .25), mx = (x0 + x1) / 2, my = Math.max(.6, (y0 + y1) / 2 - Math.min(1.6, l * .16));
      for (const [col, w] of [['rgba(8,38,40,.7)', .24], ['#fff', .13]]) { c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(mx, my, x1, y1); c.setLineDash([.34, .3]); c.lineDashOffset = -t * 1.2; c.lineCap = 'round'; S(col, w); }
      c.setLineDash([]); const h = Math.atan2(y1 - my, x1 - mx); c.save(); c.translate(x1, y1); c.rotate(h); pg([[.35, 0], [-.3, -.36], [-.3, .36]], '#fff'); S('rgba(8,38,40,.7)', .06); c.restore();
    }
    const used = []; m.forEach((a, i) => { let y = a.y - a.q - .72; if (y < .7) y = a.y + a.q + .75; while (used.some(u => Math.abs(u[1] - y) < 1 && Math.abs(u[0] - a.x) < 5.2)) y += y < H / 2 ? 1.05 : -1.05; used.push([a.x, y]); pill(a.x, y, a.text, i === 1 ? '#7dffb8' : '#ffd45e', '#0b2324'); });
  }
  const dots = (pts, a = 1) => { c.lineCap = c.lineJoin = 'round'; for (const [col, w] of [['rgba(8,38,40,.75)', .3], ['#7dffb8', .17]]) { c.globalAlpha = a; c.beginPath(); pts.forEach((q, i) => c[i ? 'lineTo' : 'moveTo'](q[0], H - q[1])); c.setLineDash([.02, .36]); S(col, w); } c.setLineDash([]); c.globalAlpha = 1; };
  function guide(cv, st) { c = cv.getContext('2d'); const s = cv.width / W; c.setTransform(s, 0, 0, s, 0, 0); st.forEach((p, i) => { dots(p); if (st.length > 1) { const [x, y] = p[0]; ci(x, H - y, .36, '#0b2324'); ci(x, H - y, .3, '#7dffb8'); c.fillStyle = '#0b2324'; c.font = '800 .46px sans-serif'; c.textAlign = 'center'; c.fillText(i + 1, x, H - y + .16); } }); }
  function finger(cv, st, t) { // a hand that draws the first level's answer, over and over
    c = cv.getContext('2d'); const s = cv.width / W; c.setTransform(s, 0, 0, s, 0, 0);
    const p = st[0], k = still ? 1 : Math.min(1, (t % 3) / 1.8), n = Math.max(1, Math.round(k * (p.length - 1))), [x, y] = p[n]; cane(p.slice(0, n + 1).map(q => [q[0], H - q[1]]));
    c.save(); c.translate(x, H - y); c.rotate(-.35); c.beginPath(); c.roundRect(-.2, 0, .42, 1.3, .21); c.roundRect(-.28, .8, 1.35, 1.1, .35); F('#ffe2c2'); S('#0b2324', .07); c.beginPath(); c.roundRect(-.17, .1, .36, 1.2, .18); c.roundRect(-.22, .86, 1.23, .98, .3); F('#ffe2c2'); c.restore();
  }
  const nope = ([x, y]) => { no = { x, y: H - y, t: .5 }; };
  return { pano, draw, confetti, nope, coach, guide, finger };
};

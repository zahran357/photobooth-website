// MESIN GAMBAR. Dipakai untuk contoh di halaman awal, pratinjau, dan hasil akhir.
(function () {
  const T = Math.PI * 2;
  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const rr = (c, x, y, w, h, r) => {
    r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  };
  const fill = (c, W, H, s) => { c.fillStyle = s; c.fillRect(0, 0, W, H); };

  // Area tulisan dibiarkan bersih supaya mudah dibaca
  const bebas = (x, y, W, z) => !(z && x > W * .1 && x < W * .9 && y > z - 95 && y < z + 150);

  // Ukuran layout, dengan kotak foto khusus kalau template punya sendiri
  JP.tata = t => t.slots ? { ...JP.layouts[t.layout], slots: t.slots, ...(t.h && { h: t.h }) } : JP.layouts[t.layout];

  // Bentuk kotak foto: roti tawar, renda bergelombang, atau kotak biasa
  function bentuk(c, t, x, y, w, h) {
    if (t.bentuk === 'renda') {
      c.beginPath(); c.rect(x, y, w, h);
      const n = Math.round(w / 76), m = Math.round(h / 76), a = w / n, b = h / m, lingkar = (p, q, r) => { c.moveTo(p + r, q); c.arc(p, q, r, 0, T); };
      for (let i = 0; i < n; i++) [y, y + h].forEach(q => lingkar(x + (i + .5) * a, q, a / 2));
      for (let i = 0; i < m; i++) [x, x + w].forEach(p => lingkar(p, y + (i + .5) * b, b / 2));
    } else if (t.bentuk === 'roti') {
      const s = w * .05, k = h * .4, r = k * .5; c.beginPath();
      c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.bezierCurveTo(x + w + 10, y, x + w + 10, y + k, x + w - s, y + k);
      c.lineTo(x + w - s, y + h - 50); c.quadraticCurveTo(x + w - s, y + h, x + w - s - 50, y + h); c.lineTo(x + s + 50, y + h); c.quadraticCurveTo(x + s, y + h, x + s, y + h - 50);
      c.lineTo(x + s, y + k); c.bezierCurveTo(x - 10, y + k, x - 10, y, x + r, y); c.closePath();
    } else if (t.bentuk === 'plakat') {
      const u = Math.min(w, h * 1.1), b = u * .04, r = u * .17, q = (x1, y1, x2, y2, x3, y3) => c.bezierCurveTo(x1, y1, x2, y2, x3, y3), R = x + w, B = y + h;
      c.beginPath(); c.moveTo(x + r, y + b); q(x + r * 1.3, y + b, x + r * 1.3, y, x + r * 1.8, y); c.lineTo(R - r * 1.8, y); q(R - r * 1.3, y, R - r * 1.3, y + b, R - r, y + b); c.quadraticCurveTo(R - b, y + b, R - b, y + r);
      q(R - b, y + r * 1.3, R, y + r * 1.3, R, y + r * 1.8); c.lineTo(R, B - r * 1.8); q(R, B - r * 1.3, R - b, B - r * 1.3, R - b, B - r); c.quadraticCurveTo(R - b, B - b, R - r, B - b);
      q(R - r * 1.3, B - b, R - r * 1.3, B, R - r * 1.8, B); c.lineTo(x + r * 1.8, B); q(x + r * 1.3, B, x + r * 1.3, B - b, x + r, B - b); c.quadraticCurveTo(x + b, B - b, x + b, B - r);
      q(x + b, B - r * 1.3, x, B - r * 1.3, x, B - r * 1.8); c.lineTo(x, y + r * 1.8); q(x, y + r * 1.3, x + b, y + r * 1.3, x + b, y + r); c.quadraticCurveTo(x + b, y + b, x + r, y + b); c.closePath();
    } else if (t.bentuk === 'gerbang') {
      const l = Math.min(w * .5, h * .55); c.beginPath(); c.moveTo(x, y + h); c.lineTo(x, y + l); c.quadraticCurveTo(x, y + l * .24, x + w / 2, y); c.quadraticCurveTo(x + w, y + l * .24, x + w, y + l); c.lineTo(x + w, y + h); c.closePath();
    } else rr(c, x, y, w, h, t.radius);
  }
  // Menyebar gambar kecil di latar, tanpa menutupi tulisan
  const sebar = (c, W, H, z, jarak, f) => { for (let y = jarak / 2, k = 0; y < H + jarak; y += jarak * .8, k++) for (let x = k % 2 ? 0 : jarak / 2, i = 0; x < W + jarak; x += jarak, i++) if (bebas(x, y, W, z)) { c.save(); c.translate(x, y); f(i, k); c.restore(); } };
  const lingkaran = (c, x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, T); c.fill(); };

  // Motif untuk latar berlapis (pola 'lapis'). a dan b warna, h tinggi lapisan
  const bintang = (c, x, y, R) => { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? R * .48 : R; c.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); } c.closePath(); c.fill(); };
  const motif = {
    polos: () => {},
    kotak: (c, W, h) => { c.lineWidth = 7; for (let x = 0; x <= W; x += 75) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); } for (let y = 0; y <= h; y += 75) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } },
    garis: (c, W, h) => { for (let y = 0; y < h; y += 80) c.fillRect(0, y, W, 40); },
    tegak: (c, W, h) => { for (let x = 0; x < W; x += 100) c.fillRect(x, 0, 50, h); },
    miring: (c, W, h) => { c.lineWidth = 45; for (let x = -h; x < W + 60; x += 120) { c.beginPath(); c.moveTo(x, h + 30); c.lineTo(x + h + 60, -30); c.stroke(); } },
    titik: (c, W, h) => { for (let y = 0, k = 0; y < h + 60; y += 62, k++) for (let x = k % 2 ? 0 : 45; x < W + 60; x += 90) lingkaran(c, x, y, 20); },
    bintang: (c, W, h) => { for (let y = 55, k = 0; y < h + 60; y += 105, k++) for (let x = k % 2 ? 20 : 95; x < W + 80; x += 150) bintang(c, x, y, 38); },
    catur: (c, W, h) => { for (let y = 0, k = 0; y < h; y += 60, k++) for (let x = k % 2 ? 60 : 0; x < W; x += 120) c.fillRect(x, y, 60, 60); },
    zigzag: (c, W, h) => { c.lineWidth = 26; for (let y = 25; y < h + 50; y += 85) { c.beginPath(); for (let x = -50, k = 0; x < W + 100; x += 50, k++) c.lineTo(x, y + (k % 2 ? 40 : 0)); c.stroke(); } },
    papan: (c, W, h) => { c.lineWidth = 7; for (let y = 0, k = 0; y < h; y += 92, k++) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); for (let x = k % 2 ? 180 : 420; x < W; x += 500) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 92); c.stroke(); } } },
    bata: (c, W, h) => { c.lineWidth = 7; for (let y = 0, k = 0; y < h; y += 58, k++) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); for (let x = k % 2 ? 0 : 65; x < W; x += 130) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 58); c.stroke(); } } },
    sinar: (c, W, h) => { for (let i = 0; i < 18; i++) { const a = i * T / 18; c.beginPath(); c.moveTo(W / 2, h / 2); c.lineTo(W / 2 + 3000 * Math.cos(a), h / 2 + 3000 * Math.sin(a)); c.lineTo(W / 2 + 3000 * Math.cos(a + T / 36), h / 2 + 3000 * Math.sin(a + T / 36)); c.fill(); } },
    komik: (c, W, h) => { for (let y = 0, k = 0; y < h + 30; y += 26, k++) for (let x = k % 2 ? 0 : 15; x < W + 30; x += 30) lingkaran(c, x, y, Math.max(1, 13 * (1 - y / h) + 1)); },
    kota: (c, W, h) => { const r = rng(9); for (let x = -20; x < W;) { const w = 80 + r() * 90, t = h * (.35 + r() * .6); c.fillRect(x, h - t, w, t); c.save(); c.globalCompositeOperation = 'source-over'; c.fillStyle = '#ffe27a'; for (let y = h - t + 26; y < h - 26; y += 52) for (let i = x + 18; i < x + w - 26; i += 36) if (r() > .4) c.fillRect(i, y, 16, 24); c.restore(); x += w + 6; } },
    ombak: (c, W, h) => { for (let y = 0; y < h; y += 90) { c.beginPath(); c.moveTo(0, y + 45); for (let x = 0; x < W; x += 100) { c.quadraticCurveTo(x + 25, y, x + 50, y + 22); c.quadraticCurveTo(x + 75, y + 45, x + 100, y + 45); } c.lineTo(W, y + 68); for (let x = W; x > -100; x -= 100) { c.quadraticCurveTo(x - 25, y + 68, x - 50, y + 45); c.quadraticCurveTo(x - 75, y + 23, x - 100, y + 68); } c.fill(); } },
    gelembung: (c, W, h) => { const r = rng(4); c.lineWidth = 7; for (let i = 0; i < W * h / 22000; i++) { c.beginPath(); c.arc(r() * W, r() * h, 10 + r() * 26, 0, T); c.stroke(); } },
    langit: (c, W, h) => { const r = rng(13); for (let i = 0; i < W * h / 9000; i++) { const x = r() * W, y = r() * h, q = r(); q > .8 ? bintang(c, x, y, 20) : lingkaran(c, x, y, 3 + q * 7); } },
  };

  const patterns = {
    kota: (c, W, H, p, z, t) => JP.gambarKota(c, t, 'latar', { w: W, h: H }, p),
    // Beberapa lapisan motif bertumpuk. t.lapis berisi [tinggi, motif, warna latar, warna motif]; angka 0 dan 2 ikut warna bingkai
    lapis: (c, W, H, p, z, t) => {
      const total = t.lapis.reduce((n, l) => n + l[0], 0); let y = 0; const w = k => typeof k === 'number' ? p[k] : k;
      t.lapis.forEach(([bagian, m, a, b], i) => {
        const h = bagian / total * H; c.save(); c.beginPath(); c.rect(0, y, W, h + 1); c.clip(); c.translate(0, y);
        fill(c, W, h + 1, w(a)); c.fillStyle = c.strokeStyle = w(b); motif[m](c, W, h); c.restore();
        if (i) { c.fillStyle = '#33262b'; c.fillRect(0, y - 6, W, 12); } y += h;
      });
    },
    tapak: (c, W, H, p, z) => { fill(c, W, H, p[0]); c.fillStyle = p[2]; sebar(c, W, H, z, 170, (i, k) => { c.rotate((i + k) % 2 ? .4 : -.4); c.beginPath(); c.ellipse(0, 14, 22, 18, 0, 0, T); c.fill(); [[-26, -8], [-10, -22], [10, -22], [26, -8]].forEach(([a, b]) => lingkaran(c, a, b, 9)); }); },
    catur: (c, W, H, p, z) => { fill(c, W, H, p[0]); c.fillStyle = p[2]; const s = W / 10; for (let y = 0, k = 0; y < H; y += s, k++) for (let x = k % 2 ? s : 0; x < W; x += s * 2) c.fillRect(x, y, s, s); if (z) { c.fillStyle = p[0]; c.fillRect(0, z - 110, W, H); } },
    awan: (c, W, H, p, z) => { fill(c, W, H, p[0]); c.fillStyle = p[2]; sebar(c, W, H, z, 250, () => { lingkaran(c, -34, 6, 26); lingkaran(c, 0, -10, 36); lingkaran(c, 36, 8, 24); c.fillRect(-34, 6, 70, 26); }); },
    hujan: (c, W, H, p, z) => { fill(c, W, H, p[0]); c.fillStyle = p[2]; sebar(c, W, H, z, 120, () => { c.beginPath(); c.moveTo(0, -26); c.quadraticCurveTo(26, 14, 0, 18); c.quadraticCurveTo(-26, 14, 0, -26); c.fill(); }); },
    ombak: (c, W, H, p, z) => {
      fill(c, W, H, p[0]); c.strokeStyle = p[2]; c.lineWidth = 6; const r = rng(5);
      for (let i = 0; i < 46; i++) { const x = r() * W, y = r() * H, q = 10 + r() * 24; if (bebas(x, y, W, z)) { c.beginPath(); c.arc(x, y, q, 0, T); c.stroke(); } }
      [[.55, 70], [1, 34]].forEach(([a, t]) => { c.globalAlpha = a; c.fillStyle = p[2]; c.beginPath(); c.moveTo(0, H); c.lineTo(0, H - t); for (let x = 0; x < W; x += 100) c.quadraticCurveTo(x + 50, H - t - 52, x + 100, H - t); c.lineTo(W + 100, H); c.fill(); }); c.globalAlpha = 1;
    },
    angkasa: (c, W, H, p, z) => { fill(c, W, H, p[0]); const r = rng(11); c.fillStyle = p[2]; for (let i = 0; i < 130; i++) { const x = r() * W, y = r() * H, q = 3 + r() * 7; if (!bebas(x, y, W, z)) continue; if (i % 5) lingkaran(c, x, y, q); else { const s = q * 3; c.beginPath(); c.moveTo(x, y - s); c.quadraticCurveTo(x, y, x + s, y); c.quadraticCurveTo(x, y, x, y + s); c.quadraticCurveTo(x, y, x - s, y); c.quadraticCurveTo(x, y, x, y - s); c.fill(); } } },
    // Badan hewan di belakang foto, warnanya ikut JP.hewan
    peluk: (c, W, H, p, z, t) => {
      patterns.titik(c, W, H, p, z); const [x, y, w, h] = t.area || t.slots[0];
      c.fillStyle = JP.hewan[t.hewan].c; c.strokeStyle = '#4b332e'; c.lineWidth = 17; rr(c, x - 64, y - 150, w + 128, h + 214, 250); c.fill(); c.stroke();
    },
    konsol: (c, W, H, p) => {
      fill(c, W, H, p[0]); const G = '#33293f', kotak = (x, y, w, h, r, k) => { c.fillStyle = k; rr(c, x, y, w, h, r); c.fill(); c.strokeStyle = G; c.lineWidth = 12; c.stroke(); };
      c.strokeStyle = G; c.lineWidth = 12; rr(c, 30, 30, W - 60, H - 60, 90); c.stroke();
      kotak(80, 130, W - 160, 990, 60, '#574a68');
      c.fillStyle = p[2]; lingkaran(c, 112, 610, 12);
      c.fillStyle = G; rr(c, 170, 1454, 250, 90, 22); c.fill(); rr(c, 250, 1374, 90, 250, 22); c.fill();
      [[900, 1420], [725, 1545]].forEach(([x, y], i) => { c.fillStyle = i ? '#ffc53d' : p[2]; lingkaran(c, x, y, 72); c.strokeStyle = G; c.lineWidth = 12; c.stroke(); c.fillStyle = G; c.textAlign = 'center'; c.textBaseline = 'middle'; JP.setFont(c, 'gembul', 68); c.fillText(i ? 'B' : 'A', x, y + 4); });
      [[370, 1735], [560, 1735]].forEach(([x, y]) => { c.fillStyle = G; rr(c, x, y, 150, 38, 19); c.fill(); });
      for (let i = 0; i < 4; i++) { c.save(); c.translate(820 + i * 42, 1755); c.rotate(.4); rr(c, -9, -60, 18, 120, 9); c.fill(); c.restore(); }
    },
    polos: (c, W, H, p) => fill(c, W, H, p[0]),
    salju: (c, W, H, p, z) => {
      fill(c, W, H, p[0]); const r = rng(7);
      c.fillStyle = '#fff';
      for (let i = 0; i < 110; i++) { const x = r() * W, y = r() * H, q = 4 + r() * 9; c.globalAlpha = .35 + r() * .6; if (!bebas(x, y, W, z)) continue; c.beginPath(); c.arc(x, y, q, 0, T); c.fill(); }
      c.globalAlpha = 1; c.beginPath(); c.moveTo(0, H); c.lineTo(0, H - 95);
      c.bezierCurveTo(W * .3, H - 165, W * .6, H - 30, W, H - 110); c.lineTo(W, H); c.fill();
    },
    permen: (c, W, H, p) => {
      fill(c, W, H, p[0]); c.strokeStyle = p[2]; c.lineWidth = 44;
      for (let x = -H; x < W + 60; x += 112) { c.beginPath(); c.moveTo(x, H + 30); c.lineTo(x + H + 30, 0); c.stroke(); }
      c.fillStyle = p[0]; rr(c, 90, H - 285, W - 180, 215, 60); c.fill();
    },
    pita: (c, W, H, p, z) => {
      fill(c, W, H, p[0]); c.fillStyle = p[2]; c.globalAlpha = .3;
      for (let y = 0, k = 0; y < H + 90; y += 90, k++) for (let x = k % 2 ? 0 : 60; x < W + 90; x += 120) { if (!bebas(x, y, W, z)) continue; c.beginPath(); c.arc(x, y, 11, 0, T); c.fill(); }
      c.globalAlpha = 1; c.fillRect(W / 2 - 34, 0, 68, 1660); c.fillRect(0, 826, W, 68);
    },
    lampu: (c, W, H, p) => {
      fill(c, W, H, p[0]); const col = ['#e8506b', '#f9d77e', '#8cc9e8', '#ffffff'];
      [[60, 100], [1830, 60]].forEach(([y, sag], k) => {
        const n = 3, s = W / n; c.strokeStyle = p[2]; c.lineWidth = 6;
        for (let i = 0; i < n; i++) {
          c.beginPath(); c.moveTo(i * s, y); c.quadraticCurveTo((i + .5) * s, y + sag, (i + 1) * s, y); c.stroke();
          for (let j = 0; j < 4; j++) {
            const t = (j + .5) / 4, bx = (i + t) * s, by = y + 2 * t * (1 - t) * sag; c.fillStyle = col[(i * 4 + j + k) % 4];
            c.globalAlpha = .22; c.beginPath(); c.arc(bx, by + 26, 38, 0, T); c.fill(); c.globalAlpha = 1;
            c.beginPath(); c.ellipse(bx, by + 28, 15, 22, 0, 0, T); c.fill(); c.fillStyle = p[2]; c.fillRect(bx - 8, by, 16, 12);
          }
        }
      });
    },
    gradasi: (c, W, H, p) => {
      const g = c.createLinearGradient(0, 0, W, H);
      [p[0], '#ffffff', p[2], p[0], '#ffffff', p[2]].forEach((k, i) => g.addColorStop(i / 5, k)); fill(c, W, H, g);
    },
    kotak: (c, W, H, p) => {
      fill(c, W, H, p[0]); c.strokeStyle = '#fff'; c.lineWidth = 4; c.globalAlpha = .75;
      for (let x = 0; x <= W; x += 60) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
      for (let y = 0; y <= H; y += 60) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } c.globalAlpha = 1;
    },
    film: (c, W, H, p) => { fill(c, W, H, p[0]); c.fillStyle = p[2]; for (let y = 24; y < H - 20; y += 69) [16, W - 54].forEach(x => { rr(c, x, y, 38, 42, 9); c.fill(); }); },
    pelangi: (c, W, H, p) => {
      fill(c, W, H, p[0]); ['#8f2f1c', '#d9622b', '#eda63a', '#f6d27c'].forEach((k, i) => { c.strokeStyle = i === 1 ? p[2] : k; c.lineWidth = 62; [[0, H], [W, 0]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 640 - i * 62, 0, T); c.stroke(); }); });
      c.fillStyle = p[0]; c.fillRect(0, H - 280, W, 280);
    },
    taplak: (c, W, H, p) => {
      fill(c, W, H, p[0]); c.fillStyle = p[2]; c.globalAlpha = .5; const s = 75;
      for (let x = 0; x < W; x += s * 2) c.fillRect(x, 0, s, H); for (let y = 0; y < H; y += s * 2) c.fillRect(0, y, W, s); c.globalAlpha = 1;
      c.fillStyle = p[0]; rr(c, 75, H - 300, W - 150, 210, 105); c.fill();
    },
    titik: (c, W, H, p, z) => { fill(c, W, H, p[0]); c.fillStyle = p[2]; c.globalAlpha = .7; for (let y = 0, k = 0; y < H + 60; y += 78, k++) for (let x = k % 2 ? 0 : 45; x < W + 60; x += 90) { if (!bebas(x, y, W, z)) continue; c.beginPath(); c.arc(x, y, 13, 0, T); c.fill(); } c.globalAlpha = 1; },
    konfeti: (c, W, H, p, z) => {
      fill(c, W, H, p[0]); const r = rng(21), k = [p[2], p[1], '#7ccfe0', '#ffd84d', '#ff9ec1'];
      for (let i = 0; i < W * H / 11000; i++) { const x = r() * W, y = r() * H, q = r() * T; if (!bebas(x, y, W, z)) continue; c.save(); c.translate(x, y); c.rotate(q); c.fillStyle = k[i % 5]; c.globalAlpha = .85; if (i % 3) c.fillRect(-13, -6, 26, 12); else { c.beginPath(); c.arc(0, 0, 9, 0, T); c.fill(); } c.restore(); }
    },
    garisemas: (c, W, H, p) => { fill(c, W, H, p[0]); c.strokeStyle = p[2]; c.lineWidth = 6; c.strokeRect(34, 34, W - 68, H - 68); c.lineWidth = 2; c.strokeRect(50, 50, W - 100, H - 100); },
  };

  // Filter: 3 baris x [r, g, b, tambahan]. Dihitung manual supaya sama hasilnya di Safari.
  JP.filters = {
    asli: { nama: 'Asli' },
    cerah: { nama: 'Cerah', m: [[1.12, .02, 0, 12], [0, 1.12, .02, 12], [0, .02, 1.12, 14]] },
    hangat: { nama: 'Hangat', m: [[1.12, .06, 0, 8], [.02, 1.03, 0, 2], [0, .02, .84, 2]] },
    dingin: { nama: 'Dingin', m: [[.9, .02, .02, 0], [0, 1.01, .03, 4], [0, .05, 1.12, 10]] },
    merona: { nama: 'Merona', m: [[1.06, .05, .02, 16], [.02, .94, .03, 8], [.03, .05, .96, 18]] },
    retro: { nama: 'Retro', m: [[.82, .24, .06, 14], [.1, .82, .06, 12], [.08, .18, .58, 26]], g: 16 },
    pudar: { nama: 'Pudar', m: [[.72, .1, .04, 42], [.06, .74, .05, 42], [.05, .1, .7, 46]] },
    hitamputih: { nama: 'Hitam putih', m: [[.35, .68, .13, -14], [.35, .68, .13, -14], [.35, .68, .13, -14]], g: 10 },
    // geser: warna merah dan biru sedikit bergeser seperti kamera lama
    digicam: { nama: 'Digicam', m: [[1.2, .02, 0, -14], [0, 1.2, .02, -10], [.02, .04, 1.2, 2]], g: 20, geser: .0025 },
    vhs: { nama: 'VHS', m: [[.92, .16, .04, 6], [.04, .92, .08, 2], [.1, .06, .9, 22]], g: 30, geser: .008 },
    y2k: { nama: 'Y2K', m: [[1.06, .02, .1, 14], [.02, .94, .06, 2], [.08, .02, 1.12, 24]], geser: .0015 },
  };
  JP.applyFilter = (src, id) => {
    const f = JP.filters[id]; if (!f || !f.m) return src;
    const c = document.createElement('canvas'); c.width = src.width; c.height = src.height;
    const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(src, 0, 0);
    const d = x.getImageData(0, 0, c.width, c.height), a = d.data, [R, G, B] = f.m, rand = rng(3), gr = f.g || 0, s = f.geser ? Math.max(1, Math.round(c.width * f.geser)) * 4 : 0, asal = s ? a.slice() : a, n4 = a.length;
    for (let i = 0; i < a.length; i += 4) {
      const r = s ? asal[Math.max(0, i - s)] : a[i], g = a[i + 1], b = s ? asal[Math.min(n4 - 4, i + s) + 2] : a[i + 2], n = gr ? (rand() - .5) * gr : 0;
      a[i] = R[0] * r + R[1] * g + R[2] * b + R[3] + n; a[i + 1] = G[0] * r + G[1] * g + G[2] * b + G[3] + n; a[i + 2] = B[0] * r + B[1] * g + B[2] * b + B[3] + n;
    }
    x.putImageData(d, 0, 0); return c;
  };
  // Efek kamera (ph.ef, lihat js/efek.js) dikerjakan dulu, lalu filter warnanya
  const filtered = (ph, id) => { const n = ph.ef ? id + '|' + JP.efek.kunci(ph.ef) : id; if (ph.fid !== n) { ph.fc = JP.applyFilter(ph.ef ? JP.efek.terapkan(ph.src, ph.ef) : ph.src, id); ph.fid = n; } return ph.fc; };

  JP.setFont = (c, font, size) => {
    const m = JP.fonts[font].css.match(/^(.*?)(".*")$/);
    c.font = `${m[1]}${size}px ${m[2]}, sans-serif`;
  };
  JP.newState = t => ({ photos: [], filter: t.filter || 'asli', filterFoto: [], logo: null, warna: t.warna[0], teks: t.teks, tanggal: true, items: [] });

  // Filter untuk foto ke-i. filterFoto berisi pilihan per foto, yang kosong ikut filter semua foto
  JP.filterUntuk = (st, i) => (st.filterFoto && st.filterFoto[i]) || st.filter;

  // Suntingan foto: px dan py posisi (0 sampai 1), z zoom (1 = pas memenuhi kotak), q putaran 90 derajat, m kemiringan, fx dibalik, ef efek kamera
  JP.ZOOM = 5;
  JP.sunting = f => ({ px: f.px, py: f.py, z: f.z || 1, q: f.q || 0, m: f.m || 0, fx: !!f.fx, ef: f.ef || null });
  // Bagian foto yang terlihat dan yang masih bisa digeser di dalam kotaknya, dihitung searah sumbu fotonya
  JP.crop = (ph, w, h) => {
    const W = ph.src.width, H = ph.src.height, sudut = ((ph.q || 0) * 90 + (ph.m || 0)) * Math.PI / 180, c = Math.abs(Math.cos(sudut)), s = Math.abs(Math.sin(sudut));
    const bw = w * c + h * s, bh = w * s + h * c, k0 = Math.min(W / bw, H / bh), zMin = Math.min(1, k0 * Math.min(w / (W * c + H * s), h / (W * s + H * c)));
    const z = Math.max(zMin, ph.z || 1), k = k0 / z, sw = bw * k, sh = bh * k;
    return { sx: (W - sw) * ph.px, sy: (H - sh) * ph.py, sw, sh, k, z, zMin, sudut, geserX: W - sw, geserY: H - sh };
  };
  const jepit = v => Math.min(1, Math.max(0, v)), searah = (q, x, y) => [x * Math.cos(q.sudut) + y * Math.sin(q.sudut), y * Math.cos(q.sudut) - x * Math.sin(q.sudut)];
  // Menggeser foto sejauh dx dan dy (satuan bingkai) dari posisi awal
  JP.geserFoto = (ph, w, h, dx, dy) => {
    const q = JP.crop(ph, w, h), [a, b] = searah(q, dx, dy);
    if (Math.abs(q.geserX) > 1) ph.px = jepit(ph.px - a * q.k / q.geserX); if (Math.abs(q.geserY) > 1) ph.py = jepit(ph.py - b * q.k / q.geserY);
  };
  // Mengubah zoom sambil menjaga titik (x, y) dari tengah kotak tetap di tempatnya
  JP.zoomFoto = (ph, w, h, z, x = 0, y = 0) => {
    const q = JP.crop(ph, w, h), t = searah(q, x, y); ph.z = Math.min(JP.ZOOM, Math.max(q.zMin, z)); const n = JP.crop(ph, w, h);
    [['px', 'geserX'], ['py', 'geserY']].forEach(([p, g], i) => { const u = (t[i] - q[g] * (.5 - ph[p]) / q.k) * q.k; ph[p] = Math.abs(n[g]) > 1 ? jepit(.5 - (t[i] - u / n.k) * n.k / n[g]) : .5; });
  };
  // Mengubah titik di kotak (dihitung dari tengah kotak) menjadi titik di foto (0 sampai 1), dan sebaliknya
  JP.keFoto = (ph, w, h, dx, dy) => { const q = JP.crop(ph, w, h), t = searah(q, dx, dy), x = t[0] - q.geserX * (.5 - ph.px) / q.k, y = t[1] - q.geserY * (.5 - ph.py) / q.k; return [.5 + (ph.fx ? -x : x) * q.k / ph.src.width, .5 + y * q.k / ph.src.height]; };
  JP.keKotak = (ph, w, h, u, v) => { const q = JP.crop(ph, w, h), x = (u - .5) * ph.src.width / q.k * (ph.fx ? -1 : 1) + q.geserX * (.5 - ph.px) / q.k, y = (v - .5) * ph.src.height / q.k + q.geserY * (.5 - ph.py) / q.k, c = Math.cos(q.sudut), s = Math.sin(q.sudut); return [x * c - y * s, x * s + y * c]; };
  // Latar buram dari fotonya sendiri, mengisi sisa kotak saat foto dikecilkan
  function buram(ph, im) {
    if (ph.buramDari === im) return ph.buram; let a = im;
    for (const u of [20, 80, 240]) { const k = u / Math.max(im.width, im.height), b = document.createElement('canvas'); b.width = Math.max(1, Math.round(im.width * k)); b.height = Math.max(1, Math.round(im.height * k)); const x = b.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(a, 0, 0, b.width, b.height); if (u === 240) { x.fillStyle = 'rgba(20,14,30,.22)'; x.fillRect(0, 0, b.width, b.height); } a = b; }
    ph.buramDari = im; return ph.buram = a;
  }
  function gambarFoto(c, ph, im, x, y, w, h) {
    const q = JP.crop(ph, w, h);
    if (!q.sudut && !ph.fx && q.geserX >= 0 && q.geserY >= 0) return c.drawImage(im, q.sx, q.sy, q.sw, q.sh, x, y, w, h);
    if (q.z < 1) { const b = buram(ph, im), k = Math.max(w / b.width, h / b.height); c.drawImage(b, x + (w - b.width * k) / 2, y + (h - b.height * k) / 2, b.width * k, b.height * k); }
    c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(q.sudut); c.translate(q.geserX * (.5 - ph.px) / q.k, q.geserY * (.5 - ph.py) / q.k); if (ph.fx) c.scale(-1, 1);
    const W = im.width / q.k, H = im.height / q.k; c.drawImage(im, -W / 2, -H / 2, W, H); c.restore();
  }

  function slot(c, t, p, s, ph, filter) {
    let [x, y, w, h] = s; const b = t.bingkai;
    if (b === 'putih') { c.fillStyle = '#fff'; rr(c, x - 20, y - 20, w + 40, h + 40, t.radius + 20); c.fill(); }
    if (b === 'garis') { c.strokeStyle = p[1]; c.lineWidth = 7; rr(c, x - 12, y - 12, w + 24, h + 24, t.radius ? t.radius + 12 : 0); c.stroke(); }
    if (b === 'jendela') {
      c.fillStyle = p[1]; c.fillRect(x - 10, y - 66, w + 20, h + 76); c.fillStyle = p[2]; c.fillRect(x - 4, y - 60, w + 8, 54);
      ['#ffd84d', '#a5e6f5', '#ff9ec1'].forEach((k, i) => { c.fillStyle = p[1]; c.fillRect(x + w - 44 - i * 46, y - 50, 36, 36); c.fillStyle = k; c.fillRect(x + w - 40 - i * 46, y - 46, 28, 28); });
    }
    (t.tepi || []).forEach(([k, l]) => { c.strokeStyle = k; c.lineWidth = l; c.lineJoin = 'round'; bentuk(c, t, x, y, w, h); c.stroke(); });
    c.save(); bentuk(c, t, x, y, w, h); c.clip();
    const l = t.bentuk === 'renda' ? 42 : 0; x -= l; y -= l; w += l * 2; h += l * 2;
    c.fillStyle = '#d5d2d6'; c.fillRect(x, y, w, h);
    if (ph) gambarFoto(c, ph, filtered(ph, filter), x, y, w, h);
    c.restore();
  }
  function sticker(c, im, x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot * Math.PI / 180); c.drawImage(im, -s / 2, -s / 2, s, s); c.restore(); }

  // Tulisan seru di hiasan, ditulis '#DUAR!' di js/templates.js
  function seru(c, teks, x, y, s, rot) {
    c.save(); c.translate(x, y); c.rotate(rot * Math.PI / 180); JP.setFont(c, 'gembul', s); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
    c.strokeStyle = '#33262b'; c.lineWidth = s * .3; c.strokeText(teks, 0, 0); c.fillStyle = '#fff'; c.fillText(teks, 0, 0); c.restore();
  }

  const hias = JP.hias = (c, id, x, y, s, r) => id[0] === '#' ? seru(c, id.slice(1), x, y, s, r) : sticker(c, JP.stickerImg(id), x, y, s, r);

  // Tulisan bingkai mengecil sendiri kalau kepanjangan
  function caption(c, t, L, st) {
    const p = st.warna, y = t.teksY || L.teksY, max = L.w * (t.lebar || .8);
    c.fillStyle = p[1]; c.textAlign = 'center'; c.textBaseline = 'middle';
    let z = t.ukuran;
    if (st.teks) { JP.setFont(c, t.font, z); const w = c.measureText(st.teks).width;
      if (w > max) { z *= max / w; JP.setFont(c, t.font, z); }
      if (t.gaya) JP.gambarJudul(c, t.gaya, st.teks, L.w / 2, y, z, p); else if (t.logo) { c.save(); c.lineJoin = 'round'; c.translate(L.w / 2, y); c.rotate(-.045); [['#33262b', .4], [t.logo, .24]].forEach(([k, l]) => { c.strokeStyle = k; c.lineWidth = z * l; c.strokeText(st.teks, 0, 0); }); c.fillText(st.teks, 0, 0); c.restore(); } else c.fillText(st.teks, L.w / 2, y);
    }
    if (st.tanggal) {
      const d = L.w * .036; JP.setFont(c, t.font === 'mesin' || t.font === 'piksel' ? t.font : 'bersih', d);
      const dy = t.tanggalY || (st.teks ? y + z * (t.logo ? .85 : .62) + d * .75 : y);
      if (t.tinta) c.fillStyle = t.tinta; else if (t.logo || t.kota) { c.lineJoin = 'round'; c.strokeStyle = '#33262b'; c.lineWidth = d * .5; c.strokeText(JP.tanggal(), L.w / 2, dy); c.fillStyle = '#fff'; }
      c.fillText(JP.tanggal(), L.w / 2, dy);
    }
  }
  JP.tanggal = () => new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

  // Logo kampus yang dipasang pengunjung (st.logo) menggantikan lambang buatan Jepretin
  const gambarLogo = (c, id, x, y, s, r) => { if (!id || !JP.stickerImg(id)) return false; sticker(c, JP.stickerCut(id), x, y, s, r); return true; };

  JP.drawBase = (c, t, st, k) => {
    const L = JP.tata(t); c.setTransform(k, 0, 0, k, 0, 0); c.imageSmoothingQuality = 'high';
    patterns[t.pola](c, L.w, L.h, st.warna, (st.teks || st.tanggal) && (t.teksY || L.teksY), t);
    const deco = bawah => (bawah || !st.tanpaHiasan) && t.hiasan.forEach(([id, x, y, s, r, b]) => { if (!!b !== bawah || id.startsWith('lambang-') && gambarLogo(c, st.logo, x, y, s, r)) return; hias(c, id, x, id.startsWith('intip-') ? y - s * .29 : y, s, r); });
    deco(true); if (t.alas) { c.fillStyle = t.alas; c.fillRect(...t.area); }
    L.slots.forEach((s, i) => slot(c, t, st.warna, s, st.photos[i], JP.filterUntuk(st, i))); if (t.kota) JP.gambarKota(c, t, 'depan', L, st.warna); deco(false); if (t.logoKampus) gambarLogo(c, st.logo, ...t.logoKampus); caption(c, t, L, st);
  };
  JP.textSize = it => { const c = JP._m || (JP._m = document.createElement('canvas').getContext('2d')); JP.setFont(c, it.font, it.s); return { w: c.measureText(it.teks).width + it.s * .3, h: it.s * 1.3 }; };
  JP.drawItems = (c, items, k) => {
    c.setTransform(k, 0, 0, k, 0, 0);
    items.forEach(it => {
      if (it.jenis === 'stiker') return sticker(c, JP.stickerCut(it.id), it.x, it.y, it.s, it.rot);
      c.save(); c.translate(it.x, it.y); c.rotate(it.rot * Math.PI / 180); JP.setFont(c, it.font, it.s);
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = it.s * .16;
      c.strokeStyle = it.warna === '#ffffff' ? '#1b1b1f' : '#ffffff'; c.strokeText(it.teks, 0, 0); c.fillStyle = it.warna; c.fillText(it.teks, 0, 0); c.restore();
    });
  };
  JP.render = (t, st, k) => {
    const L = JP.tata(t), cv = document.createElement('canvas'); cv.width = Math.round(L.w * k); cv.height = Math.round(L.h * k);
    const c = cv.getContext('2d'); JP.drawBase(c, t, st, k); JP.drawItems(c, st.items, k); return cv;
  };

  // Foto contoh di halaman awal: model dari Pexels (lisensi Pexels), fotografer limoo, https://www.pexels.com/@limoo-3859717/
  // Untuk mengganti, timpa file img/contoh-1.jpg sampai contoh-5.jpg dengan foto kotak 640 x 640.
  // px dan py: titik yang dijaga tetap terlihat saat foto dipotong (0 sampai 1).
  const CONTOH = [{ px: .5, py: .25 }, { px: .5, py: .3, f: 'hitamputih' }, { px: .4, py: .1 }, { px: .45, py: .2 }, { px: .55, py: .25 }];
  let contoh = [];
  JP.loadContoh = () => Promise.all(CONTOH.map((_, i) => new Promise((ok, no) => { const im = new Image(); im.onload = () => { contoh[i] = im; ok(); }; im.onerror = () => no(new Error('Foto contoh gagal dimuat')); im.src = `img/contoh-${i + 1}.jpg`; })));
  JP.samples = () => CONTOH.map(({ px, py, f = 'asli' }, i) => {
    const v = document.createElement('canvas'); v.width = v.height = 640; v.getContext('2d').drawImage(contoh[i], 0, 0, 640, 640);
    return { src: JP.applyFilter(v, f), px, py };
  });
})();

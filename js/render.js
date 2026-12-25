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

  const patterns = {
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
  };
  JP.applyFilter = (src, id) => {
    const f = JP.filters[id]; if (!f || !f.m) return src;
    const c = document.createElement('canvas'); c.width = src.width; c.height = src.height;
    const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(src, 0, 0);
    const d = x.getImageData(0, 0, c.width, c.height), a = d.data, [R, G, B] = f.m, rand = rng(3), gr = f.g || 0;
    for (let i = 0; i < a.length; i += 4) {
      const r = a[i], g = a[i + 1], b = a[i + 2], n = gr ? (rand() - .5) * gr : 0;
      a[i] = R[0] * r + R[1] * g + R[2] * b + R[3] + n; a[i + 1] = G[0] * r + G[1] * g + G[2] * b + G[3] + n; a[i + 2] = B[0] * r + B[1] * g + B[2] * b + B[3] + n;
    }
    x.putImageData(d, 0, 0); return c;
  };
  const filtered = (ph, id) => { if (ph.fid !== id) { ph.fc = JP.applyFilter(ph.src, id); ph.fid = id; } return ph.fc; };

  JP.setFont = (c, font, size) => {
    const m = JP.fonts[font].css.match(/^(.*?)(".*")$/);
    c.font = `${m[1]}${size}px ${m[2]}, sans-serif`;
  };
  JP.newState = t => ({ photos: [], filter: 'asli', warna: t.warna[0], teks: t.teks, tanggal: true, items: [] });

  // Bagian foto yang masih bisa digeser di dalam kotaknya
  JP.crop = (ph, w, h) => {
    const W = ph.src.width, H = ph.src.height, k = Math.min(W / w, H / h), sw = w * k, sh = h * k;
    return { sx: (W - sw) * ph.px, sy: (H - sh) * ph.py, sw, sh, k, geserX: W - sw, geserY: H - sh };
  };

  function slot(c, t, p, s, ph, filter) {
    const [x, y, w, h] = s, b = t.bingkai;
    if (b === 'putih') { c.fillStyle = '#fff'; rr(c, x - 20, y - 20, w + 40, h + 40, t.radius + 20); c.fill(); }
    if (b === 'garis') { c.strokeStyle = p[1]; c.lineWidth = 7; rr(c, x - 12, y - 12, w + 24, h + 24, t.radius ? t.radius + 12 : 0); c.stroke(); }
    if (b === 'jendela') {
      c.fillStyle = p[1]; c.fillRect(x - 10, y - 66, w + 20, h + 76); c.fillStyle = p[2]; c.fillRect(x - 4, y - 60, w + 8, 54);
      ['#ffd84d', '#a5e6f5', '#ff9ec1'].forEach((k, i) => { c.fillStyle = p[1]; c.fillRect(x + w - 44 - i * 46, y - 50, 36, 36); c.fillStyle = k; c.fillRect(x + w - 40 - i * 46, y - 46, 28, 28); });
    }
    c.save(); rr(c, x, y, w, h, t.radius); c.clip();
    c.fillStyle = '#d5d2d6'; c.fillRect(x, y, w, h);
    if (ph) { const q = JP.crop(ph, w, h); c.drawImage(filtered(ph, filter), q.sx, q.sy, q.sw, q.sh, x, y, w, h); }
    c.restore();
  }
  function sticker(c, im, x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot * Math.PI / 180); c.drawImage(im, -s / 2, -s / 2, s, s); c.restore(); }

  // Tulisan bingkai mengecil sendiri kalau kepanjangan
  function caption(c, t, L, st) {
    const p = st.warna, y = t.teksY || L.teksY, max = L.w * (t.lebar || .8);
    c.fillStyle = p[1]; c.textAlign = 'center'; c.textBaseline = 'middle';
    if (st.teks) {
      let z = t.ukuran; JP.setFont(c, t.font, z); const w = c.measureText(st.teks).width;
      if (w > max) { z *= max / w; JP.setFont(c, t.font, z); } c.fillText(st.teks, L.w / 2, y);
    }
    if (st.tanggal) {
      const z = L.w * .036; JP.setFont(c, t.font === 'mesin' || t.font === 'piksel' ? t.font : 'bersih', z);
      c.fillText(JP.tanggal(), L.w / 2, st.teks ? y + t.ukuran * .62 + z * .75 : y);
    }
  }
  JP.tanggal = () => new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

  JP.drawBase = (c, t, st, k) => {
    const L = JP.layouts[t.layout]; c.setTransform(k, 0, 0, k, 0, 0); c.imageSmoothingQuality = 'high';
    patterns[t.pola](c, L.w, L.h, st.warna, (st.teks || st.tanggal) && (t.teksY || L.teksY));
    const deco = bawah => t.hiasan.forEach(([id, x, y, s, r, b]) => { if (!!b === bawah) sticker(c, JP.stickerImg(id), x, y, s, r); });
    deco(true); L.slots.forEach((s, i) => slot(c, t, st.warna, s, st.photos[i], st.filter)); deco(false); caption(c, t, L, st);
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
    const L = JP.layouts[t.layout], cv = document.createElement('canvas'); cv.width = Math.round(L.w * k); cv.height = Math.round(L.h * k);
    const c = cv.getContext('2d'); JP.drawBase(c, t, st, k); JP.drawItems(c, st.items, k); return cv;
  };

  // Foto contoh untuk kartu template: gambar orang sederhana, bukan foto asli
  JP.samples = () => [
    ['#a8d3d8', '#e9b48f', '#3a2a2e', '#f4b23e', 0], ['#f3bcae', '#c98a62', '#221c22', '#2c7a60', 1],
    ['#c9c2ea', '#f0c4a2', '#6b3b26', '#d94a5e', 2], ['#f2d694', '#b0744d', '#1d1a20', '#3d62a8', 3],
  ].map(([bg, skin, hair, shirt, v]) => {
    const s = document.createElement('canvas'); s.width = s.height = 400; const c = s.getContext('2d');
    c.fillStyle = bg; c.fillRect(0, 0, 400, 400); const el = (x, y, a, b, k) => { c.fillStyle = k; c.beginPath(); c.ellipse(x, y, a, b, 0, 0, T); c.fill(); };
    if (v === 1) { el(200, 180, 112, 122, hair); c.fillRect(88, 180, 224, 130); } if (v === 2) { el(110, 110, 42, 42, hair); el(290, 110, 42, 42, hair); }
    el(200, 420, 150, 120, shirt); c.fillStyle = skin; c.fillRect(170, 250, 60, 70); el(200, 320, 30, 18, skin);
    el(200, 192, 84, 96, skin); c.fillStyle = hair; c.beginPath(); c.ellipse(200, 162, 92, 84, 0, Math.PI, T); c.quadraticCurveTo(230, 130, 200, 138); c.quadraticCurveTo(140, 130, 108, 162); c.fill();
    el(168, 196, 7, 9, '#2b2027'); el(232, 196, 7, 9, '#2b2027'); el(148, 222, 14, 8, '#ef8f86'); el(252, 222, 14, 8, '#ef8f86');
    c.strokeStyle = '#2b2027'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.arc(200, 218, 26, .3, Math.PI - .3); c.stroke();
    if (v === 0 || v === 3) { c.strokeStyle = skin; c.lineWidth = 34; c.beginPath(); c.moveTo(330, 390); c.lineTo(338, 300); c.stroke(); c.lineWidth = 17; c.beginPath(); c.moveTo(332, 290); c.lineTo(316, 232); c.moveTo(344, 290); c.lineTo(362, 234); c.stroke(); }
    return { src: s, px: .5, py: .4 };
  });
})();

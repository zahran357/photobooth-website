// PEMANDANGAN KOTA untuk template keliling dunia.
// Tiap kota punya latar (di belakang foto) dan depan (bingkai dan benda di depan foto).
// p = [warna langit, warna tulisan, warna cahaya bawah], jadi pilihan warna bingkai mengubah suasana kotanya.
(function () {
  const T = Math.PI * 2; let c;
  const rng = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const angka = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const campur = (a, b, t) => { const x = angka(a), y = angka(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  const kaca = (h, a) => `rgba(${angka(h)},${a})`;
  const simpan = new Map(), jalur = d => typeof d !== 'string' ? d : simpan.get(d) || (simpan.set(d, new Path2D(d)), simpan.get(d));
  // Alat gambar singkat
  const isi = (d, k) => { c.fillStyle = k; c.fill(jalur(d)); };
  const garis = (d, k, l) => { c.strokeStyle = k; c.lineWidth = l; c.lineJoin = c.lineCap = 'round'; c.stroke(jalur(d)); };
  const kotak = (x, y, w, h, k, r = 0) => { c.fillStyle = k; if (!r) return c.fillRect(x, y, w, h); bulat(x, y, w, h, r); c.fill(); };
  const bulat = (x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
  const tepi = (x, y, w, h, r, k, l) => { bulat(x, y, w, h, r); c.strokeStyle = k; c.lineWidth = l; c.stroke(); };
  const titik = (x, y, r, k) => { c.fillStyle = k; c.beginPath(); c.arc(x, y, r, 0, T); c.fill(); };
  const turun = (y0, y1, ...k) => { const g = c.createLinearGradient(0, y0, 0, y1); k.forEach((w, i) => g.addColorStop(i / (k.length - 1), w)); return g; };
  const datar = (x0, x1, ...k) => { const g = c.createLinearGradient(x0, 0, x1, 0); k.forEach((w, i) => g.addColorStop(i / (k.length - 1), w)); return g; };
  const sinar = (x, y, r, k, a = .8) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, kaca(k, a)); g.addColorStop(.4, kaca(k, a * .35)); g.addColorStop(1, kaca(k, 0)); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
  const grup = (x, y, s, f, r = 0) => { c.save(); c.translate(x, y); c.rotate(r); Array.isArray(s) ? c.scale(...s) : c.scale(s, s); f(); c.restore(); };
  // Cahaya neon. Ukuran bayangan canvas tidak ikut skala, jadi dihitung sendiri
  const pendar = (k, l, f) => { c.save(); const m = c.getTransform(); c.shadowColor = k; c.shadowBlur = l * Math.hypot(m.a, m.b); f(); c.restore(); };
  const neon = (d, k, l = 9) => { pendar(k, 34, () => { garis(d, k, l); garis(d, k, l); }); garis(d, campur(k, '#ffffff', .75), l * .42); };
  const neonKotak = (x, y, w, h, r, k, l = 9) => { pendar(k, 36, () => { tepi(x, y, w, h, r, k, l); tepi(x, y, w, h, r, k, l); }); tepi(x, y, w, h, r, campur(k, '#ffffff', .78), l * .4); };
  const bohlam = (x, y, w, h, jarak, k = '#fff4c2') => { const pasang = []; const n = Math.round(w / jarak), m = Math.round(h / jarak); for (let i = 0; i <= n; i++) pasang.push([x + i * w / n, y], [x + i * w / n, y + h]); for (let i = 1; i < m; i++) pasang.push([x, y + i * h / m], [x + w, y + i * h / m]); pendar('#ffb52e', 16, () => pasang.forEach(([a, b]) => titik(a, b, 8, k))); };
  const jendela = (x, y, w, h, kx, ky, r, nyala, warna) => { const a = w / kx, b = h / ky; for (let i = 0; i < kx; i++) for (let j = 0; j < ky; j++) if (r() < nyala) { c.globalAlpha = .45 + r() * .55; c.fillStyle = warna[Math.floor(r() * warna.length)]; c.fillRect(x + (i + .22) * a, y + (j + .2) * b, a * .56, b * .56); } c.globalAlpha = 1; };
  const bintang = (W, h, n, s) => { const r = rng(s); for (let i = 0; i < n; i++) { c.globalAlpha = .3 + r() * .7; titik(r() * W, r() * h, 1.5 + r() * 3.5, '#fff'); } c.globalAlpha = 1; };
  const awan = (x, y, s, k, a = 1) => { c.globalAlpha = a; grup(x, y, s, () => { kotak(-130, -16, 260, 32, k, 16); titik(-54, -22, 40, k); titik(10, -40, 56, k); titik(70, -18, 36, k); }); c.globalAlpha = 1; };
  const gedungBaris = (W, dasar, s, min, max, k, nyala, warna) => { const r = rng(s); for (let x = -20; x < W;) { const w = 62 + r() * 80, h = min + r() * (max - min); kotak(x, dasar - h, w, h, k); if (r() > .5) kotak(x + w * .3, dasar - h - 26, w * .4, 27, k); if (r() > .65) kotak(x + w / 2 - 2, dasar - h - 80, 5, 80, k); if (nyala) jendela(x + 6, dasar - h + 12, w - 12, h - 12, Math.round(w / 20), Math.round(h / 30), r, nyala, warna); x += w + 3; } };
  const kabel = (x0, y0, x1, y1, turunnya, k = '#0d0a16', l = 5) => garis(`M${x0} ${y0}Q${(x0 + x1) / 2} ${Math.max(y0, y1) + turunnya} ${x1} ${y1}`, k, l);
  // Aksara digambar dari garis, jadi tidak bergantung huruf di HP
  const AKSARA = {
    ra: 'M22 20H78M14 42H84Q82 78 36 96', panjang: 'M50 10V92', me: 'M76 10Q62 62 16 92M28 36L78 78', n: 'M16 22L38 38M14 88Q66 78 86 26', ka: 'M12 32H80Q80 78 62 92M44 8Q44 66 14 92',
    to: 'M10 20H90M50 4V96M24 34H76V64H24ZM24 49H76M46 64Q34 82 10 90M54 64Q66 82 90 90', kyo: 'M50 4V18M10 20H90M28 34H72V56H28ZM50 56V92Q50 97 38 92M30 66Q26 80 12 88M68 66Q76 80 88 86',
    ni: 'M24 8H76V92H24ZM24 50H76', hon: 'M10 28H90M50 6V94M48 30Q38 58 8 74M52 30Q62 58 92 74M34 74H66',
    seo: 'M34 14Q30 56 8 84M36 44Q44 66 58 78M82 8V94M62 44H82', ul: 'M50 8a13 13 0 1 0 .1 0M12 44H88M50 44V58M24 62H76V75H24V90H78',
  };
  const tulis = (daftar, x, y, s, f, mendatar) => daftar.forEach((h, i) => grup(x + (mendatar ? i * s * 1.12 : 0), y + (mendatar ? 0 : i * s * 1.12), s / 100, () => f(AKSARA[h])));
  const papanNeon = (daftar, x, y, s, k, latar = '#1b1026') => { const h = daftar.length * s * 1.12 + s * .3; kotak(x, y, s * 1.5, h, latar, 14); neonKotak(x + 8, y + 8, s * 1.5 - 16, h - 16, 10, k, 7); tulis(daftar, x + s * .25, y + s * .22, s, d => neon(d, k, 9)); };
  const teksLatar = (t, x, y, s, font, k, r = 0) => grup(x, y, 1, () => { JP.setFont(c, font, s); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = k; c.fillText(t, 0, 0); }, r);
  const bunga = (x, y, r, k = '#ffb3cd', t = '#e0608f') => { for (let i = 0; i < 5; i++) { const a = i * T / 5 + x; titik(x + Math.cos(a) * r * .62, y + Math.sin(a) * r * .62, r * .52, k); } titik(x, y, r * .28, t); };
  const dahan = (d, s, n, arah) => { garis(d, '#4a2a2c', 17); garis(d, '#6b3d3a', 8); const r = rng(s); arah.forEach(([x, y, lebar]) => { for (let i = 0; i < n; i++) { const a = r() * T, q = Math.sqrt(r()) * lebar; bunga(x + Math.cos(a) * q, y + Math.sin(a) * q * .7, 15 + r() * 17, ['#ffc4d8', '#ff9fc0', '#ffdce8'][i % 3]); } }); };
  // Kelopak beterbangan, tapi tidak menutupi foto
  const kelopak = (W, H, n, s, t, k = '#ffc4d8') => { const r = rng(s); for (let i = 0, x, y; i < n; i++) if (x = r() * W, y = r() * H, t.slots.every(([a, b, w, h]) => x < a - 14 || x > a + w + 14 || y < b - 14 || y > b + h + 14)) grup(x, y, .6 + r() * .8, () => isi('M0-14Q14-4 0 16-14-4 0-14z', k), r() * T); };
  const ombakJepang = (W, y, R, k, t) => { for (let j = 0, b = y; b < y + R * 6; j++, b += R * .5) for (let x = j % 2 ? 0 : -R; x < W + R; x += R * 2) [1, .74, .48, .22].forEach((q, i) => titik(x, b + R, R * q, i % 2 ? k : t)); };

  // Tinggi tengah sela di antara baris foto
  const selaBaris = t => { const y = [...new Set(t.slots.map(s => s[1]))]; return y.slice(1).map((v, i) => (v + y[i] + t.slots[0][3]) / 2); };

  JP.kota = {
    newyork: {
      latar(W, H, p) {
        const gelap = campur(p[0], '#05040f', .55);
        kotak(0, 0, W, H, turun(0, 1500, p[0], campur(p[0], p[2], .55), p[2])); bintang(W, 420, 70, 3); sinar(700, 150, 230, '#fff1c9', .7); titik(700, 150, 52, '#fff6dd');
        gedungBaris(W, 900, 5, 380, 640, campur(p[0], p[2], .35), .35, ['#ffe2a0']);
        // Empire State dan Chrysler, digambar dari bentuk umumnya
        const e = campur(p[0], '#120a24', .45); isi('M292 30h8v60h12v36h16v44h22v54h24v700H218V224h24v-54h22v-44h16V90h12z', e); jendela(232, 240, 128, 600, 8, 24, rng(8), .6, ['#ffd98a', '#fff1c9']); kotak(264, 126, 64, 9, p[2]); kotak(280, 90, 32, 6, '#fff1c9'); pendar(p[2], 30, () => titik(296, 30, 7, '#fff'));
        isi('M520 96l5 0 8 92q42 36 44 116v620H466V304q4-80 46-116z', campur(e, p[0], .3)); [0, 1, 2].forEach(i => garis(`M${484 + i * 10} ${290 - i * 26}Q522 ${190 - i * 14} ${560 - i * 10} ${290 - i * 26}`, '#ffe9b0', 5)); jendela(476, 320, 92, 560, 6, 22, rng(4), .55, ['#ffd98a']);
        // Gedung dekat di kiri dan kanan
        const r = rng(12); [[-10, 250, 128], [772, 330, 140]].forEach(([x, y, w]) => { kotak(x, y, w, H, datar(x, x + w, gelap, campur(gelap, p[2], .16))); jendela(x + 10, y + 30, w - 20, H - 520, 4, Math.round((H - 520) / 41), r, .62, ['#ffd98a', '#ffb45c', '#a9e4ff', '#fff1c9']); kotak(x - 8, y - 14, w + 16, 20, campur(gelap, '#ffffff', .12)); });
        sinar(450, H * .62, 900, p[2], .55); sinar(450, H - 320, 620, '#ffb45c', .6);
        // Jalan basah memantulkan lampu
        kotak(0, H - 310, W, 320, turun(H - 310, H, '#241a35', '#0f0b1a')); [['#ff4f8b', 90], ['#38d6ff', 280], ['#ffc62e', 470], ['#ff4f8b', 650], ['#38d6ff', 820]].forEach(([k, x]) => { c.globalAlpha = .34; kotak(x - 40, H - 310, 80, 320, turun(H - 310, H, k, kaca(k, 0))); c.globalAlpha = 1; });
        for (let i = 0; i < 7; i++) isi(`M${70 + i * 118} ${H - 70}h70l${(i - 3) * 9} 60h-86z`, 'rgba(255,255,255,.75)');
      },
      depan(W, H, p, t) {
        const N = ['#ff3f86', '#2fd3ff', '#ffb52e'];
        t.slots.forEach(([x, y, w, h], i) => { tepi(x - 4, y - 4, w + 8, h + 8, 12, '#0e0a18', 52); tepi(x - 4, y - 4, w + 8, h + 8, 12, '#2a2140', 40); bohlam(x - 14, y - 14, w + 28, h + 28, 46); neonKotak(x - 38, y - 38, w + 76, h + 76, 26, N[i % 3], 9); neonKotak(x + 4, y + 4, w - 8, h - 8, 10, N[i % 3], 4); });
        // Papan di sela foto, bergantian
        selaBaris(t).forEach((y, i) => { if (i % 2) {
          grup(700, y - 4, 1, () => { kotak(-122, -31, 244, 62, '#0b6b45', 9); tepi(-115, -24, 230, 48, 6, '#fff', 4); teksLatar('5th AVE', 0, 3, 42, 'bersih', '#fff'); }, .05);
          grup(190, y, 1, () => { kotak(-128, -42, 256, 84, '#170d22', 16); neonKotak(-120, -34, 240, 68, 12, '#2fd3ff', 6); pendar('#ff3f86', 26, () => teksLatar('OPEN 24H', 0, 3, 42, 'gembul', '#ffd3e4')); }, -.04);
        } else {
          grup(214, y + 1, 1, () => { kotak(-150, -31, 300, 62, '#0b6b45', 9); tepi(-143, -24, 286, 48, 6, '#fff', 4); teksLatar('BROADWAY', 0, 3, 42, 'bersih', '#fff'); }, -.05);
          grup(716, y - 3, 1, () => neon('M-120 0H40M0-40L46 0 0 40', '#ffb52e', 12), .5);
        } });
      },
    },
    tokyo: {
      latar(W, H, p) {
        kotak(0, 0, W, H, turun(0, H, p[0], campur(p[0], p[2], .5), campur(p[2], '#0a0716', .45))); bintang(W, 380, 50, 6);
        gedungBaris(W, 640, 15, 180, 360, campur(p[0], p[2], .28), .5, ['#ffd98a', '#ff9fd0', '#9fe8ff']);
        // Menara
        sinar(450, 250, 330, '#ff6a3d', .55); const M = '#ff5a36'; garis('M450 24V120M438 120L420 260 380 400 316 640M462 120l18 140 40 140 64 240', M, 13); garis('M438 120h24M431 178h38M420 260h60M402 330h96M380 400h140M356 480h188M334 566h232', M, 9); garis('M432 178l48 82M468 178l-48 82M418 262l82 68M482 262l-82 68M400 332l120 68M500 332l-120 68M380 402l164 78M520 402l-164 78', M, 5); kotak(414, 248, 72, 26, '#fff', 5); kotak(368, 392, 164, 34, '#fff', 6); jendela(372, 396, 156, 26, 12, 1, rng(2), .9, ['#ffb52e']);
        // Gang sempit penuh jendela
        const r = rng(31), g = campur(p[0], '#07040f', .62); [[-10, 420, 150], [762, 360, 150]].forEach(([x, y, w]) => { kotak(x, y, w, H, g); for (let b = y + 40; b < H - 420; b += 118) { const k = ['#ffcf7a', '#ff8fc4', '#7fe3ff', '#3b2c55'][Math.floor(r() * 4)]; kotak(x + 24, b, 100, 74, k, 5); kotak(x + 72, b, 5, 74, g); kotak(x + 14, b + 78, 120, 9, campur(g, '#ffffff', .2)); if (r() > .5) kotak(x + 34, b + 92, 52, 22, campur(g, '#ffffff', .32), 4); } });
        sinar(450, H * .62, 900, p[2], .5);
        [[0, 600, 900, 560], [0, 1050, 900, 1110], [0, 1570, 900, 1530]].filter(a => a[1] < H - 460).forEach(a => { kabel(...a, 90); kabel(a[0], a[1] + 20, a[2], a[3] - 14, 60, '#0d0a16', 3); });
        // Kedai di bawah
        kotak(0, H - 320, W, 330, turun(H - 320, H, '#2a1a2e', '#120a18')); kotak(20, H - 308, 860, 220, '#4a2a22'); sinar(450, H - 200, 460, '#ffb45c', .9); for (let x = 20; x < 880; x += 60) kotak(x, H - 308, 6, 220, '#2c1714');
      },
      depan(W, H, p, t) {
        const N = ['#ff4f9f', '#36dcff', '#b277ff', '#ffb52e'];
        t.slots.forEach(([x, y, w, h], i) => { tepi(x - 5, y - 5, w + 10, h + 10, 30, '#100818', 48); tepi(x - 5, y - 5, w + 10, h + 10, 30, '#2c1c40', 34); neonKotak(x - 12, y - 12, w + 24, h + 24, 34, N[i % 4], 11); neonKotak(x - 34, y - 34, w + 68, h + 68, 48, N[(i + 1) % 4], 5); });
        [[['ra', 'panjang', 'me', 'n'], 10, H > 1400 ? 690 : 520, 74, '#ff4f9f'], [['ka', 'me', 'ra'], 782, H > 1700 ? 1180 : 620, 72, '#36dcff'], [['to', 'kyo'], 10, 1690, 78, '#ffb52e']].filter(a => a[2] + a[0].length * a[3] < H - 330).forEach(a => papanNeon(...a));
        // Tirai kedai
        kotak(0, H - 336, W, 26, '#6b3a26'); for (let i = 0; i < 6; i++) { const x = 12 + i * 147; isi(`M${x} ${H - 314}h141v128q-70 18-141 0z`, i % 2 ? '#c4262e' : '#a81a26'); }
      },
    },
    fuji: {
      latar(W, H, p) {
        kotak(0, 0, W, H, turun(0, 1300, p[0], campur(p[0], '#ffffff', .35), '#fff1dc')); for (let i = 0; i < 5; i++) { c.globalAlpha = .16; kotak(0, 90 + i * 150, W, 5, '#fff'); } c.globalAlpha = 1;
        sinar(800, 250, 460, p[2], .45); titik(800, 250, 190, p[2]);
        awan(170, 250, 1.1, '#ffffff', .85); awan(960, 520, .9, '#ffffff', .8);
        // Gunung
        c.save(); c.translate(-110, -390); c.scale(1.18, 1.14);
        const g = campur(p[0], '#28345f', .72); isi('M-260 1260Q220 1010 430 560q20-24 60-14 40 22 90 0 40-10 60 16 210 440 700 700z', turun(540, 1260, g, campur(g, '#ffffff', .45)));
        isi('M430 560q20-24 60-14 40 22 90 0 40-10 60 16 60 126 130 230-36 40-66-14-26 70-62 6-30 96-74 4-30 60-66-4-44 70-78-6-30 40-60 8 70-100 126-226z', '#fff'); isi('M580 548q40-12 60 14 60 126 130 230-36 40-66-14-26 70-62 6-10-140-62-236z', 'rgba(90,110,170,.22)');
        c.restore();
        [[1240, .5], [1300, .75], [1370, 1]].forEach(([y, a], i) => { const r = rng(40 + i), k = campur(campur(p[0], '#ffffff', .4), '#1f4a4a', a); for (let x = -20; x < W; x += 34) { const h = 60 + r() * 80; isi(`M${x} ${y}l26 ${-h} 26 ${h}z`, k); } kotak(0, y - 3, W, 90, k); });
        ombakJepang(W, 1400, 78, '#ffffff', campur(p[0], '#1d4f9c', .78));
      },
      depan(W, H, p, t) {
        const [x, y, w, h] = t.area || t.slots[0], M = '#d8341f', B = '#a11f14', D = '#2b1a1d';
        tepi(x, y, w, h, 6, '#fff8ea', 22);
        // Gerbang torii mengapit foto
        [[x - 62, 1], [x + w - 6, -1]].forEach(([a]) => { kotak(a, y - 90, 68, h + 250, datar(a, a + 68, '#ef5a3c', M, B)); kotak(a - 8, y + h + 110, 84, 74, D, 6); });
        kotak(x - 110, y - 62, w + 220, 46, turun(y - 62, y - 16, '#ef5a3c', M));
        isi(`M${x - 176} ${y - 206}Q${W / 2} ${y - 150} ${x + w + 176} ${y - 206}l-26 78Q${W / 2} ${y - 92} ${x - 150} ${y - 128}z`, M); isi(`M${x - 196} ${y - 236}Q${W / 2} ${y - 176} ${x + w + 196} ${y - 236}l-16 42Q${W / 2} ${y - 140} ${x - 180} ${y - 194}z`, D);
        kotak(W / 2 - 46, y - 128, 92, 116, D, 6); kotak(W / 2 - 36, y - 118, 72, 96, '#ffd98a', 4); tulis(['ni', 'hon'], W / 2 - 21, y - 114, 40, d => garis(d, D, 11));
        dahan('M-30 60Q160 90 300 190M120 96q40 70 30 150', 5, 30, [[60, 80, 90], [190, 130, 90], [300, 200, 70], [150, 250, 60]]); dahan('M1110 1180Q990 1230 900 1330M1010 1222q-60-10-110 20', 9, 26, [[1040, 1200, 90], [950, 1290, 80], [900, 1236, 56]]);
        kelopak(W, H, 60, 77, t);
      },
    },
    jakarta: {
      latar(W, H, p) {
        kotak(0, 0, W, 1500, turun(0, 1200, p[0], campur(p[0], p[2], .6), p[2], '#ffe3a8')); sinar(540, 700, 700, '#fff0b8', .8); titik(300, 330, 110, '#fff3c9');
        awan(860, 150, 1, '#ffffff', .35); awan(120, 160, .8, '#ffffff', .3);
        gedungBaris(W, 1200, 23, 420, 760, campur(p[0], p[2], .62), .25, ['#fff0c2']);
        const g = campur(p[0], '#2a1440', .45); gedungBaris(W, 1300, 71, 240, 660, g, .55, ['#ffd98a', '#fff1c9', '#ffb45c']);
        // Menara berpuncak miring khas Sudirman
        isi('M96 520l96-120v900H96z', campur(g, '#ffffff', .1)); jendela(102, 540, 84, 700, 5, 24, rng(3), .6, ['#ffd98a']); isi('M934 500q50-80 100 0v800H934z', campur(g, '#ffffff', .07)); jendela(940, 520, 88, 700, 5, 24, rng(9), .6, ['#fff1c9']);
        // Monas
        const m = '#fffaf0', b = '#d9c7b4'; pendar('#ffb52e', 60, () => isi('M540 26q48 40 24 96h-48q-24-52 24-96z', '#ffc21f')); isi('M540 40q30 34 14 78h-22q-8-42 8-78z', '#ffe98a'); kotak(500, 118, 80, 16, m); isi('M512 134h56l-14 26h-28z', b); isi('M526 160h28l16 700h-60z', datar(510, 570, m, m, b));
        // Jalan
        kotak(0, 1560, W, 370, turun(1560, H, '#4a3a55', '#241a30')); kotak(0, 1548, W, 18, '#e8d9c8'); for (let x = -40; x < W; x += 220) kotak(x, 1822, 130, 15, '#ffd24a', 5);
        [[-20, 150], [930, 180]].forEach(([x, w], i) => { const r = rng(50 + i); for (let j = 0; j < 9; j++) titik(x + r() * w, 1430 + r() * 90, 60 + r() * 26, ['#2f7a55', '#3f9a68', '#25654a'][j % 3]); kotak(x + w / 2 - 9, 1480, 18, 80, '#5a3a2a'); });
      },
      depan(W, H, p, t) {
        const n = t.layar || 1, a = t.slots.slice(0, n), kosong = t.slots.length === n, kaca = kosong ? [[96, 1034, 420, 400], [564, 1034, 420, 400]] : t.slots.slice(n), x = 150, y = 270, w = 780, h = 560;
        // Layar raksasa di atas
        tepi(x - 6, y - 6, w + 12, h + 12, 20, '#1d1428', 48); tepi(x - 6, y - 6, w + 12, h + 12, 20, '#ff9a3c', 14); bohlam(x - 22, y - 22, w + 44, h + 44, 62); [x + 150, x + w - 150].forEach(q => kotak(q - 11, y + h + 28, 22, 70, '#1d1428'));
        a.slice(1).forEach(q => kotak(q[0] - 21, y, 22, h, '#1d1428'));
        // Kalau semua foto di layar atas, busnya diisi penumpang
        if (kosong) kaca.forEach(([q, v, u, z], i) => { kotak(q, v, u, z, turun(v, v + z, '#bfe9f7', '#6fb3d9')); c.save(); c.beginPath(); c.rect(q, v, u, z); c.clip(); (i ? ['corgi', 'kucingparis'] : ['maneki', 'ondeldewi']).forEach((s, j) => c.drawImage(JP.stickerImg(s), q + 14 + j * 196, v + 170, 200, 200)); kotak(q, v + z - 66, u, 66, '#2b2140'); c.restore(); });
        // Bus kota, dua foto jadi jendelanya
        const X = 46, Y = 960, R = 988, B = 1716, biru = '#1f6fd1'; c.beginPath(); const lubang = (q, v, u, z, r) => { c.moveTo(q + r, v); c.arcTo(q, v, q, v + z, r); c.arcTo(q, v + z, q + u, v + z, r); c.arcTo(q + u, v + z, q + u, v, r); c.arcTo(q + u, v, q, v, r); c.closePath(); };
        c.moveTo(X + 60, Y); c.arcTo(X + R, Y, X + R, B, 60); c.arcTo(X + R, B, X, B, 40); c.arcTo(X, B, X, Y, 40); c.arcTo(X, Y, X + R, Y, 60); c.closePath(); kaca.forEach(q => lubang(...q, 30)); c.fillStyle = turun(Y, B, '#ffffff', '#f3f0ff', '#ffffff'); c.fill('nonzero'); c.strokeStyle = '#1d1428'; c.lineWidth = 11; c.stroke();
        kaca.forEach(([q, v, u, z]) => { tepi(q + 3, v + 3, u - 6, z - 6, 28, '#1d1428', 18); grup(q, v, 1, () => { c.globalAlpha = .2; isi(`M${u * .62} 14h${u * .16}L${u * .3} ${z - 14}h${-u * .16}z`, '#fff'); c.globalAlpha = 1; }); });
        isi(`M${X + 6} 1476H${X + R - 6}V1676q0 34-34 34H${X + 40}q-34 0-34-34z`, turun(1476, 1710, '#2f8bea', biru)); kotak(X + 6, 1462, R - 12, 16, '#ff8a2b'); kotak(X + 6, 1478, R - 12, 7, '#fff');
        kotak(W / 2 - 165, 976, 330, 40, '#1d1428', 9); teksLatar('BLOK M - KOTA', W / 2, 996, 28, 'piksel', '#ffb52e');
        [250, 830].forEach(q => { isi(`M${q - 104} 1716a104 104 0 0 1 208 0z`, '#1d1428'); titik(q, 1722, 78, '#1d1428'); titik(q, 1722, 42, '#c9ccd6'); titik(q, 1722, 16, '#5a5f70'); });
        kotak(X + R - 34, 1560, 40, 58, '#fff3b0', 10); sinar(X + R, 1590, 130, '#fff3b0', .7); kotak(X - 6, 1570, 26, 56, '#ff4f4f', 8);
      },
    },
    bali: {
      latar(W, H, p) {
        kotak(0, 0, W, 1300, turun(0, 1240, p[0], campur(p[0], p[2], .5), p[2], '#ffe6a3')); sinar(540, 1060, 760, '#fff0b8', .95); titik(540, 1010, 190, '#fff6d8');
        [[200, 260, 1.2, .35], [860, 400, 1, .35], [300, 640, .8, .4]].forEach(([x, y, s, a]) => awan(x, y, s, campur(p[2], '#ffffff', .5), a));
        const u = campur(p[0], '#28204a', .5); isi('M0 1180Q160 1000 300 1090 380 1000 470 1130L1080 1190V1240H0z', campur(u, p[2], .5));
        kotak(0, 1180, W, 420, turun(1180, 1600, campur(p[2], '#ff9d6b', .4), campur(p[0], '#1a5f8a', .55))); const r = rng(8); for (let i = 0; i < 60; i++) { const y = 1190 + r() * 260, l = 40 + (y - 1180) * .5; c.globalAlpha = .55; kotak(540 - l + r() * l * 2 - 30, y, 40 + r() * 60, 5, '#fff3c4', 2); } c.globalAlpha = 1;
        // Pura di tengah laut
        [[150, 1180, 5], [250, 1185, 3]].forEach(([x, y, n]) => { for (let i = 0; i < n; i++) { const l = 74 - i * 11; isi(`M${x - l} ${y - 34 - i * 38}Q${x} ${y - 62 - i * 38} ${x + l} ${y - 34 - i * 38}l-18-26h${-2 * l + 36}z`, u); kotak(x - l * .4, y - 40 - i * 38, l * .8, 34, u); } });
        isi('M0 1500Q300 1430 560 1490T1080 1470V1920H0z', turun(1450, H, '#ffdf9c', '#eeb76a')); isi('M0 1500Q300 1430 560 1490T1080 1470v22Q800 1470 560 1512T0 1524z', '#fff');
      },
      depan(W, H, p, t) {
        const [x, y, w, h] = t.area || t.slots[0], batu = '#a5563c', gelap = '#6e3328', emas = '#ffd27a';
        tepi(x, y, w, h, 8, '#fff6e0', 24); tepi(x, y, w, h, 8, emas, 7);
        // Candi bentar terbelah mengapit foto
        [[0, 1], [W, -1]].forEach(([q, s]) => grup(q, 0, [s, 1], () => {
          const tingkat = [[196, 1130, 420], [172, 940, 200], [146, 780, 172], [118, 640, 150], [92, 520, 130], [66, 420, 110], [40, 330, 100]];
          tingkat.forEach(([l, a, b], i) => { kotak(-10, a, l + 10, b, datar(0, l, gelap, batu)); kotak(-10, a - 14, l + 34, 26, '#d8895f', 5); kotak(-10, a + 12, l + 20, 9, gelap); isi(`M${l + 4} ${a - 12}q34-10 30-52-26 6-46 50z`, '#d8895f'); if (i < 5) { titik(l * .5, a + b * .42 + 14, 20 - i * 2, emas); titik(l * .5, a + b * .42 + 14, 10 - i, gelap); } });
          kotak(-10, 1500, 236, 80, gelap, 8); kotak(-10, 1486, 250, 24, '#d8895f', 6);
        }));
        // Penjor melengkung dan daun palem
        garis('M46 1500Q20 700 150 210 210 60 330 96', '#e8c05a', 15); garis('M46 1500Q20 700 150 210 210 60 330 96', '#fff0b0', 5); for (let i = 0; i < 9; i++) isi(`M${150 + i * 20} ${212 - i * 17 + i * i * .4}q30 40 4 96-26-46-4-96z`, i % 2 ? '#fff0b0' : '#e8c05a'); garis('M330 96v90', '#e8c05a', 6); titik(330, 206, 26, '#ff6f61'); isi('M312 216h36l10 60h-56z', '#fff0b0');
        grup(1100, 60, 1, () => { for (let i = 0; i < 8; i++) grup(0, 0, 1, () => { isi('M0 0Q-190-90-400 60-200-10 0 26z', i % 2 ? '#1f6a4c' : '#2f8f62'); garis('M-6 10Q-190-54-380 50', '#8fd08a', 4); }, -1.35 + i * .3); });
      },
    },
    paris: {
      latar(W, H, p) {
        kotak(0, 0, W, 900, turun(0, 620, p[0], campur(p[0], p[2], .6), p[2])); sinar(1000, 330, 420, '#fff2cf', .8); awan(260, 150, 1.1, '#ffffff', .55); awan(1220, 120, .9, '#ffffff', .5);
        const e = campur(p[0], '#5a3340', .6); garis('M1040 20V90', e, 8); isi('M1026 84h28l12 150 34 120 90 220h-96q-10-84-54-86-44 2-54 86h-96l90-220 34-120z', e); [234, 354, 452].forEach((y, i) => kotak(1040 - 44 - i * 34, y, 88 + i * 68, 14, campur(e, '#ffffff', .25))); garis('M1020 250l44 100M1060 250l-44 100M984 368l110 80M1096 368l-110 80', campur(e, '#ffffff', .3), 6);
        // Atap seng dan jendela loteng
        const atap = campur(p[0], '#46506b', .72); [[-20, 300, 400], [390, 350, 440], [1180, 330, 300]].forEach(([x, y, w]) => { isi(`M${x} 560L${x + 26} ${y}H${x + w - 26}L${x + w} 560z`, turun(y, 560, campur(atap, '#ffffff', .2), atap)); [0, 1, 2].forEach(i => { const q = x + w * (i + 1) / 4; isi(`M${q - 30} ${y + 170}V${y + 86}q30-36 60 0v84z`, '#fff4de'); kotak(q - 20, y + 90, 40, 76, '#ffd98a'); kotak(q - 2, y + 86, 4, 80, atap); }); [0, 1].forEach(i => { kotak(x + 60 + i * (w - 180), y - 54, 60, 58, '#c9775a'); [0, 1, 2].forEach(j => kotak(x + 64 + i * (w - 180) + j * 18, y - 74, 13, 24, '#a85a42')); }); });
        // Muka toko
        const toko = campur(p[2], '#0f4a40', .86); kotak(0, 540, W, H, turun(540, H, campur(toko, '#ffffff', .12), toko)); kotak(0, 530, W, 22, '#f7ead0'); [40, 1300].forEach(x => { kotak(x, 700, 60, 900, campur(toko, '#ffffff', .1)); tepi(x + 9, 720, 42, 830, 4, '#e0b45c', 5); }); kotak(0, 1610, W, 90, turun(1610, H, '#d9c7ae', '#a8937c')); for (let x = -30; x < W; x += 120) garis(`M${x} 1612l-24 88`, 'rgba(80,60,50,.4)', 4);
      },
      depan(W, H, p, t) {
        const [x, y, w, h] = t.area || t.slots[0]; tepi(x - 4, y - 4, w + 8, h + 8, 8, '#e0b45c', 34); tepi(x - 4, y - 4, w + 8, h + 8, 8, '#fff6e2', 12);
        // Tenda kafe bergaris
        const n = 12, a = 60, l = (W - 120) / n; c.fillStyle = 'rgba(30,10,20,.28)'; c.fillRect(x, y, w, 60);
        for (let i = 0; i < n; i++) { const X0 = a + i * l, atas = 120 + i * (W - 240) / n, al = (W - 240) / n, k = i % 2 ? '#fff8ec' : p[2]; isi(`M${atas} 744H${atas + al}L${X0 + l} 826H${X0}z`, k); isi(`M${X0} 824h${l}v26a${l / 2} ${l / 2} 0 0 1 ${-l} 0z`, i % 2 ? '#e8dcc6' : campur(p[2], '#3a0a18', .22)); }
        // Kotak bunga
        kotak(130, 1500, 1140, 92, '#7a4a34', 10); kotak(130, 1500, 1140, 18, '#9a6245', 8); const r = rng(6); for (let i = 0; i < 70; i++) titik(140 + r() * 1120, 1470 + r() * 46, 20 + r() * 14, ['#2f7a55', '#3f9a68'][i % 2]); for (let i = 0; i < 52; i++) bunga(140 + r() * 1120, 1452 + r() * 62, 20 + r() * 10, ['#ff6f91', '#ffd3de', '#ffc62e', '#ffffff'][i % 4], '#b8324f');
        // Lampu jalan
        const G = '#1d2430'; kotak(1328, 760, 18, 860, G); kotak(1308, 1560, 58, 70, G, 6); sinar(1337, 690, 210, '#ffe9a8', .95); isi('M1300 640h74l-14 110h-46z', '#fff3c4'); garis('M1300 640h74l-14 110h-46zM1337 640v110', G, 8); isi('M1292 640l45-52 45 52z', G); titik(1337, 582, 9, G);
      },
    },
    london: {
      latar(W, H, p) {
        kotak(0, 0, W, H, turun(0, H, p[0], campur(p[0], '#ffffff', .4))); awan(150, 200, 1.1, '#ffffff', .5); awan(780, 420, 1, '#ffffff', .45); const g = campur(p[0], '#3a3f5a', .55); gedungBaris(W, H, 14, H * .62, H * .82, g, .3, ['#ffe2a0']);
        kotak(0, H - 110, W, 110, '#6d7284'); for (let x = 0; x < W; x += 150) kotak(x, H - 110, 6, 110, '#565b6d');
      },
      depan(W, H, p, t) {
        // Seluruh strip menjadi bilik telepon merah
        const M = p[2], D = campur(M, '#2a0208', .45), L = campur(M, '#ffffff', .22); c.save(); const m = new Path2D(`M40 ${H - 80}V330H90V230Q260 70 450 70T810 230V330H860V${H - 80}z`); const f = new Path2D(m); t.slots.forEach(([x, y, w, h]) => f.rect(x, y, w, h)); c.fillStyle = datar(40, 860, D, M, L, M, D); c.fill(f, 'evenodd'); c.restore();
        garis('M90 236Q260 82 450 82t360 154', L, 10); kotak(22, 318, 856, 36, D, 6); kotak(22, 312, 856, 18, L, 6); kotak(26, 520, 848, 20, D); kotak(10, H - 100, 880, 74, D, 8); kotak(10, H - 106, 880, 20, L, 6);
        isi('M380 190h140l-14 74H394z', L); garis('M412 214q0-22 12-24l8 14 18-24 18 24 8-14q12 2 12 24z', '#ffe08a', 7);
        kotak(120, 372, 660, 132, '#2b1418', 10); pendar('#ffe9b0', 40, () => kotak(130, 382, 640, 112, turun(382, 494, '#fffbe8', '#ffe9b8'), 6));
        // Kisi jendela di tepi foto
        t.slots.forEach(([x, y, w, h]) => { const l = Math.min(64, w * .1); tepi(x, y, w, h, 2, D, 26); tepi(x + 6, y + 6, w - 12, h - 12, 2, L, 5); [[x, 1], [x + w, -1]].forEach(([q, s]) => { kotak(Math.min(q, q + l * s), y, l, h, 'rgba(210,235,255,.24)'); kotak(q + l * s - 6, y, 13, h, M); [1, 2].forEach(i => kotak(Math.min(q, q + l * s), y + h * i / 3 - 6, l, 13, M)); }); c.globalAlpha = .15; isi(`M${x + w * .7} ${y + 12}h${w * .13}L${x + w * .4} ${y + h - 12}h${-w * .13}z`, '#fff'); c.globalAlpha = 1; });
        [60, 840].forEach(x => tepi(x - 7, 570, 14, H - 730, 7, D, 5));
        const g = 560 + (H - 700) * .4; kotak(808, g, 22, 170, '#ffd98a', 11); kotak(814, g + 6, 7, 158, '#fff6da', 4);
      },
    },
    seoul: {
      latar(W, H, p) {
        kotak(0, 0, W, H, turun(0, H, p[0], campur(p[0], p[2], .55), p[2])); bintang(W, 500, 80, 19); sinar(1290, 235, 330, '#fff3cf', .75); titik(1290, 235, 62, '#fff6dd');
        const g = campur(p[0], '#160c33', .4); isi('M200 560Q560 250 800 268q260-10 620 300v800H200z', campur(g, p[2], .35)); c.save(); c.translate(-300, 130); kotak(786, 60, 28, 230, '#e9ecff'); kotak(794, 0, 12, 70, '#ff6fa0'); isi('M740 110h120l-22 56H762z', '#e9ecff'); pendar('#6fe3ff', 40, () => kotak(752, 122, 96, 14, '#a9f1ff')); c.restore();
        gedungBaris(W, 1900, 33, 900, 1420, g, .5, ['#ffd98a', '#ff9fd0', '#9fe8ff']); sinar(800, 1200, 1100, p[2], .55);
        kotak(0, 1600, W, 340, turun(1600, H, campur(g, '#000000', .15), '#130a26'));
      },
      depan(W, H, p, t) {
        const kayu = '#7a3b2c', tua = '#4a2019', hijau = '#2f8f7a';
        // Jendela kayu berkisi
        t.slots.forEach(([x, y, w, h]) => { tepi(x - 6, y - 6, w + 12, h + 12, 10, tua, 52); tepi(x - 6, y - 6, w + 12, h + 12, 10, kayu, 38); tepi(x - 2, y - 2, w + 4, h + 4, 8, '#ffe2a8', 8); [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]].forEach(([a, b, s, q]) => grup(a, b, [s, q], () => { isi('M0 0h118v14H78v26H52v26H30v52H0z', kayu); garis('M0 40h52M40 0v52M0 78h30M78 0v26', '#ffe2a8', 4); })); });
        // Atap hanok di atas
        c.save(); c.translate(0, -120);
        isi('M-30 150Q300 250 800 236t830-86V-30H-30z', '#2b2c45'); for (let i = 0; i < 27; i++) { const x = i * 62 - 6, v = (x - 800) / 800, y = 226 - v * v * 74; garis(`M${800 + (x - 800) * .86} -20L${x} ${y}`, i % 2 ? '#43456a' : '#3a3b5c', 26); titik(x, y, 24, '#5b5e88'); titik(x, y, 12, '#2b2c45'); }
        for (let i = 0; i < 18; i++) { const x = 20 + i * 92, v = (x - 800) / 800, y = 262 - v * v * 74; kotak(x - 22, y, 44, 28, hijau, 4); kotak(x - 13, y + 6, 26, 16, ['#ff6fa0', '#ffd24a'][i % 2], 3); }
        c.restore();
        // Kabel lampu kecil dan neon
        pendar('#ffb52e', 18, () => { for (let i = 0; i <= 24; i++) { const u = i / 24; titik(u * W, 1660 + Math.sin(u * Math.PI * 3) * 14, 9, '#fff1c2'); } });
        grup(1290, 1740, 1, () => tulis(['seo', 'ul'], 0, 0, 104, d => neon(d, '#6fe3ff', 10), true), -.05);
        kelopak(W, H, 90, 21, t, '#ffc4e0');
      },
    },
  };

  // Gaya tulisan judul. teks sudah diatur ukurannya di js/render.js, z = tinggi huruf
  const lapisTeks = (teks, x, y, ...l) => l.forEach(([k, b, dx = 0, dy = 0]) => { if (b) { c.lineJoin = 'round'; c.strokeStyle = k; c.lineWidth = b; c.strokeText(teks, x + dx, y + dy); } else { c.fillStyle = k; c.fillText(teks, x + dx, y + dy); } });
  JP.gayaTeks = {
    neon: (teks, x, y, z, p) => { pendar(p[1], z * .3, () => { lapisTeks(teks, x, y, [p[1], z * .06], [p[1]]); }); lapisTeks(teks, x, y, [campur(p[1], '#ffffff', .8)]); },
    marquee: (teks, x, y, z, p) => { const w = c.measureText(teks).width; kotak(x - w / 2 - 50, y - z * .72, w + 100, z * 1.36, '#140b20', 22); neonKotak(x - w / 2 - 50, y - z * .72, w + 100, z * 1.36, 22, '#ff3f86', 8); bohlam(x - w / 2 - 28, y - z * .72 + 22, w + 56, z * 1.36 - 44, 40); pendar(p[1], 30, () => lapisTeks(teks, x, y + z * .04, [p[1]])); lapisTeks(teks, x, y + z * .04, [turun(y - z * .5, y + z * .5, '#ffffff', p[1])]); },
    kuas: (teks, x, y, z, p) => lapisTeks(teks, x, y, ['rgba(0,0,0,.25)', z * .1, 0, z * .07], ['#fffaf0', z * .16], [p[2]]),
    bus: (teks, x, y, z, p) => lapisTeks(teks, x, y, ['#12357a', z * .16, 0, z * .08], ['#12357a', z * .16], [p[1]]),
    pantai: (teks, x, y, z, p) => lapisTeks(teks, x, y, [campur(p[0], '#2a1030', .5), z * .17, z * .02, z * .06], [campur(p[0], '#2a1030', .5), z * .17], [turun(y - z * .5, y + z * .5, '#ffffff', '#ffe08a')]),
    emas: (teks, x, y, z) => lapisTeks(teks, x, y, ['#2a1a12', z * .07, z * .02, z * .045], [turun(y - z * .45, y + z * .45, '#fff3c4', '#e8b04a')]),
    rambu: (teks, x, y) => lapisTeks(teks, x, y, ['#2b1418']),
  };
  // Alat gambar yang sama dipakai js/film.js
  JP.alatKota = { isi, garis, kotak, bulat, tepi, titik, turun, datar, sinar, grup, pendar, neonKotak, bohlam, bintang, awan, gedungBaris, campur, rng, lapisTeks, selaBaris, c: () => c };
  JP.gambarKota = (ctx, t, bagian, L, p) => { c = ctx; c.save(); JP.kota[t.kota][bagian](L.w, L.h, p, t); c.restore(); };
  JP.gambarJudul = (ctx, gaya, ...a) => { c = ctx; JP.gayaTeks[gaya](...a); };
})();

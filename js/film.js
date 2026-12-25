// PEMANDANGAN FILM untuk template pahlawan super dan dunia mainan. Cara kerjanya sama dengan js/kota.js:
// latar digambar di belakang foto, depan digambar di atas foto. p = [warna utama, warna tulisan, warna aksen].
(function () {
  const { isi, garis, kotak, bulat, tepi, titik, turun, datar, sinar, grup, pendar, neonKotak, bohlam, bintang, awan, gedungBaris, campur, rng, lapisTeks, selaBaris } = JP.alatKota, T = Math.PI * 2, X = () => JP.alatKota.c();
  const teks = (t, x, y, s, font, k, r = 0, rata = 'center') => grup(x, y, 1, () => { const c = X(); JP.setFont(c, font, s); c.textAlign = rata; c.textBaseline = 'middle'; c.fillStyle = k; c.fillText(t, 0, 0); }, r);
  const teksTepi = (t, x, y, s, font, k, luar, l, r = 0) => grup(x, y, 1, () => { const c = X(); JP.setFont(c, font, s); c.textAlign = 'center'; c.textBaseline = 'middle'; lapisTeks(t, 0, 0, [luar, l], [k]); }, r);
  const ledakan = (x, y, R, r, n, k, s = 1) => { const q = rng(s); let d = ''; for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n, v = i % 2 ? r : R * (.82 + q() * .3); d += (i ? 'L' : 'M') + (x + v * Math.cos(a)).toFixed(1) + ' ' + (y + v * Math.sin(a)).toFixed(1); } isi(d + 'z', k); return d + 'z'; };
  const sorot = (x, y, n, k, a, R = 2600, mulai = 0) => { const c = X(); c.globalAlpha = a; for (let i = 0; i < n; i++) { const u = mulai + i * T / n, v = u + T / n / 2; isi(`M${x} ${y}L${x + R * Math.cos(u)} ${y + R * Math.sin(u)}L${x + R * Math.cos(v)} ${y + R * Math.sin(v)}z`, k); } c.globalAlpha = 1; };
  const raster = (x, y, w, h, jarak, r0, r1, k) => { for (let j = 0, b = y; b < y + h; b += jarak * .86, j++) for (let a = x + (j % 2 ? jarak / 2 : 0); a < x + w; a += jarak) titik(a, b, Math.max(.5, r0 + (r1 - r0) * (b - y) / h), k); };
  const potong = (x, y, w, h, s) => `M${x + s} ${y}H${x + w}V${y + h - s}L${x + w - s} ${y + h}H${x}V${y + s}z`;
  const asap = (x, y, s, k, a) => { const c = X(); c.globalAlpha = a; const r = rng(Math.round(x + y)); for (let i = 0; i < 9; i++) titik(x + (r() - .5) * 190 * s + i * 5 * s, y - i * 42 * s, (34 + r() * 34 + i * 4) * s, k); c.globalAlpha = 1; };
  const percik = (W, H, n, s, k) => { const r = rng(s), c = X(); for (let i = 0; i < n; i++) { c.globalAlpha = .35 + r() * .65; grup(r() * W, r() * H, 1, () => kotak(-2, -9, 4, 6 + r() * 16, k[i % k.length], 2), r() * 1.2 - .2); } c.globalAlpha = 1; };
  const kota = (t, id) => t.slots.map(id);
  const kayu = (x, y, w, h, k, r = 10) => { kotak(x, y, w, h, k, r); const c = X(); c.save(); bulat(x, y, w, h, r); c.clip(); c.globalAlpha = .22; for (let i = 1; i < h / 34; i++) garis(`M${x} ${y + i * 34}Q${x + w * .3} ${y + i * 34 - 16} ${x + w * .6} ${y + i * 34}T${x + w} ${y + i * 34 - 6}`, campur(k, '#3a1a08', .6), 4); c.restore(); };

  Object.assign(JP.kota, {
    // Poster bioskop: pusaran di langit, kota yang porak-poranda, dan tim di depan
    poster: {
      latar(W, H, p) {
        kotak(0, 0, W, H, turun(0, H, campur(p[0], '#05040f', .55), p[0], p[2], campur(p[0], '#05040f', .8))); bintang(W, 900, 90, 5); sorot(540, 560, 22, campur(p[2], '#ffffff', .5), .13);
        sinar(540, 520, 900, p[2], .85); const c = X();
        for (let i = 0; i < 9; i++) { c.globalAlpha = .5 - i * .035; grup(540, 330, [1, .52], () => garis(`M${-(620 - i * 56)} 0A${620 - i * 56} ${620 - i * 56} 0 0 1 ${430 - i * 40} ${-(440 - i * 40)}`, i % 2 ? '#ffffff' : campur(p[2], '#ffffff', .4), 26 - i * 1.5), i * .62); } c.globalAlpha = 1;
        const g = campur(p[0], '#05040f', .5); gedungBaris(W, 1330, 8, 330, 760, campur(g, p[2], .4), .25, ['#ffe2a0']); asap(90, 1150, 1.5, campur(g, p[2], .25), .5); asap(940, 1100, 1.7, campur(g, p[2], .25), .5); gedungBaris(W, 1500, 21, 180, 470, g, .35, ['#ffd98a', '#ff9d5c']);
        kotak(0, 1420, W, 500, turun(1420, 1640, 'rgba(8,5,18,0)', '#080512')); percik(W, 1500, 110, 3, ['#ffd24a', '#ff8a3d', '#ffffff']);
      },
      depan(W, H, p, t) {
        // Bingkai logam bersudut
        t.slots.forEach(([x, y, w, h]) => { const c = X(); pendar(p[2], 40, () => garis(potong(x - 12, y - 12, w + 24, h + 24, 0), campur(p[2], '#ffffff', .3), 10)); tepi(x - 8, y - 8, w + 16, h + 16, 2, '#1a1526', 34); c.save(); tepi(x - 8, y - 8, w + 16, h + 16, 2, datar(x, x + w, '#f4f6fb', '#8b93ab', '#ffffff', '#767e98', '#e9ecf4'), 20); c.restore(); tepi(x + 3, y + 3, w - 6, h - 6, 2, '#1a1526', 6);
          const s = Math.min(70, w * .16); [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]].forEach(([a, b, i, j]) => grup(a, b, [i, j], () => { isi(`M-26-26H${s}l-16 26H0V${s - 16}l-26 16z`, p[2]); garis(`M-26-26H${s}l-16 26H0V${s - 16}l-26 16z`, '#1a1526', 6); })); });
        // Puing di kaki tim
        const r = rng(4); for (let i = 0; i < 26; i++) { const a = i * 44 - 10, h = 26 + r() * 44; isi(`M${a} 1500L${a + 14} ${1476 - h * .4}l${26 + r() * 20} ${-8 + r() * 14}l24 ${h * .6 + 20}z`, ['#1c1530', '#2a2142', '#130e22'][i % 3]); }
      },
    },
    // Kota diserang dari langit
    serbuan: {
      latar(W, H, p) {
        kotak(0, 0, W, H, turun(0, H, campur(p[0], '#0a0618', .4), p[0], p[2], campur(p[2], '#2a0a1a', .6))); bintang(W, 500, 50, 9); const c = X();
        sinar(450, 180, 560, p[2], .9); const g = campur(p[0], '#0a0618', .5);
        // Kapal induk
        isi('M-40 190Q200 40 450 40T940 190L860 250H40z', campur(g, '#8c94b8', .25)); isi('M40 250H860L720 300H180z', campur(g, '#000000', .3)); isi('M300 62Q450-40 600 62z', campur(g, '#8c94b8', .45)); for (let i = 0; i < 15; i++) pendar(p[2], 24, () => titik(80 + i * 53, 228 - Math.sin(i / 14 * Math.PI) * 14, 9, i % 2 ? '#fff3c4' : p[2]));
        [[130, 1], [450, .8], [770, 1]].forEach(([x, s]) => { c.globalAlpha = .35; isi(`M${x - 26 * s} 296H${x + 26 * s}L${x + 120 * s} ${H * .55}H${x - 120 * s}z`, turun(296, H * .55, '#ffffff', 'rgba(255,255,255,0)')); c.globalAlpha = 1; });
        gedungBaris(W, H * .5, 12, H * .1, H * .22, campur(g, p[2], .45), .3, ['#ffe2a0']); gedungBaris(W, H * .8, 26, H * .2, H * .34, campur(g, p[2], .22), .35, ['#ffd98a']); [[60, H * .55], [850, H * .42], [60, H * .85], [850, H * .8]].forEach(([x, y]) => asap(x, y, 1, campur(g, p[2], .3), .6));
        gedungBaris(W, H, 31, H * .16, H * .3, g, .45, ['#ffd98a', '#ff9d5c']); kotak(0, H - 300, W, 300, turun(H - 300, H, 'rgba(10,5,18,0)', 'rgba(10,5,18,.9)')); percik(W, H, 90, 7, ['#ffd24a', '#ff8a3d']);
      },
      depan(W, H, p, t) {
        t.slots.forEach(([x, y, w, h]) => { tepi(x - 8, y - 8, w + 16, h + 16, 8, '#14101f', 46); tepi(x - 8, y - 8, w + 16, h + 16, 8, '#5b6380', 32); tepi(x - 18, y - 18, w + 36, h + 36, 12, '#9aa3c0', 5); tepi(x + 4, y + 4, w - 8, h - 8, 4, '#14101f', 8);
          // Garis bahaya di sudut dan baut
          [[x - 24, y - 24, 1, 1], [x + w + 24, y + h + 24, -1, -1]].forEach(([a, b, i, j]) => grup(a, b, [i, j], () => { const c = X(), l = Math.min(210, w * .45); c.save(); c.beginPath(); c.rect(0, 0, l, 32); c.rect(0, 0, 32, l * .7); c.clip(); kotak(0, 0, l, l, '#ffc928'); for (let q = -4; q < 10; q++) isi(`M${q * 44} 0h22l${-l} ${l}h-22z`, '#14101f'); c.restore(); }));
          [[x + w + 8, y - 8], [x - 8, y + h + 8]].forEach(([a, b]) => { titik(a, b, 11, '#14101f'); titik(a, b, 7, '#d9deea'); }); });
        selaBaris(t).forEach((y, i) => { const c = X(); c.globalAlpha = .9; pendar(p[2], 26, () => garis(i % 2 ? `M250 ${y}l60-16 40 30 70-34 50 28 80-20 50 14` : `M300 ${y}l50 18 60-34 50 26 60-22 70 20`, '#ffffff', 7)); c.globalAlpha = 1; });
      },
    },
    // Dari balik helm zirah
    zirah: {
      latar(W, H, p) {
        kotak(0, 0, W, H, turun(0, H, p[0], campur(p[0], '#02060f', .7))); const c = X(), k = p[2]; c.globalAlpha = .2; for (let j = 0, y = 0; y < H + 60; y += 78, j++) for (let x = j % 2 ? 45 : 0; x < W + 60; x += 90) garis(`M${x} ${y - 48}l43 24v48l-43 24-43-24v-48z`, k, 3); c.globalAlpha = 1; sinar(700, 720, 900, k, .45);
        // Pelat zirah di kiri dan kanan
        [[0, 1], [W, -1]].forEach(([q, s]) => grup(q, 0, [s, 1], () => { isi('M0 0H420L250 120 150 330V980L230 1250 420 1420 480 1700H0z', datar(0, 420, '#1b2234', '#5c6888')); garis('M420 0L250 120 150 330V980L230 1250 420 1420 480 1700', '#0a0e1a', 14); garis('M396 0L232 112 132 326V984L214 1262 402 1432', campur(k, '#ffffff', .2), 5); isi('M0 200l92 60v380L0 720z', '#2b3450'); garis('M0 200l92 60v380L0 720', '#0a0e1a', 8); pendar(k, 40, () => kotak(28, 330, 26, 230, campur(k, '#ffffff', .4), 13)); [[60, 120], [70, 880], [110, 1230], [230, 1500]].forEach(([a, b]) => { titik(a, b, 15, '#0a0e1a'); titik(a, b, 9, '#8793b5'); }); }));
      },
      depan(W, H, p, t) {
        const k = campur(p[2], '#ffffff', .25), c = X(), [x, y, w, h] = t.area || t.slots[0], n = t.slots.length;
        t.slots.forEach(([a, b, l, m]) => { neonKotak(a - 4, b - 4, l + 8, m + 8, 26, p[2], 8); const s = Math.min(90, l * .2); [[a, b, 1, 1], [a + l, b, -1, 1], [a, b + m, 1, -1], [a + l, b + m, -1, -1]].forEach(([q, r, i, j]) => grup(q, r, [i, j], () => garis(`M26 ${26 + s}V26H${26 + s}`, k, 9))); });
        // Lingkar pemindai di sudut kiri atas dan kanan bawah
        const u = n > 1 ? .62 : 1; [[x + 20, y + 10, 1], [x + w - 10, y + h - 10, -1]].forEach(([a, b, s]) => grup(a, b, u, () => { c.globalAlpha = .92; titik(0, 0, 118, 'rgba(4,14,28,.72)'); pendar(p[2], 24, () => { c.setLineDash([54, 18]); garis('M-104 0a104 104 0 1 0 208 0a104 104 0 1 0-208 0', k, 9); c.setLineDash([]); garis('M-82 0a82 82 0 0 1 140-58', '#ffc94a', 9); garis('M82 0a82 82 0 0 1-140 58', k, 5); }); for (let i = 0; i < 24; i++) grup(0, 0, 1, () => kotak(58, -2, i % 3 ? 7 : 14, 4, k), i * T / 24); c.globalAlpha = 1; teks(s > 0 ? '100%' : 'SIAP', 0, 4, 40, 'jalanan', '#ffffff'); }));
        // Panel data di atas dan bawah
        kotak(x + w - 430, y - 66, 420, 40, 'rgba(4,14,28,.7)', 8); for (let i = 0; i < 16; i++) kotak(x + w - 420 + i * 25, y - 58, 17, 24, i < 12 ? k : 'rgba(255,255,255,.2)', 3); teks('ENERGI', x + w - 450, y - 45, 30, 'jalanan', k, 0, 'right');
        const r = rng(3); let d = `M${x + 10} ${y + h + 62}`; for (let i = 1; i < 26; i++) d += `L${x + 10 + i * 18} ${y + h + 62 - (i % 5 === 2 ? 34 : r() * 14)}`; pendar(p[2], 16, () => garis(d, k, 5)); teks('DETAK JANTUNG: SERU', x + 490, y + h + 60, 28, 'jalanan', k, 0, 'left');
      },
    },
    // Satu halaman komik dengan panel berwarna
    komik: {
      latar(W, H, p, t) {
        kotak(0, 0, W, H, '#fdf6e3'); const c = X(), blok = [p[0], p[2], '#ffd02e', campur(p[0], '#ffffff', .35), campur(p[2], '#ffffff', .3), p[0]], atas = Math.min(...t.slots.map(s => s[1])) - 52;
        // Pita judul
        c.save(); c.beginPath(); c.moveTo(30, 30); c.lineTo(W - 30, 30); c.lineTo(W - 30, atas - 10); c.lineTo(30, atas + 16); c.closePath(); c.fillStyle = p[2]; c.fill(); c.clip(); sorot(800, 160, 26, '#ffffff', .28); raster(30, 30, W, atas, 24, 9, 1, campur(p[2], '#22102a', .35)); c.restore(); garis(`M30 30H${W - 30}V${atas - 10}L30 ${atas + 16}z`, '#17121d', 12);
        t.slots.forEach(([x, y, w, h], i) => { const s = i % 2 ? 1 : -1, d = `M${x - 42} ${y - 34 + s * 6}L${x + w + 42} ${y - 34 - s * 6}L${x + w + 42 - s * 6} ${y + h + 44}L${x - 42 - s * 6} ${y + h + 44}z`; c.save(); c.clip(new Path2D(d)); kotak(x - 70, y - 60, w + 140, h + 130, blok[i]); sorot(x + w / 2, y + h / 2, 20, '#ffffff', .3); raster(x - 60, y + h * .4, w + 120, h * .75, 26, 1, 10, campur(blok[i], '#22102a', .35)); c.restore(); garis(d, '#17121d', 12); });
      },
      depan(W, H, p, t) {
        const kata = ['SEMENTARA ITU...', 'TIBA-TIBA...', 'DAN AKHIRNYA...', 'DI TEMPAT LAIN...'], dua = t.slots.some(s => s[2] > 420);
        t.slots.forEach(([x, y, w, h], i) => { const c = X(); tepi(x, y, w, h, 4, '#17121d', 26); tepi(x, y, w, h, 4, '#ffffff', 12); if (w <= 420 && (dua || i % 2 || i > 2)) return; const s = Math.min(38, w * .072); JP.setFont(c, 'jalanan', s); const l = c.measureText(kata[i % 4]).width + 44, kanan = x + w / 2 > 800, a = kanan ? x + w + 26 - l : x - 26, b = y - 30; grup(a, b, 1, () => { kotak(7, 8, l, s * 1.9, '#17121d'); kotak(0, 0, l, s * 1.9, '#fff3a8'); tepi(0, 0, l, s * 1.9, 0, '#17121d', 6); teks(kata[i % 4], l / 2, s * .98, s, 'jalanan', '#17121d'); }, kanan ? .02 : -.03); });
      },
    },
    // Kamar tempat mainan hidup
    kamar: {
      latar(W, H, p) {
        kotak(0, 0, W, 1420, turun(0, 1420, campur(p[0], '#ffffff', .18), p[0])); const c = X(), r = rng(12);
        // Motif dinding: balon udara, bintang, dan layang-layang
        for (let j = 0; j < 7; j++) for (let i = 0; i < 6; i++) { const x = i * 215 + (j % 2 ? 105 : 0), y = 170 + j * 190; c.globalAlpha = .5; if ((i + j) % 3 === 0) grup(x, y, .8, () => { isi('M0-60q50 0 50 48-6 38-34 58h-32q-28-20-34-58 0-48 50-48z', '#fff'); isi('M-14-60q-16 60-4 106h36q12-46-4-106z', p[2]); kotak(-13, 58, 26, 20, '#fff', 4); }); else if ((i + j) % 3 === 1) ledakan(x, y, 32, 15, 5, '#fff', 2); else grup(x, y, .7, () => { isi('M0-50l34 44L0 50l-34-56z', '#fff'); garis('M0 50q20 22 0 44t0 40', '#fff', 6); }, .4); } c.globalAlpha = 1;
        kotak(0, 1390, W, 40, '#fff8ea'); kotak(0, 1424, W, 10, 'rgba(60,30,20,.3)');
        // Lantai kayu dan karpet
        kotak(0, 1432, W, 490, turun(1432, H, '#d99a5c', '#b87440')); for (let i = 0; i < 6; i++) { kotak(0, 1432 + i * i * 11 + i * 28, W, 5, '#9a5c30'); for (let x = r() * 200; x < W; x += 300) kotak(x, 1432 + i * i * 11 + i * 28, 5, 60, '#9a5c30'); }
        grup(540, 1720, [1, .36], () => { [[500, p[2]], [430, '#fff3d6'], [360, campur(p[0], '#ffffff', .2)], [285, '#fff3d6']].forEach(([a, k]) => titik(0, 0, a, k)); });
      },
      depan(W, H, p, t) {
        const [x, y, w, h] = t.area || t.slots[0], c = X();
        // Lampu tumblr dan bendera
        garis('M-10 70Q270 210 540 110T1090 60', '#5a3a2c', 6); for (let i = 0; i < 11; i++) { const u = i / 10, a = 40 + u * 1000, b = 108 + Math.sin(u * T) * 42 + 8; isi(`M${a - 40} ${b}h80l-40 76z`, ['#ff6a4f', '#ffd24a', '#49a8d8', '#7ed08a'][i % 4]); }
        // Jendela besar berbingkai kayu
        const L = '#fffaf0', D = '#c98a4a'; t.slots.forEach(([a, b, l, m]) => { tepi(a - 6, b - 6, l + 12, m + 12, 14, '#8a4f28', 48); tepi(a - 6, b - 6, l + 12, m + 12, 14, D, 36); tepi(a - 14, b - 14, l + 28, m + 28, 18, '#e8b277', 6); tepi(a + 6, b + 6, l - 12, m - 12, 8, L, 10); });
        kotak(x - 70, y + h + 14, w + 140, 46, '#8a4f28', 12); kotak(x - 70, y + h + 8, w + 140, 34, '#e8b277', 12);
        // Gorden
        [[x - 96, 1], [x + w + 96, -1]].forEach(([q, s]) => grup(q, y - 70, [t.slots.length > 1 ? s * .68 : s, 1], () => { isi(`M0 0H150Q130 ${h * .4} 26 ${h * .62}L34 ${h * .92}H-20z`, p[2]); [30, 70, 110].forEach(i => garis(`M${i} 20Q${i * .8} ${h * .36} ${i * .16 + 12} ${h * .6}`, campur(p[2], '#3a0a18', .28), 7)); kotak(-26, h * .6, 64, 24, '#ffd24a', 8); }));
        kotak(x - 130, y - 92, w + 260, 26, '#8a4f28', 13); [x - 134, x + w + 134].forEach(a => titik(a, y - 79, 24, '#ffd24a'));
      },
    },
    // Kamu jadi figur mainan di dalam kemasannya
    kemasan: {
      latar(W, H, p) {
        kotak(0, 0, W, H, p[0]); const c = X(); sorot(700, 760, 30, '#ffffff', .2); raster(0, 900, W, 800, 40, 1, 15, campur(p[0], p[2], .55));
        isi(`M0 0H${W}V270L0 350z`, p[2]); isi(`M0 350L${W} 270v24L0 374z`, '#ffd02e'); isi(`M0 1400L${W} 1330V${H}H0z`, p[2]); isi(`M0 1400L${W} 1330v-24L0 1376z`, '#ffd02e');
        kotak(560, 34, 280, 54, '#ffffff', 27); kotak(572, 42, 256, 40, campur(p[2], '#120818', .7), 20); titik(700, 62, 34, campur(p[2], '#120818', .7));
      },
      depan(W, H, p, t) {
        const c = X(), [x, y, w, h] = t.area || t.slots[0]; tepi(18, 18, W - 36, H - 36, 40, '#ffffff', 14);
        // Jendela plastik
        t.slots.forEach(([a, b, l, m]) => { tepi(a - 6, b - 6, l + 12, m + 12, 46, '#1d1626', 40); tepi(a - 6, b - 6, l + 12, m + 12, 46, '#ffffff', 28); c.save(); bulat(a, b, l, m, 40); c.clip(); c.globalAlpha = .26; isi(`M${a + l * .74} ${b}h${l * .1}L${a + l * .22} ${b + m}h${-l * .1}z`, '#fff'); isi(`M${a + l * .9} ${b}h${l * .04}L${a + l * .38} ${b + m}h${-l * .04}z`, '#fff'); c.globalAlpha = .8; garis(`M${a + 34} ${b + m * .3}V${b + 76}q0-42 42-42h${l * .2}`, '#fff', 9); c.restore(); });
        // Lencana dan keterangan
        const s1 = t.slots.length > 1; grup(s1 ? 1262 : 1190, s1 ? 420 : 480, s1 ? .68 : 1, () => { ledakan(0, 0, 165, 118, 16, '#1d1626', 5); ledakan(0, 0, 148, 108, 16, '#ff3b4e', 5); teks('EDISI', 0, -34, 46, 'jalanan', '#fff'); teks('LANGKA', 0, 20, 52, 'jalanan', '#ffe76b'); }, .16);
        grup(170, 1270, 1, () => { titik(0, 0, 98, '#1d1626'); titik(0, 0, 86, '#fff'); teks('UMUR', 0, -36, 32, 'jalanan', '#1d1626'); teks('3 - 99', 0, 18, 46, 'jalanan', p[2]); }, -.1);
        teks('BISA BERPOSE. BISA TERTAWA. BATERAI: MAKAN DULU.', 700, 1626, 34, 'jalanan', '#ffffff');
        // Kode batang
        kotak(1150, 1415, 180, 120, '#fff', 8); const r = rng(9); for (let a = 1166; a < 1312;) { const l = 3 + r() * 8; kotak(a, 1428, l, 72, '#1d1626'); a += l + 4 + r() * 6; } teks('100% ASLI', 1240, 1517, 21, 'jalanan', '#1d1626');
      },
    },
    // Mesin capit di arena bermain
    capit: {
      latar(W, H, p) {
        kotak(0, 0, W, H, datar(0, W, campur(p[0], '#1a0a2a', .35), p[0], campur(p[0], '#ffffff', .25), p[0], campur(p[0], '#1a0a2a', .35)));
        kotak(70, 330, W - 140, H - 760, turun(330, H - 430, '#2a1a4a', '#6a3f8a', '#ff9fc4'), 24); const c = X(), r = rng(15); c.globalAlpha = .7; for (let i = 0; i < 60; i++) ledakan(90 + r() * 720, 350 + r() * (H - 830), 8 + r() * 12, 4, 4, '#fff6c9', i); c.globalAlpha = 1;
      },
      depan(W, H, p, t) {
        const c = X(), S = campur(p[0], '#1a0a2a', .55);
        t.slots.forEach(([x, y, w, h]) => { tepi(x - 8, y - 8, w + 16, h + 16, 30, S, 40); tepi(x - 8, y - 8, w + 16, h + 16, 30, datar(x, x + w, '#ffffff', '#c3cbe0', '#ffffff', '#aab4cf', '#ffffff'), 28); tepi(x + 4, y + 4, w - 8, h - 8, 20, p[2], 8); c.save(); bulat(x, y, w, h, 24); c.clip(); c.globalAlpha = .16; isi(`M${x + w * .8} ${y}h${w * .1}L${x + w * .5} ${y + h}h${-w * .1}z`, '#fff'); c.restore(); });
        // Papan nama berlampu
        kotak(24, 24, W - 48, 330, S, 60); kotak(38, 38, W - 76, 302, p[2], 50); c.save(); bulat(38, 38, W - 76, 302, 50); c.clip(); sorot(450, 190, 24, '#ffffff', .22); c.restore(); bohlam(66, 66, W - 132, 246, 60);
        // Tumpukan boneka dilihat dari kaca bawah, lalu panel tombol
        const y = H - 330; kotak(24, y, W - 48, 306, S, 40); kotak(38, y + 14, W - 76, 278, p[0], 32); kotak(38, y + 14, W - 76, 40, campur(p[0], '#ffffff', .35), 20);
        kotak(90, y + 84, 330, 150, S, 20); kotak(102, y + 96, 306, 126, '#241636', 14); teks('AMBIL DI SINI', 255, y + 200, 26, 'jalanan', '#ffe76b'); isi(`M225 ${y + 118}h60v28h26l-56 38-56-38h26z`, '#ffe76b');
        titik(545, y + 176, 58, S); titik(545, y + 170, 46, '#3a3150'); garis(`M545 ${y + 166}L562 ${y + 92}`, '#c3cbe0', 17); titik(564, y + 84, 36, S); titik(564, y + 82, 28, '#ff3b4e'); titik(554, y + 72, 9, '#ffd3d8');
        [['#ffd02e', 690], ['#38d0a8', 795]].forEach(([k, x]) => { titik(x, y + 166, 46, S); pendar(k, 26, () => titik(x, y + 158, 36, k)); titik(x - 10, y + 146, 9, 'rgba(255,255,255,.8)'); });
      },
    },
    // Menara dari balok kayu
    balok: {
      latar(W, H, p) {
        kotak(0, 0, W, H, turun(0, H, campur(p[0], '#ffffff', .3), p[0])); const c = X(), r = rng(6); c.globalAlpha = .55; awan(170, 150, 1, '#fff'); awan(740, 250, .9, '#fff');
        // Coretan krayon di dinding
        for (let y = 380, i = 0; y < H - 380; y += 170, i++) [[62, 0], [838, 1]].forEach(([x, k]) => grup(x, y + k * 80, 1, () => { const w = ['#ff6a4f', '#ffffff', '#ffd02e', '#3b8fd6'][(i + k) % 4]; [() => garis('M-34 20q0-50 34-50t34 50M-18 20q0-28 18-28t18 28', w, 9), () => garis('M0-34l10 22 24 3-18 16 5 25-21-13-21 13 5-25-18-16 24-3z', w, 8), () => garis('M-34 0q12-26 24 0t24 0 20 0', w, 9), () => garis('M0 30C-60-10-24-44 0-14 24-44 60-10 0 30z', w, 8)][(i * 2 + k) % 4](); }, (r() - .5) * .5)); c.globalAlpha = 1;
        kotak(0, H - 250, W, 250, turun(H - 250, H, '#d99a5c', '#b87440')); [0, 70, 150].forEach(i => kotak(0, H - 250 + i, W, 5, '#9a5c30')); c.globalAlpha = .28; c.fillStyle = '#3a1a08'; grup(450, H - 220, [1, .09], () => titik(0, 0, 440, '#3a1a08')); c.globalAlpha = 1;
      },
      depan(W, H, p, t) {
        const warna = ['#ff5f4a', '#3b8fd6', '#ffc21f', '#4bb06a', '#a06ad8', '#ff8f3d'], c = X();
        t.slots.forEach(([x, y, w, h], i) => { const k = warna[i % 6], m = 40;
          c.save(); const d = new Path2D(); d.rect(x - m - 40, y - m - 40, w + m * 2 + 90, h + m * 2 + 80); d.rect(x, y, w, h); c.clip(d, 'evenodd');
          isi(`M${x + w + m - 4} ${y - m}l26 18v${h + m * 2 - 14}l-26 14z`, campur(k, '#3a1a08', .45)); kayu(x - m, y - m, w + m * 2, h + m * 2, '#f0c48a', 22); tepi(x - m + 4, y - m + 4, w + m * 2 - 8, h + m * 2 - 8, 20, '#7a4526', 8); tepi(x - 15, y - 15, w + 30, h + 30, 12, k, 22); c.restore(); tepi(x, y, w, h, 4, '#7a4526', 7);
          [[x - 14, y - 14], [x + w + 14, y + h + 14]].forEach(([a, b], j) => { kotak(a - 34, b - 34, 68, 68, '#7a4526', 14); kotak(a - 28, b - 28, 56, 56, k, 11); teks(j ? String(i + 1) : 'ABCDEF'[i], a, b + 3, 42, 'gembul', '#fff'); }); });
      },
    },
  });

  // Gaya judul film
  Object.assign(JP.gayaTeks, {
    logam: (t, x, y, z, p) => { const c = X(); c.save(); c.translate(x, y); c.transform(1, 0, -.1, 1, 0, 0); pendar(p[2], z * .3, () => lapisTeks(t, 0, 0, ['#0c0818', z * .16])); for (let i = 7; i > 0; i--) lapisTeks(t, i * z * .008, i * z * .013, [campur(p[2], '#0c0818', .55)]); lapisTeks(t, 0, 0, ['#0c0818', z * .05], [turun(-z * .5, z * .5, '#ffffff', '#c9d0e2', '#69728e', '#f4f6fb', p[1])]); c.restore(); },
    seru: (t, x, y, z, p) => { const c = X(); c.save(); c.translate(x, y); c.rotate(-.035); for (let i = 10; i > 0; i--) lapisTeks(t, i * z * .012, i * z * .014, ['#17121d', z * .16]); lapisTeks(t, 0, 0, ['#17121d', z * .16], [turun(-z * .5, z * .5, '#ffffff', p[1])]); c.restore(); },
    hud: (t, x, y, z, p) => { pendar(p[2], z * .35, () => lapisTeks(t, x, y, [campur(p[2], '#02060f', .55), z * .12], [p[1]])); lapisTeks(t, x, y, [turun(y - z * .5, y + z * .5, '#ffffff', p[1])]); },
    // Tiap huruf punya warna dan kemiringan sendiri
    mainan: (t, x, y, z, p) => { const c = X(), huruf = [...t], l = huruf.map(h => c.measureText(h).width), w = l.reduce((a, b) => a + b, 0), K = ['#ff4f3f', '#ffc21f', '#2f86d6', '#3fae5f', '#ff7fae']; let a = x - w / 2; const taruh = f => { let q = a; huruf.forEach((h, i) => { c.save(); c.translate(q + l[i] / 2, y + (i % 2 ? z * .05 : -z * .05)); c.rotate(i % 2 ? .06 : -.06); f(h, i); c.restore(); q += l[i]; }); };
      taruh(h => lapisTeks(h, 0, 0, ['#3a2030', z * .36, 0, z * .07])); taruh(h => lapisTeks(h, 0, 0, ['#3a2030', z * .36])); taruh(h => lapisTeks(h, 0, 0, ['#ffffff', z * .22])); taruh((h, i) => lapisTeks(h, 0, 0, [K[i % 5]])); },
  });
})();

// PEMANDANGAN KAMPUS. Cara kerjanya sama dengan js/kota.js. Bangunannya digambar bebas dari ciri umum tiap kampus,
// tanpa lambang atau logo resmi. p = [warna langit, warna tulisan, warna aksen].
(function () {
  const { isi, garis, kotak, bulat, tepi, titik, turun, datar, sinar, grup, pendar, bintang, awan, campur, rng, lapisTeks, selaBaris } = JP.alatKota, T = Math.PI * 2, X = () => JP.alatKota.c();
  const teks = (t, x, y, s, font, k, r = 0, rata = 'center') => grup(x, y, 1, () => { const c = X(); JP.setFont(c, font, s); c.textAlign = rata; c.textBaseline = 'middle'; c.fillStyle = k; c.fillText(t, 0, 0); }, r);
  const pohon = (x, y, s, k = '#4fa35a') => grup(x, y, s, () => { kotak(-11, -90, 22, 92, '#7a4f34', 6); [[0, -170, 74], [-54, -120, 52], [54, -120, 54], [0, -108, 58]].forEach(([a, b, r]) => titik(a, b, r, k)); [[-20, -190, 26], [34, -140, 20], [-52, -134, 16]].forEach(([a, b, r]) => titik(a, b, r, campur(k, '#ffffff', .22))); });
  const semak = (W, y, s, k) => { const r = rng(s); for (let x = -20; x < W + 40; x += 46) titik(x, y + r() * 16, 34 + r() * 24, r() > .5 ? k : campur(k, '#ffffff', .14)); };
  const papan = (t, x, y, s, k, tinta = '#ffffff', r = 0) => grup(x, y, 1, () => { const c = X(); JP.setFont(c, 'jalanan', s); const w = c.measureText(t).width + s * 1.5; kotak(-w / 2, -s * .95 + 7, w, s * 1.9, 'rgba(20,14,30,.35)', s * .4); kotak(-w / 2, -s * .95, w, s * 1.9, k, s * .4); tepi(-w / 2 + s * .18, -s * .95 + s * .18, w - s * .36, s * 1.9 - s * .36, s * .28, tinta, s * .09); teks(t, 0, s * .06, s, 'jalanan', tinta); }, r);
  const bunga = (x, y, r, k, t = '#ffd24a') => { for (let i = 0; i < 6; i++) { const u = i * T / 6 + x; titik(x + Math.cos(u) * r * .62, y + Math.sin(u) * r * .62, r * .48, k); } titik(x, y, r * .36, t); };
  const bambu = (x0, y0, x1, y1, l, k = '#d6b45c') => { garis(`M${x0} ${y0}L${x1} ${y1}`, '#6b4a1e', l + 9); garis(`M${x0} ${y0}L${x1} ${y1}`, k, l); garis(`M${x0 - l * .2} ${y0 - l * .2}L${x1 - l * .2} ${y1 - l * .2}`, campur(k, '#ffffff', .45), l * .22); const d = Math.hypot(x1 - x0, y1 - y0), n = Math.max(2, Math.round(d / 130)), a = Math.atan2(y1 - y0, x1 - x0); for (let i = 1; i < n; i++) grup(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, 1, () => { kotak(-5, -l / 2 - 4, 10, l + 8, '#8a6428', 4); }, a); };
  // Atap limasan dengan sirap. x tengah, y puncak
  const atap = (x, y, lAtas, lBawah, h, k) => { const c = X(), d = `M${x - lAtas / 2} ${y}H${x + lAtas / 2}Q${x + lAtas / 2 + (lBawah - lAtas) * .16} ${y + h * .62} ${x + lBawah / 2} ${y + h}H${x - lBawah / 2}Q${x - lAtas / 2 - (lBawah - lAtas) * .16} ${y + h * .62} ${x - lAtas / 2} ${y}z`; isi(d, k); c.save(); c.clip(new Path2D(d)); c.globalAlpha = .28; for (let j = 0, b = y + 14; b < y + h; b += 20, j++) for (let a = x - lBawah / 2 - (j % 2 ? 17 : 0); a < x + lBawah / 2; a += 34) garis(`M${a} ${b}q17 14 34 0`, campur(k, '#120810', .7), 4); c.restore(); kotak(x - lBawah / 2 - 8, y + h - 7, lBawah + 16, 17, campur(k, '#120810', .45), 7); kotak(x - lAtas / 2 - 12, y - 9, lAtas + 24, 15, campur(k, '#ffffff', .25), 7); };
  const bingkai = (t, luar, tengah, dalam = '#ffffff', r = 8) => t.slots.forEach(([x, y, w, h]) => { tepi(x - 8, y - 8, w + 16, h + 16, r + 6, luar, 44); tepi(x - 8, y - 8, w + 16, h + 16, r + 6, tengah, 30); tepi(x, y, w, h, r, dalam, 9); });

  Object.assign(JP.kota, {
    // Danau, hutan, dan rektorat beratap susun
    ui: {
      latar(W, H, p) {
        kotak(0, 0, W, 1420, turun(0, 1300, p[0], campur(p[0], '#ffffff', .65))); sinar(850, 210, 380, '#fff6c9', .9); titik(850, 210, 74, '#fff3b0'); awan(200, 170, 1.2, '#ffffff', .9); awan(930, 420, .9, '#ffffff', .8); awan(90, 560, .8, '#ffffff', .7);
        const M = '#b8573a', G = '#7a3324'; kotak(400, 400, 280, 960, M); for (let y = 430; y < 1300; y += 62) for (let i = 0; i < 5; i++) kotak(420 + i * 50, y, 36, 40, '#ffe9b8', 4); [[540, 60, 60, 260, 130], [540, 180, 190, 420, 130], [540, 300, 320, 560, 130]].forEach(([x, y, a, b, h]) => atap(x, y, a, b, h, G)); garis('M540 60V12', G, 10);
        [[60, 1330, 1.7], [240, 1350, 1.4], [860, 1350, 1.5], [1030, 1330, 1.8]].forEach(([x, y, s], i) => pohon(x, y, s, ['#3f8f55', '#59ac5c'][i % 2])); semak(W, 1370, 4, '#4a9c55');
        kotak(0, 1400, W, 520, turun(1400, H, '#7fc9dc', '#2f7fa8')); const c = X(), r = rng(5); c.globalAlpha = .5; for (let i = 0; i < 46; i++) kotak(r() * W, 1430 + r() * 460, 50 + r() * 110, 6, '#ffffff', 3); c.globalAlpha = 1;
        kotak(0, 1392, W, 66, '#6b7180'); for (let x = 20; x < W; x += 120) kotak(x, 1422, 62, 7, '#ffe27a', 3); kotak(0, 1452, W, 14, '#d9d3c4');
        [[110, 1820, 70], [250, 1870, 52], [960, 1830, 74], [820, 1880, 50]].forEach(([x, y, s]) => { grup(x, y, [1, .42], () => { titik(0, 0, s, '#3f9a5f'); isi(`M0 0L${s + 6}-16V22z`, '#3b88ab'); }); }); bunga(100, 1796, 32, '#ffb8d2'); bunga(965, 1802, 34, '#ffffff');
      },
      depan(W, H, p, t) { bingkai(t, '#2a2030', p[2]); papan('DEPOK', 540, t.slots[0][1] - 34, 46, '#2a2030', '#ffe27a'); },
    },
    // Balairung berpilar tinggi
    ugm: {
      latar(W, H, p) {
        kotak(0, 0, W, H, turun(0, 900, p[0], campur(p[0], '#ffffff', .7))); awan(210, 130, 1.3, '#ffffff', .85); awan(1400, 190, 1.2, '#ffffff', .85);
        isi('M900 620L1290 190q26-20 54 4L1760 620z', campur(p[0], '#4a5a86', .55)); isi('M1230 256l60-66q26-20 54 4l54 62-46-10-34 26-42-24z', '#ffffff'); awan(1330, 120, .7, '#ffffff', .8);
        kotak(120, 420, W - 240, 1200, '#f3e6c8'); kotak(120, 420, W - 240, 60, 'rgba(90,60,30,.25)'); kotak(180, 500, W - 360, 1100, '#c9a875'); kotak(180, 500, W - 360, 1100, turun(500, 1600, 'rgba(70,40,20,.42)', 'rgba(70,40,20,.05)'));
        [[60, 1640, 2], [1540, 1640, 2]].forEach(([x, y, s]) => pohon(x, y, s, '#4c9a55')); kotak(0, 1610, W, 330, turun(1610, H, '#8fc46a', '#5f9f4c'));
        for (let i = 0; i < 5; i++) kotak(150 - i * 24, 1596 + i * 26, W - 300 + i * 48, 27, i % 2 ? '#e8dcc2' : '#cfc0a0'); isi(`M440 1726H1160L1360 ${H}H240z`, '#e0d2b2');
      },
      depan(W, H, p, t) {
        bingkai(t, '#5a3d24', '#fff8e4', p[2]); const x = t.slots.map(s => s[0]), kiri = Math.min(...x), kanan = Math.max(...t.slots.map(s => s[0] + s[2]));
        [150, kiri - 74, kanan + 74, W - 150].forEach(a => { kotak(a - 24, 470, 48, 1140, datar(a - 24, a + 24, '#fffaf0', '#e2d2ae')); kotak(a - 36, 456, 72, 26, '#fffaf0', 5); kotak(a - 36, 1586, 72, 28, '#d9c8a2', 5); });
        atap(800, 70, 720, 1560, 330, '#9a4f34'); kotak(90, 398, W - 180, 56, '#fffaf0', 6); kotak(90, 446, W - 180, 12, '#c9b48c'); papan('BULAKSUMUR', 800, 290, 56, '#5a3d24', '#ffe6a8');
      },
    },
    // Aula kayu beratap sirap bertumpuk
    itb: {
      latar(W, H, p) {
        kotak(0, 0, W, H, turun(0, H, campur(p[0], '#0a0f2a', .25), p[0], campur(p[0], p[2], .55))); bintang(W, 620, 80, 6); sinar(150, 170, 200, '#fff3cf', .7); titik(150, 170, 48, '#fff6dd');
        const c = X(); isi('M-20 520L170 330 300 440 520 300 760 470 920 360V700H-20z', campur(p[0], '#0a0f2a', .35)); kotak(56, 470, W - 112, H - 700, '#6b432c'); for (let x = 56; x < W - 56; x += 44) kotak(x, 470, 5, H - 700, '#4f2f1e'); pendar('#ffb84a', 60, () => kotak(90, 500, W - 180, 26, '#ffd98a', 10)); c.globalAlpha = .35; kotak(56, 470, W - 112, H - 700, turun(470, H - 230, '#ffc46a', 'rgba(255,196,106,0)')); c.globalAlpha = 1;
        kotak(0, H - 250, W, 250, turun(H - 250, H, '#3f7a52', '#2a5a48')); isi(`M250 ${H - 250}H650L780 ${H}H120z`, '#c9b79a'); semak(230, H - 236, 3, '#3a7a50'); grup(W, 0, [-1, 1], () => semak(230, H - 236, 8, '#3a7a50'));
      },
      depan(W, H, p, t) {
        bingkai(t, '#2a1a14', '#a8683f', '#ffe0a8', 4);
        [62, W - 62].forEach(x => { kotak(x - 22, 470, 44, H - 760, datar(x - 22, x + 22, '#8a5636', '#5f3822')); kotak(x - 34, H - 330, 68, 90, '#8d8f9c', 6); [0, 1].forEach(i => kotak(x - 34, H - 300 + i * 30, 68, 5, '#6d6f7c')); });
        atap(450, 60, 150, 460, 150, '#5a4038'); atap(450, 190, 330, 700, 140, '#66483c'); atap(450, 316, 540, 900, 150, '#735244'); [[-14, 1], [914, -1]].forEach(([x, s]) => grup(x, 440, [s, 1], () => isi('M0 0q-30-14-26-60 26 40 70 44z', '#4a322a')));
        papan('BANDUNG', 450, 418, 40, '#2a1a14', '#ffe0a8');
        // Rumpun bunga menjuntai di tepi
        const r = rng(9); [[20, 1], [W - 20, -1]].forEach(([x, s]) => { for (let i = 0; i < 30; i++) { const y = 540 + i * 13; bunga(x + s * (r() * 46 * (1 - i / 34)), y, 13 + r() * 9, ['#c67be0', '#e6a0f0', '#a35fd0'][i % 3], '#fff0b0'); } });
      },
    },
    // Atap segitiga, sawah, dan hujan Bogor
    ipb: {
      latar(W, H, p) {
        kotak(0, 0, W, 1300, turun(0, 1200, p[0], campur(p[0], '#ffffff', .6))); const c = X(), r = rng(3); [[160, 130, 1.5], [860, 110, 1.6], [520, 80, 1.1]].forEach(([x, y, s]) => { awan(x, y + 10, s, campur(p[0], '#4a5a7a', .35), .9); awan(x, y, s, '#ffffff', .95); });
        for (let i = 0; i < 90; i++) { const x = r() * W, y = 190 + r() * 1080; garis(`M${x} ${y}l-9 34`, 'rgba(255,255,255,.75)', 5); }
        isi('M-40 1060L200 700 400 960 620 660 860 950 1000 760 1140 960V1300H-40z', campur(p[0], '#4a7a6a', .55)); semak(W, 1040, 6, '#4a9a58');
        isi('M0 1120Q540 1040 1080 1120V1920H0z', '#7cc05a'); for (let i = 0; i < 11; i++) garis(`M540 1080Q${540 + (i - 5) * 90} 1300 ${540 + (i - 5) * 330} 1930`, i % 2 ? '#5fa648' : '#a4d86c', 26); for (let i = 0; i < 40; i++) { const x = 40 + r() * 1000, y = 1540 + r() * 360; garis(`M${x} ${y}q-14-20-20-34M${x} ${y}q0-22 0-44M${x} ${y}q14-20 20-34`, '#3f8a3a', 6); }
      },
      depan(W, H, p, t) {
        const [x, y, w] = [t.slots[0][0], t.slots[0][1], Math.max(...t.slots.map(s => s[0] + s[2])) - t.slots[0][0]], m = x + w / 2, c = X();
        // Atap segitiga besar
        isi(`M${m} 96L${x + w + 120} ${y - 14}H${x - 120}z`, '#8a3f2c'); isi(`M${m} 96L${x + w + 120} ${y - 14}H${m}z`, '#a8523a'); c.globalAlpha = .4; for (let i = 1; i < 8; i++) { const u = i / 8, a = (w / 2 + 120) * u; kotak(m - a, 96 + (y - 110) * u, a * 2, 6, '#5a2418'); } c.globalAlpha = 1; isi(`M${m} 210l110 ${(y - 300)}h-220z`, '#fff0c9'); garis(`M${m} 210V${y - 90}M${m - 70} ${y - 130}h140`, '#8a3f2c', 9); kotak(x - 130, y - 26, w + 260, 24, '#5a2418', 8);
        bingkai(t, '#4a2418', '#fff3d6', p[2], 6); papan('DRAMAGA', m, y - 46, 40, '#2f6f45', '#ffffff');
      },
    },
    // Papan tulis kapur, kampusnya para calon guru
    unj: {
      latar(W, H, p) {
        kotak(0, 0, W, H, '#c98a4a'); for (let y = 0; y < H; y += 46) kotak(0, y, W, 4, 'rgba(90,50,20,.25)'); kotak(34, 34, W - 68, H - 330, p[0], 12); const c = X(), r = rng(11); c.globalAlpha = .1; for (let i = 0; i < 26; i++) grup(r() * W, 60 + r() * (H - 420), [1, .3], () => titik(0, 0, 60 + r() * 130, '#ffffff'), 0); c.globalAlpha = .85;
        const k = ['#ffffff', '#ffe58a', '#ffb3c7', '#a8e6ff'];
        for (let y = 300, i = 0; y < H - 420; y += 118, i++) [68, W - 68].forEach((x, j) => grup(x, y + j * 50, .62, () => garis(['M0-34l10 22 24 3-18 16 5 25-21-13-21 13 5-25-18-16 24-3z', 'M0 30C-60-10-24-44 0-14 24-44 60-10 0 30z', 'M-34 26L0-34l34 60z', 'M-30-20h60v44h-60zM-30-20l30 18 30-18', 'M-30 0a30 30 0 1 0 60 0a30 30 0 1 0-60 0M-10-6v.1M10-6v.1M-12 10q12 10 24 0'][(i * 2 + j) % 5], k[(i + j) % 4], 8), (r() - .5) * .5)); c.globalAlpha = 1;
      },
      depan(W, H, p, t) {
        const c = X(); tepi(26, 26, W - 52, H - 314, 16, '#6b3d20', 34); tepi(26, 26, W - 52, H - 314, 16, '#a8683a', 20);
        // Foto ditempel selotip, dengan garis tepi kapur
        t.slots.forEach(([x, y, w, h], i) => { tepi(x - 9, y - 9, w + 18, h + 18, 4, '#ffffff', 26); c.save(); c.setLineDash([26, 10]); tepi(x - 32, y - 32, w + 64, h + 64, 16, ['#ffe58a', '#ffb3c7', '#a8e6ff'][i % 3], 6); c.restore(); [[x + 20, y - 8, -.5], [x + w - 20, y - 8, .5]].forEach(([a, b, u]) => grup(a, b, 1, () => kotak(-52, -17, 104, 34, 'rgba(255,232,150,.85)'), u)); });
        papan('RAWAMANGUN', 450, 90, 38, 'rgba(0,0,0,0)', '#ffffff');
        // Meja dengan tempat kapur
        kotak(0, H - 296, W, 30, '#8a522c'); kotak(0, H - 270, W, 270, turun(H - 270, H, '#d99a5c', '#b87440')); [['#ffffff', 330], ['#ffb3c7', 410], ['#ffe58a', 490]].forEach(([k, x]) => { kotak(x, H - 314, 66, 18, k, 8); }); kotak(580, H - 336, 110, 40, '#5a3a5c', 6); kotak(580, H - 312, 110, 16, '#fff', 4);
      },
    },
    // Kubah besar di bukit Tembalang
    undip: {
      latar(W, H, p) {
        kotak(0, 0, W, H, turun(0, 1200, p[0], campur(p[0], p[2], .5), p[2])); bintang(W, 360, 50, 7); awan(200, 180, 1.2, '#ffffff', .6); awan(1200, 260, 1.3, '#ffffff', .55); sinar(700, 900, 900, '#fff0c0', .8);
        const b = campur(p[0], '#3a4a8a', .4); isi('M-20 980Q240 740 520 930T1060 860 1420 940V1300H-20z', campur(b, p[2], .35)); isi('M-20 1130Q300 960 700 1100T1420 1060V1400H-20z', campur(b, '#2f7a6a', .5));
        kotak(0, 1300, W, 400, turun(1300, H, '#5fae72', '#3b8a62')); for (let i = 0; i < 5; i++) isi(`M${700 - 250 - i * 14} 1330L${700 - 420 - i * 60} ${H}h26L${700 - 236 - i * 14} 1330zM${700 + 250 + i * 14} 1330L${700 + 420 + i * 60} ${H}h-26L${700 + 236 + i * 14} 1330z`, 'rgba(255,255,255,.18)'); [[70, 1330, 1.5], [1330, 1330, 1.5]].forEach(([x, y, s]) => pohon(x, y, s, '#3f9a62'));
      },
      depan(W, H, p, t) {
        const c = X(), K = '#e8eefc', S = '#2a3f8a', d = new Path2D('M120 1290V840Q120 190 700 170t580 670v450z'); t.slots.forEach(([x, y, w, h]) => d.rect(x, y, w, h)); c.fillStyle = datar(120, 1280, '#aebfec', K, '#ffffff', K, '#9db0e2'); c.fill(d, 'evenodd');
        c.save(); const luar = new Path2D('M120 1290V840Q120 190 700 170t580 670v450z'); t.slots.forEach(([x, y, w, h]) => luar.rect(x, y, w, h)); c.clip(luar, 'evenodd'); for (let i = -5; i < 6; i++) garis(`M700 170Q${700 + i * 118} 330 ${700 + i * 122} 1300`, 'rgba(60,90,180,.38)', 6); [330, 460, 640].forEach(y => garis(`M100 ${y + 110}Q700 ${y - 120} 1300 ${y + 110}`, 'rgba(60,90,180,.38)', 6)); c.restore();
        garis('M120 1290V840Q120 190 700 170t580 670v450', S, 16); kotak(660, 96, 80, 84, K, 12); tepi(660, 96, 80, 84, 12, S, 10); garis('M700 96V36', S, 9); isi('M700 36l84 24-84 26z', p[2]); kotak(70, 1276, W - 140, 44, S, 10); bingkai(t, S, p[2]); papan('TEMBALANG', 700, 392, 50, S, '#ffffff');
      },
    },
    // Bingkai bambu, jembatan lengkung, dan gunung berkabut
    unpad: {
      latar(W, H, p) {
        kotak(0, 0, W, H, turun(0, 1400, p[0], campur(p[0], '#ffffff', .75))); sinar(540, 760, 760, '#fff3cf', .9); awan(170, 190, 1.3, '#ffffff', .9); awan(930, 250, 1.1, '#ffffff', .85);
        [[.35, 640, 260], [.55, 860, 200], [.75, 1080, 150]].forEach(([u, y, h], i) => { isi(`M-20 ${y + 200}Q${180 + i * 90} ${y - h} ${430 + i * 80} ${y + 40}T${860 - i * 60} ${y - h * .5} 1100 ${y + 90}V1920H-20z`, campur(p[0], ['#5f7fb8', '#4a7f8f', '#3f8060'][i], u)); });
        const c = X(); c.globalAlpha = .5; [[200, 1010, 2.2], [860, 960, 2.4]].forEach(([x, y, s]) => awan(x, y, s, '#ffffff', .5)); c.globalAlpha = 1;
        // Jembatan lengkung tua
        const B = '#8d8478', D = '#6b6258', j = new Path2D(); j.rect(-20, 1270, 1120, 260); for (let i = 0; i < 6; i++) { const x = 30 + i * 180; j.moveTo(x, 1530); j.lineTo(x, 1420); j.arc(x + 62, 1400, 62, Math.PI, 0); j.lineTo(x + 124, 1530); j.closePath(); } c.fillStyle = turun(1270, 1530, B, D); c.fill(j, 'evenodd'); kotak(-20, 1256, 1120, 26, '#b0a698', 4); for (let x = 0; x < W; x += 60) kotak(x, 1228, 12, 30, '#b0a698'); kotak(-20, 1222, 1120, 12, '#b0a698', 4); for (let i = 0; i < 6; i++) garis(`M${30 + i * 180} 1420a62 62 0 0 1 124 0`, '#b0a698', 9);
        isi('M-20 1510Q300 1440 560 1520T1100 1490V1920H-20z', turun(1480, H, '#7cc06a', '#4a9358')); const r = rng(8); for (let i = 0; i < 34; i++) bunga(r() * W, 1600 + r() * 300, 12 + r() * 8, ['#ffffff', '#ffd6e4', '#ffe58a'][i % 3], '#ffb52e');
      },
      depan(W, H, p, t) {
        t.slots.forEach(([x, y, w, h]) => { const s = t.slots.length > 1 ? .55 : 1, l = 34 * s, o = 26 * s, n = 44 * s; tepi(x, y, w, h, 4, '#fff8e0', 14); [[x - n, y - o, x + w + n, y - o], [x - n, y + h + o, x + w + n, y + h + o], [x - o, y - n, x - o, y + h + n], [x + w + o, y - n, x + w + o, y + h + n]].forEach(q => bambu(...q, l)); [[x - o, y - o], [x + w + o, y - o], [x - o, y + h + o], [x + w + o, y + h + o]].forEach(([a, b]) => { [-9, 0, 9].forEach(q => garis(`M${a - 26 * s} ${b - 26 * s + q}L${a + 26 * s} ${b + 26 * s + q}`, '#7a4a24', 6 * s)); garis(`M${a + 26 * s} ${b - 26 * s}L${a - 26 * s} ${b + 26 * s}`, '#5a3418', 8 * s); }); });
        papan('JATINANGOR', 540, t.slots[0][1] - 100, 46, '#5a3418', '#ffe6a8'); [[-20, 1], [1100, -1]].forEach(([x, s]) => grup(x, 40, [s, 1], () => { for (let i = 0; i < 9; i++) grup(40 + i * 26, i * 16, 1, () => isi('M0 0q46 30 36 120Q-6 80 0 0z', i % 2 ? '#4f9f4c' : '#7cc05a'), -.5 + i * .12); garis('M0 0Q140 30 270 130', '#8a6428', 9); }));
      },
    },
    // Kertas biru rancangan dengan roda gigi dan kapal
    its: {
      latar(W, H, p) {
        kotak(0, 0, W, H, turun(0, H, campur(p[0], '#ffffff', .1), p[0])); for (let x = 0, i = 0; x <= W; x += 45, i++) kotak(x - 1, 0, i % 4 ? 2 : 4, H, 'rgba(255,255,255,.13)'); for (let y = 0, i = 0; y <= H; y += 45, i++) kotak(0, y - 1, W, i % 4 ? 2 : 4, 'rgba(255,255,255,.13)');
        const c = X(), g = (x, y, R, n, k, l) => { let d = ''; for (let i = 0; i < n; i++) { const a = i * T / n, q = T / n; [[a, R], [a + q * .28, R * 1.2], [a + q * .52, R * 1.2], [a + q * .8, R]].forEach(([u, v], j) => { d += (i + j ? 'L' : 'M') + (x + v * Math.cos(u)).toFixed(1) + ' ' + (y + v * Math.sin(u)).toFixed(1); }); } garis(d + 'z', k, l); garis(`M${x - R * .5} ${y}a${R * .5} ${R * .5} 0 1 0 ${R} 0a${R * .5} ${R * .5} 0 1 0 ${-R} 0M${x - R * 1.5} ${y}H${x + R * 1.5}M${x} ${y - R * 1.5}V${y + R * 1.5}`, k, l * .5); };
        c.globalAlpha = .7; for (let y = 330, i = 0; y < H - 300; y += 430, i++) g(i % 2 ? 860 : 40, y, 88, 14, '#cfe8ff', 6); c.globalAlpha = 1;
        // Laut dan kapal di dasar gambar
        [[0, '#5fb8e6'], [44, '#3b94cf'], [92, '#2a74b4']].forEach(([d, k], i) => { let s = `M-20 ${H - 190 + d}`; for (let x = -20 + i * 20; x < W + 80; x += 90) s += `q22-26 45 0t45 0`; isi(s + `V${H}H-20z`, k); });
      },
      depan(W, H, p, t) {
        t.slots.forEach(([x, y, w, h], i) => { const c = X(); tepi(x - 10, y - 10, w + 20, h + 20, 10, '#0d2348', 40); tepi(x - 10, y - 10, w + 20, h + 20, 10, '#ffffff', 26); tepi(x - 2, y - 2, w + 4, h + 4, 6, p[2], 8); [[x - 10, y - 10], [x + w + 10, y - 10], [x - 10, y + h + 10], [x + w + 10, y + h + 10]].forEach(([a, b]) => { titik(a, b, 20, '#0d2348'); titik(a, b, 14, '#c9d6ea'); grup(a, b, 1, () => kotak(-10, -2, 20, 5, '#5a6a88'), .7); });
          c.globalAlpha = .9; garis(`M${x} ${y - 46}H${x + w}M${x} ${y - 56}v20M${x + w} ${y - 56}v20`, '#cfe8ff', 4); c.globalAlpha = 1; });
        papan('SUKOLILO', 450, 128, 46, '#0d2348', '#ffffff');
      },
    },
    // Kartu mahasiswa raksasa. Tulisan judulnya bisa diganti nama kampus apa saja
    ktm: {
      latar(W, H, p) {
        kotak(0, 0, W, H, p[0]); const c = X(), r = rng(7); c.globalAlpha = .5; for (let y = 60, j = 0; y < H; y += 150, j++) for (let x = j % 2 ? 40 : 130; x < W; x += 180) grup(x, y, .8, () => garis(['M-34 0L0-18 34 0 0 18zM-18 10v20q18 12 36 0V10', 'M-28-22h56v46h-56zM-28-8h56', 'M-30 22L16-24l14 14-46 46-18 4z', 'M0-34l10 22 24 3-18 16 5 25-21-13-21 13 5-25-18-16 24-3z'][(x + j) % 4 | 0] || 'M-20 0h40', '#ffffff', 8), (r() - .5) * .6); c.globalAlpha = 1;
        isi('M560-20h110l70 260h-90zM840-20H730l-70 260h90z', p[2]); isi('M560-20h26l80 260h-16zM840-20h-26l-80 260h16z', campur(p[2], '#ffffff', .4)); kotak(640, 210, 120, 70, '#c9d0dc', 14); kotak(655, 250, 90, 70, '#8f98aa', 12);
        kotak(76, 308, W - 152, 1290, 'rgba(20,14,40,.28)', 60); kotak(70, 292, W - 140, 1290, '#ffffff', 60);
        c.save(); bulat(70, 292, W - 140, 1290, 60); c.clip(); kotak(70, 292, W - 140, 330, p[2]); c.globalAlpha = .16; for (let i = 0; i < 9; i++) tepi(900 + i * 46 - 400, 330 - i * 46, 300 + i * 92, 300 + i * 92, 150 + i * 46, '#ffffff', 14); c.globalAlpha = 1; kotak(70, 622, W - 140, 16, campur(p[2], '#ffffff', .5)); kotak(70, 1470, W - 140, 120, p[2]); c.restore(); kotak(610, 316, 180, 34, p[0], 17);
      },
      depan(W, H, p, t) {
        const [x, y, w, h] = t.area || t.slots[0]; t.slots.forEach(([a, b, l, m]) => { tepi(a, b, l, m, 16, campur(p[2], '#120818', .3), 14); tepi(a + 3, b + 3, l - 6, m - 6, 14, '#ffffff', 6); });
        teks('KARTU TANDA MAHASISWA', 700, 392, 42, 'jalanan', '#ffffff'); const q = x + w + 56;
        [['NAMA', 'Anak Rajin'], ['JURUSAN', 'Ilmu Berpose'], ['ANGKATAN', 'Paling Kompak'], ['HOBI', 'Titip Absen'], ['STATUS', 'Lapar']].forEach(([a, b], i) => { teks(a, q, y + 34 + i * 106, 28, 'jalanan', campur(p[2], '#ffffff', .15), 0, 'left'); teks(b, q, y + 82 + i * 106, 44, 'bersih', '#2a2030', 0, 'left'); kotak(q, y + 114 + i * 106, 400, 4, '#e2dfe8'); });
        const r = rng(12); for (let a = q; a < q + 390;) { const l = 4 + r() * 10; kotak(a, y + h - 96, l, 96, '#2a2030'); a += l + 5 + r() * 8; }
      },
    },
    // Papan bunga ucapan wisuda
    wisuda: {
      latar(W, H, p) {
        kotak(0, 0, W, H, turun(0, 1500, p[0], campur(p[0], '#ffffff', .55))); const c = X(), r = rng(16); c.globalAlpha = .22; for (let i = 0; i < 16; i++) { const u = i * T / 16; isi(`M540 700L${540 + 1800 * Math.cos(u)} ${700 + 1800 * Math.sin(u)}L${540 + 1800 * Math.cos(u + .2)} ${700 + 1800 * Math.sin(u + .2)}z`, '#ffffff'); } c.globalAlpha = 1;
        for (let i = 0; i < 130; i++) grup(r() * W, r() * 1500, 1, () => kotak(-11, -6, 22, 11, ['#ff6a6a', '#ffd24a', '#49b8d8', '#7ed08a', '#ffffff'][i % 5], 3), r() * T);
        kotak(0, 1500, W, 420, turun(1500, H, '#8fce6e', '#5aa352')); [210, 870].forEach(x => { kotak(x - 18, 1400, 36, 360, '#9a6236', 6); garis(`M${x} 1560L${x + (x < 540 ? -70 : 70)} 1770`, '#7a4a28', 22); }); semak(W, 1900, 5, '#4a9c55');
        kotak(70, 150, W - 140, 1370, p[2], 60);
      },
      depan(W, H, p, t) {
        const c = X(), r = rng(21), K = [['#ffffff', '#ffd24a'], ['#ffd24a', '#c9702f'], [campur(p[2], '#ffffff', .5), '#ffffff']]; bingkai(t, campur(p[2], '#120818', .4), '#ffd98a');
        const taruh = (x, y, i) => bunga(x, y, 27 + r() * 12, ...K[i % 3]); let i = 0; for (let x = 78; x < W - 60; x += 42) { taruh(x, 148 + r() * 14, i); taruh(x, 1518 + r() * 14, i++); } for (let y = 190; y < 1500; y += 42) { taruh(72 + r() * 14, y, i); taruh(W - 72 - r() * 14, y, i++); }
        [[78, 150], [W - 78, 150], [78, 1516], [W - 78, 1516]].forEach(([x, y]) => { for (let j = 0; j < 6; j++) { const u = j * T / 6; isi(`M${x} ${y}q${70 * Math.cos(u - .3)} ${70 * Math.sin(u - .3)} ${120 * Math.cos(u)} ${120 * Math.sin(u)}q${-40 * Math.cos(u + .5)} ${-40 * Math.sin(u + .5)} ${-120 * Math.cos(u)} ${-120 * Math.sin(u)}z`, '#3f8f4c'); } bunga(x, y, 64, '#ffffff', '#ffd24a'); });
        teks('SELAMAT DAN SUKSES', 540, 250, 44, 'jalanan', '#ffffff'); teks('atas perjuangan skripsinya', 540, 318, 52, 'tangan', '#ffe9a8');
      },
    },
  });

  // Huruf varsity seperti di jaket kampus
  JP.gayaTeks.varsity = (t, x, y, z, p) => { const c = X(), h = [...t], l = h.map(q => c.measureText(q).width + z * .05), w = l.reduce((a, b) => a + b, 0), taruh = f => { let a = x - w / 2; h.forEach((q, i) => { const u = (a + l[i] / 2 - x) / (w / 2 || 1); c.save(); c.translate(a + l[i] / 2, y + u * u * z * .13); c.rotate(u * .07); f(q); c.restore(); a += l[i]; }); }; taruh(q => lapisTeks(q, 0, 0, ['#2a2030', z * .42, 0, z * .08])); taruh(q => lapisTeks(q, 0, 0, ['#2a2030', z * .42])); taruh(q => lapisTeks(q, 0, 0, ['#ffffff', z * .3])); taruh(q => lapisTeks(q, 0, 0, ['#2a2030', z * .1], [p[1]])); };
})();

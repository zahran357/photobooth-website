// TEMPLATE GEN Z. Cara kerjanya sama dengan js/kota.js: 'latar' digambar di belakang foto, 'depan' di depannya.
// Semua bingkai, nama, dan tampilannya karangan sendiri. p = [warna dasar, warna tulisan, warna aksen]
(function () {
  const { isi, garis, kotak, tepi, titik, turun, datar, sinar, grup, pendar, campur, rng, lapisTeks } = JP.alatKota, T = Math.PI * 2, X = () => JP.alatKota.c(), G = '#1d1722';
  const teks = (t, x, y, s, font, k, rata = 'center', r = 0) => grup(x, y, 1, () => { const c = X(); JP.setFont(c, font, s); c.textAlign = rata; c.textBaseline = 'middle'; c.fillStyle = k; c.fillText(t, 0, 0); }, r);
  const paragraf = (t, x, y, w, s, font, k, jarak = 1.3, maks = 99) => { const c = X(); c.save(); JP.setFont(c, font, s); c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = k; let b = '', n = 0; for (const q of [...t.split(' '), null]) { if (q !== null && c.measureText(b + q).width < w) { b += q + ' '; continue; } if (n < maks) c.fillText(b.trim(), x, y + n++ * s * jarak); b = q + ' '; } c.restore(); return y + n * s * jarak; };
  const batang = (x, y, w, h, k, s = 5) => { const r = rng(s); for (let a = x; a < x + w - 12;) { const l = 3 + Math.floor(r() * 4) * 3; kotak(a, y, l, h, k); a += l + 4 + Math.floor(r() * 3) * 3; } };
  const area = t => { const s = t.slots, x = Math.min(...s.map(q => q[0])), y = Math.min(...s.map(q => q[1])); return [x, y, Math.max(...s.map(q => q[0] + q[2])) - x, Math.max(...s.map(q => q[1] + q[3])) - y]; };
  const bayang = (x, y, w, h, r = 0, d = 14, k = 'rgba(20,10,30,.28)') => kotak(x + d, y + d, w, h, k, r);
  const selotip = (x, y, w, r, k) => grup(x, y, 1, () => { const c = X(); c.globalAlpha = .86; isi(`M${-w / 2} -23L${w / 2} -23l-8 11 8 12-8 11 8 12H${-w / 2}l8-11-8-12 8-11z`, k); c.globalAlpha = .35; for (let i = -w / 2 + 16; i < w / 2 - 10; i += 26) kotak(i, -23, 10, 46, '#fff'); c.globalAlpha = 1; }, r);
  const hati = (x, y, s, k, r = 0) => grup(x, y, s / 100, () => isi('M0 40Q-62-4-40-36-18-54 0-22 18-54 40-36 62-4 0 40z', k), r);
  const kelip = (x, y, s, k) => grup(x, y, s / 100, () => isi('M0-50Q6-6 50 0 6 6 0 50-6 6-50 0-6-6 0-50z', k));
  const pelangi = (x0, y0, x1, y1) => { const g = X().createLinearGradient(x0, y0, x1, y1); ['#ffc4e8', '#c9d0ff', '#b8fbff', '#e4ffc9', '#fff3b8', '#ffc9d9', '#d8c4ff', '#b8f4ff'].forEach((k, i) => g.addColorStop(i / 7, k)); return g; };

  Object.assign(JP.kota, {
    // Halaman depan koran
    koran: {
      latar(W, H, p) {
        kotak(0, 0, W, H, campur(p[0], '#3a2a1a', .22)); kotak(26, 26, W - 52, H - 52, p[0]); const r = rng(4), c = X(); c.globalAlpha = .1; for (let i = 0; i < 900; i++) kotak(r() * W, r() * H, 2 + r() * 4, 2 + r() * 3, r() > .5 ? '#5a4630' : '#fff'); c.globalAlpha = 1;
        const I = p[1]; teks('EDISI PALING VIRAL', 90, 84, 28, 'mesin', I, 'left'); teks('Rp0, gratis selamanya', W - 90, 84, 28, 'mesin', I, 'right'); teks('Harian Cekrek', W / 2, 188, 168, 'koran', I);
        kotak(80, 290, W - 160, 5, I); kotak(80, 366, W - 160, 5, I); teks('No. 01', 96, 330, 30, 'mesin', I, 'left'); teks('Terpercaya, kadang', W - 96, 330, 30, 'mesin', I, 'right');
        teks('Warga sekitar mengaku silau sejak foto ini terbit', W / 2, 588, 50, 'anggun', I);
      },
      depan(W, H, p, t) {
        const I = p[1], [x, y, w, h] = area(t), a = x + w + 44, l = W - 90 - a; t.slots.forEach(q => tepi(...q, 0, I, 6)); kotak(a - 24, y, 3, h, I);
        teks('EKSKLUSIF', a, y + 24, 44, 'koran', p[2], 'left'); const n = paragraf('Seorang anak muda dan gengnya bikin heboh setelah hasil fotonya beredar di grup keluarga. Menurut saksi mata, posenya tidak direncanakan sama sekali, tetapi tetap kece dari segala arah.', a, y + 82, l, 27, 'mesin', I, 1.32);
        kotak(a, n + 6, l, 118, I); teks('"Aku cuma', a + l / 2, n + 45, 40, 'anggun', p[0]); teks('lewat, kok."', a + l / 2, n + 90, 40, 'anggun', p[0]); paragraf('Tante sebelah langsung minta file aslinya lalu menjadikannya foto profil.', a, n + 160, l, 27, 'mesin', I, 1.32);
        const b = y + h + 34; teks('Foto diambil tanpa filter. Bohong, ada filternya.', x, b, 30, 'anggun', I, 'left'); kotak(80, b + 34, W - 160, 5, I);
        const u = (W - 200) / 3; [['CUACA', 'Hari ini cerah, tapi kamu lebih cerah.'], ['DICARI', 'Teman yang balas chat di bawah tiga jam.'], ['ZODIAK', 'Besok ada yang ngajak foto. Gas.']].forEach(([j, s], i) => { const q = 90 + i * (u + 10); if (i) kotak(q - 7, b + 56, 3, 150, I); if (i === 1) kotak(q, b + 58, u - 6, 146, p[2]); teks(j, q + 14, b + 88, 44, 'koran', i === 1 ? '#ffffff' : I, 'left'); paragraf(s, q + 14, b + 132, u - 30, 29, 'mesin', i === 1 ? '#ffffff' : I, 1.25); });
      },
    },
    // Layar belakang kamera saku
    digicam: {
      latar(W, H, p) {
        kotak(0, 0, W, H, turun(0, H, campur(p[0], '#ffffff', .35), p[0], campur(p[0], p[2], .5))); const c = X(); c.globalAlpha = .45; for (let x = 0; x < W; x += 70) kotak(x, 0, 3, H, '#fff'); for (let y = 0; y < H; y += 70) kotak(0, y, W, 3, '#fff'); c.globalAlpha = 1;
        sinar(200, 200, 460, '#ffffff', .8); sinar(1250, 1500, 520, '#ffffff', .7); const r = rng(7); for (let i = 0; i < 26; i++) kelip(r() * W, r() * H, 26 + r() * 60, '#fff');
        const B = p[2]; garis('M1290 420Q1400 200 1250 90', G, 26); garis('M1290 420Q1400 200 1250 90', '#fff', 12);
        kotak(230, 226, 190, 60, G, 20); kotak(242, 236, 166, 50, '#e6eaf4', 14); kotak(930, 214, 150, 70, G, 24); kotak(942, 226, 126, 58, '#c8ff3d', 18);
        bayang(70, 270, 1260, 1010, 110, 22); kotak(70, 270, 1260, 1010, G, 110); kotak(84, 284, 1232, 982, turun(284, 1266, campur(B, '#ffffff', .55), B, campur(B, '#2a1040', .18)), 98); garis('M170 306H1230', 'rgba(255,255,255,.75)', 10);
        const L = 1190; kotak(L - 66, 366, 132, 62, G, 30); teks('W', L - 30, 398, 36, 'piksel', '#fff'); teks('T', L + 30, 398, 36, 'piksel', '#fff'); [[0, 540, 'MENU'], [0, 1010, 'PLAY']].forEach(([, y, s]) => { kotak(L - 62, y - 34, 124, 60, G, 28); kotak(L - 55, y - 28, 110, 46, '#f4f6fb', 22); teks(s, L, y - 4, 28, 'piksel', G); });
        titik(L, 760, 92, G); titik(L, 760, 84, '#e6eaf4'); titik(L, 760, 40, G); titik(L, 760, 33, '#ff4f9a'); [0, 1, 2, 3].forEach(i => grup(L, 760, 1, () => isi('M-13-52L0-70 13-52z', G), i * T / 4)); [0, 1, 2].forEach(i => titik(L - 34 + i * 34, 1130, 9, 'rgba(40,20,60,.5)'));
      },
      depan(W, H, p, t) {
        const [x, y, w, h] = area(t); tepi(x - 22, y - 22, w + 44, h + 44, 26, G, 34); tepi(x - 40, y - 40, w + 80, h + 80, 34, 'rgba(255,255,255,.7)', 5);
        const c = X(); c.save(); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 8; titik(x + 44, y + 46, 15, '#ff2f4f'); kotak(x, y, w, 110, turun(y, y + 110, 'rgba(10,5,20,.5)', 'rgba(10,5,20,0)')); kotak(x, y + h - 120, w, 120, turun(y + h - 120, y + h, 'rgba(10,5,20,0)', 'rgba(10,5,20,.6)')); titik(x + 44, y + 46, 15, '#ff2f4f'); teks('REC', x + 72, y + 48, 44, 'piksel', '#fff', 'left'); teks('5.0M  AUTO', x + w - 116, y + 48, 40, 'piksel', '#fff', 'right'); c.restore();
        tepi(x + w - 96, y + 30, 62, 32, 5, '#fff', 5); [0, 1, 2].forEach(i => kotak(x + w - 88 + i * 16, y + 38, 12, 16, '#c8ff3d')); kotak(x + w - 33, y + 40, 7, 12, '#fff');
        [[x + 30, y + 92, 1, 1], [x + w - 30, y + 92, -1, 1], [x + 30, y + h - 30, 1, -1], [x + w - 30, y + h - 30, -1, -1]].forEach(([a, b, s, u]) => garis(`M${a} ${b + 54 * u}V${b}H${a + 54 * s}`, 'rgba(255,255,255,.95)', 6));
      },
    },
    // Tiket konser dengan panggung di belakangnya
    konser: {
      latar(W, H, p) {
        kotak(0, 0, W, H, turun(0, H, campur(p[0], '#000000', .3), p[0], p[2])); [[80, -.32, '#5ff0ff'], [300, -.1, p[2]], [600, .1, '#ffe15a'], [820, .32, '#c8ff3d']].forEach(([x, r, k]) => grup(x, -20, 1, () => { const c = X(); c.globalAlpha = .42; isi(`M-14 0L-190 ${H}H190L14 0z`, turun(0, H * .8, k, 'rgba(0,0,0,0)')); c.globalAlpha = 1; }, r));
        const r = rng(8); for (let i = 0; i < 70; i++) grup(r() * W, r() * H * .8, 1, () => kotak(-8, -4, 16, 8, ['#ffe15a', '#5ff0ff', '#ff6fb5', '#c8ff3d'][i % 4]), r() * T);
        for (let j = 0; j < 2; j++) for (let i = 0; i < 13; i++) { const x = i * 76 + j * 34 - 20 + r() * 18, y = H - 120 + j * 60 + r() * 26, k = j ? '#0a0614' : '#170e2a'; titik(x, y, 32, k); kotak(x - 48, y + 24, 96, 200, k, 40); if (r() > .4) { garis(`M${x + 34} ${y + 50}L${x + 44} ${y - 70}`, k, 20); hati(x + 46, y - 96, 46, ['#ff5fae', '#5ff0ff', '#ffe15a'][i % 3], .2); } }
      },
      depan(W, H, p, t) {
        // Kertas tiket digambar di sekeliling foto, dengan lubang sobekan di antara foto
        const c = X(), [x, y, w, h] = area(t), K = '#fff8ea', a = 60, b = W - 60, atas = 70, bawah = y + h + 230, sela = JP.alatKota.selaBaris(t), sobek = [y - 34, ...sela, y + h + 34];
        c.save(); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 30 * c.getTransform().a; c.beginPath(); c.moveTo(a + 34, atas); c.lineTo(b - 34, atas); c.arc(b, atas, 34, Math.PI, Math.PI / 2, true); sobek.forEach(q => { c.lineTo(b, q - 24); c.arc(b, q, 24, -Math.PI / 2, Math.PI / 2, true); }); c.lineTo(b, bawah - 34); c.arc(b, bawah, 34, -Math.PI / 2, Math.PI, true); c.lineTo(a + 34, bawah); c.arc(a, bawah, 34, 0, -Math.PI / 2, true); [...sobek].reverse().forEach(q => { c.lineTo(a, q + 24); c.arc(a, q, 24, Math.PI / 2, -Math.PI / 2, true); }); c.lineTo(a, atas + 34); c.arc(a, atas, 34, Math.PI / 2, 0, true); c.closePath(); t.slots.forEach(([q, u, l, z]) => c.rect(q, u, l, z)); c.fillStyle = K; c.fill('evenodd'); c.restore();
        c.save(); c.setLineDash([14, 14]); sobek.forEach(q => garis(`M${a + 40} ${q}H${b - 40}`, 'rgba(40,20,60,.45)', 5)); c.restore(); t.slots.forEach(q => tepi(...q, 6, G, 8));
        kotak(a + 40, atas + 34, b - a - 80, 58, G, 8); teks('TIKET MASUK', a + 64, atas + 65, 34, 'jalanan', K, 'left'); teks('VIP', b - 64, atas + 65, 38, 'jalanan', '#c8ff3d', 'right');
        [['GERBANG', 'KITA'], ['BARIS', 'DEPAN'], ['KURSI', 'BESTIE']].forEach(([j, s], i) => { const q = a + 130 + i * 260; teks(j, q, y - 112, 24, 'mesin', G); teks(s, q, y - 76, 40, 'jalanan', p[2]); });
        [[a + 34, -1], [b - 34, 1]].forEach(([q, s]) => t.slots.filter(v => v[0] === x).forEach((v, i) => teks(`BERLAKU SELAMANYA  0${i + 1}`, q, v[1] + v[3] / 2, 25, 'mesin', G, 'center', s * Math.PI / 2)));
        batang(a + 60, y + h + 70, 430, 96, G, 3); kotak(b - 260, y + h + 62, 200, 108, p[2], 12); teks('KONSER', b - 160, y + h + 94, 32, 'jalanan', '#fff'); teks('KITA', b - 160, y + h + 137, 44, 'jalanan', '#fff');
      },
    },
    // Kartu foto dengan pinggiran hologram dan pelindung plastik
    photocard: {
      latar(W, H, p) {
        kotak(0, 0, W, H, '#ffffff'); const c = X(); c.globalAlpha = .55; for (let x = 0; x < W; x += 140) kotak(x, 0, 70, H, p[0]); for (let y = 0; y < H; y += 140) kotak(0, y, W, 70, p[0]); c.globalAlpha = 1;
        const r = rng(5); for (let i = 0; i < 26; i++) { const x = r() * W, y = r() * H; i % 2 ? hati(x, y, 50 + r() * 50, i % 4 > 1 ? '#fff' : p[2], r() - .5) : kelip(x, y, 60 + r() * 50, '#fff'); }
        for (let i = 0; i < 34; i++) { const u = i / 33, x = 60 + u * 1280, y = 90 + Math.sin(u * Math.PI) * 120; titik(x, y, 21, '#fff'); titik(x, y, 17, [p[2], '#fff3b8', '#b8f4ff', '#ffc4e8'][i % 4]); titik(x - 5, y - 6, 5, '#fff'); }
      },
      depan(W, H, p, t) {
        const [x, y, w, h] = area(t), c = X(), l = 46; c.save(); c.beginPath(); c.rect(x - 130, y - 130, w + 260, h + 280); t.slots.forEach(q => c.rect(...q)); c.clip('evenodd');
        bayang(x - 92, y - 92, w + 184, h + 236, 34, 18); kotak(x - 92, y - 92, w + 184, h + 236, 'rgba(255,255,255,.62)', 34); tepi(x - 92, y - 92, w + 184, h + 236, 34, G, 7); tepi(x - 80, y - 80, w + 160, h + 212, 26, 'rgba(255,255,255,.95)', 6); kotak(x - l, y - l, w + l * 2, h + l * 2 + 74, pelangi(x - l, y, x + w + l, y + h), 26); tepi(x - l, y - l, w + l * 2, h + l * 2 + 74, 26, G, 6); c.restore();
        isi(`M${W / 2 - 80} ${y - 95}h160q-14 46-80 46t-80-46z`, campur(p[0], '#ffffff', .5)); garis(`M${W / 2 - 80} ${y - 92}q14 46 80 46t80-46`, G, 7); t.slots.forEach(q => tepi(...q, 18, G, 6));
        teks('KARTU LANGKA', x - 14, y + h + 56, 38, 'jalanan', G, 'left'); teks('No. 001', x + w + 14, y + h + 56, 38, 'jalanan', G, 'right');
        c.save(); c.globalAlpha = .32; c.beginPath(); c.rect(x - 86, y - 86, w + 172, h + 224); c.clip(); isi(`M${x - 60} ${y + h * .5}L${x + w * .6} ${y - 90}h110L${x - 60} ${y + h * .72}z`, '#fff'); isi(`M${x - 60} ${y + h * .8}L${x + w * .95} ${y - 90}h40L${x - 60} ${y + h * .88}z`, '#fff'); c.restore();
      },
    },
    // Pemutar musik
    playlist: {
      latar(W, H, p) {
        kotak(0, 0, W, H, turun(0, H, p[0], campur(p[0], p[2], .6), campur(p[2], '#120a1c', .55))); sinar(120, 300, 620, p[2], .8); sinar(1000, 900, 620, campur(p[2], '#ffe15a', .5), .6); sinar(200, 1600, 560, campur(p[0], '#5ff0ff', .5), .6);
        garis('M70 122l26 24 26-24', p[1], 9); teks('SEDANG DIPUTAR', W / 2, 112, 30, 'bersih', p[1]); teks('Playlist: Jangan Diganggu', W / 2, 156, 36, 'bersih', p[1]); [0, 1, 2].forEach(i => titik(W - 94, 112 + i * 24, 7, p[1]));
      },
      depan(W, H, p, t) {
        const [x, y, w, h] = area(t), b = y + h, I = p[1], c = X(); t.slots.forEach(q => tepi(...q, t.radius, 'rgba(255,255,255,.85)', 7)); hati(x + w - 44, b + 122, 92, '#ff4f9a'); hati(x + 44, b + 122, 92, 'rgba(255,255,255,.35)');
        const g = b + 268; kotak(x, g, w, 12, 'rgba(255,255,255,.35)', 6); kotak(x, g, w * .62, 12, I, 6); titik(x + w * .62, g + 6, 20, I); teks('2:12', x, g + 52, 30, 'bersih', I, 'left'); teks('3:33', x + w, g + 52, 30, 'bersih', I, 'right');
        const m = g + 160; titik(W / 2, m, 78, I); kotak(W / 2 - 28, m - 34, 20, 68, p[0], 5); kotak(W / 2 + 8, m - 34, 20, 68, p[0], 5); [-1, 1].forEach(s => grup(W / 2 + s * 190, m, [s, 1], () => { isi('M-34-32L22 0-34 32z', I); kotak(24, -32, 11, 64, I, 4); })); garis(`M${x + 6} ${m - 18}h28l34 36h26M${x + 6} ${m + 18}h28l34-36h26`, I, 8); garis(`M${x + w - 90} ${m + 6}v-24h84v36h-60`, I, 8);
        const v = m + 122; c.save(); kotak(x - 30, v, w + 60, H - v - 60, 'rgba(0,0,0,.28)', 34); teks('LIRIK', x + 10, v + 46, 28, 'bersih', I, 'left'); c.globalAlpha = .55; c.restore(); teks('Foto dulu, mikirnya nanti', x + 10, v + 96, 46, 'bersih', '#c8ff3d', 'left'); if (H - v > 230) { c.globalAlpha = .6; teks('Kita simpan yang lucu-lucu', x + 10, v + 154, 40, 'bersih', I, 'left'); c.globalAlpha = 1; }
      },
    },
    // Struk belanja di atas meja kotak-kotak
    struk: {
      latar(W, H, p) {
        kotak(0, 0, W, H, p[0]); for (let y = 0, j = 0; y < H; y += 90, j++) for (let x = j % 2 ? 90 : 0; x < W; x += 180) kotak(x, y, 90, 90, p[2]);
        const zig = (y, s) => { let d = ''; for (let x = 70; x < 830; x += 38) d += `l19 ${s * 24}l19 ${-s * 24}`; return d; }, jalur = `M70 74${zig(74, -1)}V${H - 74}${zig(0, 1).replace(/l19/g, 'l-19')}z`; kotak(86, 74, 760, H - 140, 'rgba(20,10,30,.3)'); isi(jalur, '#fffdf6');
        isi(`M70 74h26V${H - 74}H70z`, datar(70, 96, 'rgba(90,70,50,.16)', 'rgba(90,70,50,0)')); teks('Jl. Kenangan No. 1, buka kalau lagi mood', W / 2, 268, 27, 'mesin', G);
      },
      depan(W, H, p, t) {
        const [x, y, w, h] = area(t), c = X(), putus = q => { c.save(); c.setLineDash([12, 10]); garis(`M${x} ${q}H${x + w}`, G, 4); c.restore(); }, brs = (a, b, q, s = 30, k = G) => { teks(a, x, q, s, 'mesin', k, 'left'); teks(b, x + w, q, s, 'mesin', k, 'right'); };
        putus(y - 78); brs('MEJA 07', 'KASIR: AKU', y - 42); t.slots.forEach(q => tepi(...q, 0, G, 5));
        const item = [['1x Foto blur tapi lucu', 'Rp0'], ['2x Ketawa sampai nangis', 'Rp0'], ['1x Gaya andalan', 'Rp0'], ['1x Wacana liburan', 'BATAL'], ['3x Bilang satu lagi', 'Rp0']], v = [...new Set(t.slots.map(s => s[1]))]; v.slice(1).forEach((q, i) => brs(...item[i], q - 45, 32));
        const b = y + h; brs(...item[4], b + 46, 32); putus(b + 84); brs('TOTAL', 'SERU BANGET', b + 130, 44, p[1]); brs('Dibayar pakai', 'SENYUM', b + 178); batang(x + 60, b + 212, w - 120, 78, G, 9);
      },
    },
    // Obrolan grup
    chat: {
      latar(W, H, p) {
        kotak(0, 0, W, H, p[0]); const r = rng(3), c = X(); c.globalAlpha = .16; for (let y = 230, j = 0; y < H; y += 120, j++) for (let x = j % 2 ? 60 : 130; x < W; x += 150) { const q = (x + j) % 4; q < 1 ? hati(x, y, 56, G, r() - .5) : q < 2 ? kelip(x, y, 60, G) : q < 3 ? tepi(x - 20, y - 16, 44, 34, 8, G, 6) : garis(`M${x - 24} ${y}q12-20 24 0t24 0`, G, 7); } c.globalAlpha = 1;
      },
      depan(W, H, p, t) {
        const [x, y, w, h] = area(t), c = X(); kotak(0, 0, W, 210, p[2]); kotak(0, 206, W, 7, G); garis('M74 110l-28 28 28 28', '#fff', 10); [['#ffd43d', 150], ['#c8ff3d', 196]].forEach(([k, q]) => { titik(q, 138, 47, G); titik(q, 138, 41, k); titik(q - 13, 130, 5, G); titik(q + 13, 130, 5, G); garis(`M${q - 14} 148q14 14 28 0`, G, 5); });
        teks('kamu, aku, dan 3 lainnya', 268, 172, 30, 'bersih', '#ffffff', 'left'); [0, 1, 2].forEach(i => titik(W - 60, 116 + i * 22, 6, '#fff'));
        const balon = (a, b, l, z, k, s) => { kotak(a + 7, b + 9, l, z, 'rgba(20,10,30,.2)', 34); kotak(a, b, l, z, k, 34); isi(s > 0 ? `M${a + l - 40} ${b + z - 30}h44q-2 24 16 36-40 0-60-22z` : `M${a + 40} ${b + z - 30}h-44q2 24-16 36 40 0 60-22z`, k); };
        balon(48, 326, 560, 92, '#ffffff', -1); teks('woi jadi kumpul gak sih', 84, 374, 41, 'bersih', G, 'left');
        c.save(); c.beginPath(); c.rect(0, 0, W, H); t.slots.forEach(q => c.rect(...q)); c.clip('evenodd'); balon(x - 26, y - 26, w + 52, h + 106, '#c8ff3d', 1); c.restore(); teks('buktinya nih', x + 8, y + h + 42, 40, 'bersih', G, 'left'); teks('23.59', x + w - 66, y + h + 44, 28, 'bersih', '#4f6a1c', 'right'); garis(`M${x + w - 52} ${y + h + 44}l10 11 20-24M${x + w - 28} ${y + h + 54}l20-24`, '#3d6bff', 6);
        const b = y + h + 112; balon(48, b, 620, 92, '#ffffff', -1); teks('cakep semua, jadiin foto profil', 84, b + 47, 38, 'bersih', G, 'left');
        kotak(0, H - 142, W, 142, '#ffffff'); kotak(0, H - 146, W, 6, G); tepi(40, H - 112, W - 200, 84, 42, '#c9c2d2', 5); teks('Ketik pesan...', 84, H - 68, 36, 'bersih', '#8b8296', 'left'); titik(W - 88, H - 70, 46, p[2]); isi(`M${W - 106} ${H - 94}l46 24-46 24 8-24z`, '#fff');
      },
    },
    // Kotak kejutan berisi empat kapsul
    gacha: {
      latar(W, H, p) {
        kotak(0, 0, W, H, p[0]); const c = X(); c.save(); c.translate(W / 2, 760); for (let i = 0; i < 24; i += 2) isi(`M0 0L${2400 * Math.cos(i * T / 24)} ${2400 * Math.sin(i * T / 24)}L${2400 * Math.cos((i + 1) * T / 24)} ${2400 * Math.sin((i + 1) * T / 24)}z`, campur(p[0], '#ffffff', .28)); c.restore();
        bayang(50, 290, W - 100, H - 386, 60, 16); kotak(50, 290, W - 100, H - 386, G, 60); kotak(64, 304, W - 128, H - 414, p[2], 48); kotak(100, 340, W - 200, 1308, campur(p[2], '#ffffff', .82), 34); garis(`M130 322H${W - 130}`, 'rgba(255,255,255,.6)', 9);
      },
      depan(W, H, p, t) {
        const [x, y, w, h] = area(t), n = t.slots.length, L = [['BIASA', 1, '#a9f0ff'], ['LANGKA', 2, '#c8ff3d'], ['SUPER LANGKA', 3, '#ffd43d'], ['RAHASIA', 4, '#ff8fc6']]; t.slots.forEach(([a, b, l, z], i) => {
          const [nama, s, k] = L[i === n - 1 ? 3 : i % 3]; tepi(a, b, l, z, 40, G, 22); tepi(a, b, l, z, 40, k, 10); const c = X(); c.globalAlpha = .5; garis(`M${a + 34} ${b + 110}q4-66 70-76`, '#fff', 14); c.globalAlpha = 1; const u = Math.min(1, l / 520); grup(a + l / 2, b + z - 4, u, () => { JP.setFont(c, 'jalanan', 38); const q = c.measureText(nama).width + s * 34 + 74; kotak(-q / 2 + 5, -30, q, 74, G, 20); kotak(-q / 2, -36, q, 74, G, 20); kotak(-q / 2 + 6, -30, q - 12, 62, k, 15); teks(nama, -q / 2 + 28, 3, 38, 'jalanan', G, 'left'); for (let j = 0; j < s; j++) kelip(q / 2 - 34 - j * 34, 0, 40, '#fff'); }); });
        const v = 1674; kotak(130, v, W - 260, 146, 'rgba(255,255,255,.35)', 30); [['#ff4f9a', 230], ['#ffd43d', 380], ['#5ff0d0', 1210], ['#ff8a3d', 1360]].forEach(([k, q]) => { titik(q, v + 76, 62, G); titik(q, v + 76, 54, '#e8fbff'); isi(`M${q - 54} ${v + 76}a54 54 0 0 0 108 0z`, k); kotak(q - 58, v + 70, 116, 12, G); garis(`M${q - 32} ${v + 54}q8-20 24-26`, '#fff', 8); });
        titik(W / 2, v + 74, 92, G); titik(W / 2, v + 74, 82, '#f4f6fb'); grup(W / 2, v + 74, 1, () => { kotak(-66, -20, 132, 40, G, 18); kotak(-59, -13, 118, 26, p[0], 12); }, -.5); teks('PUTAR', W / 2 - 230, v + 60, 34, 'jalanan', G); teks('LAGI', W / 2 - 230, v + 100, 34, 'jalanan', G); teks('GAK', W / 2 + 230, v + 60, 34, 'jalanan', G); teks('BAYAR', W / 2 + 230, v + 100, 34, 'jalanan', G);
      },
    },
    // Layar komputer tahun 2000-an
    komputer: {
      latar(W, H, p) {
        kotak(0, 0, W, H, turun(0, H, p[0], campur(p[0], '#ffffff', .45))); isi(`M0 ${H * .72}Q${W * .3} ${H * .62} ${W * .62} ${H * .72}T${W} ${H * .68}V${H}H0z`, '#8fd65a'); isi(`M0 ${H * .82}Q${W * .5} ${H * .7} ${W} ${H * .84}V${H}H0z`, '#6fc043'); const A = (x, y, s) => [[0, 0, 60], [66, 14, 44], [-62, 16, 42], [20, -30, 44]].forEach(([a, b, r]) => titik(x + a * s, y + b * s, r * s, 'rgba(255,255,255,.85)')); A(190, 250, .9); A(900, 190, 1.1); A(560, 330, .6);
      },
      depan(W, H, p, t) {
        const K = '#dcd8e6', timbul = (x, y, w, h, k = K) => { kotak(x, y, w, h, G); kotak(x + 4, y + 4, w - 8, h - 8, '#ffffff'); kotak(x + 9, y + 9, w - 13, h - 13, '#8f88a3'); kotak(x + 9, y + 9, w - 18, h - 18, k); };
        const c = X(), nama = ['bestie_FINAL.jpg', 'fix_banget2.jpg', 'jangan_dihapus.jpg', 'candid_niat.jpg', 'aib.jpg', 'rahasia.jpg']; const jendela = (x, y, w, h, s, f) => { c.save(); c.beginPath(); c.rect(0, 0, W, H); if (f) c.rect(...f); c.clip('evenodd'); kotak(x + 12, y + 12, w, h, 'rgba(20,10,30,.3)'); timbul(x, y, w, h); kotak(x + 14, y + 14, w - 28, 50, datar(x, x + w, p[2], campur(p[2], '#ffffff', .55))); c.beginPath(); c.rect(x, y, w - 190, 80); c.clip(); teks(s, x + 28, y + 40, 34, 'piksel', '#fff', 'left'); c.restore(); if (w > 340) ['M-9 8h18', 'M-9-9h18v18h-18z', 'M-9-9L9 9M9-9L-9 9'].forEach((d, i) => { const q = x + w - 138 + i * 46; timbul(q - 20, y + 19, 40, 40); grup(q, y + 39, 1, () => garis(d, G, 4)); }); };
        t.slots.forEach(([x, y, w, h], i) => jendela(x - 18, y - 70, w + 36, h + 88, nama[i], [x, y, w, h])); t.slots.forEach(q => tepi(...q, 0, G, 5));
        const [, y, , h] = area(t), b = y + h + 44; jendela(170, b, 740, 214, 'Peringatan'); isi(`M250 ${b + 84}l46 80h-92z`, '#ffd43d'); garis(`M250 ${b + 84}l46 80h-92z`, G, 6); kotak(246, b + 112, 9, 28, G); kotak(246, b + 146, 9, 9, G); teks('Foto ini terlalu kece untuk dihapus.', 318, b + 106, 32, 'piksel', G, 'left'); [['Oke', 440], ['Oke banget', 640]].forEach(([s, q]) => { timbul(q, b + 134, q > 500 ? 220 : 150, 60); teks(s, q + (q > 500 ? 110 : 75), b + 163, 34, 'piksel', G); });
        kotak(0, H - 82, W, 82, K); kotak(0, H - 86, W, 5, G); timbul(12, H - 72, 210, 62, '#c8ff3d'); teks('Mulai', 134, H - 41, 40, 'piksel', G); hati(56, H - 40, 40, '#ff4f9a'); timbul(W - 180, H - 72, 168, 62); teks('23:59', W - 96, H - 41, 38, 'piksel', G);
      },
    },
    // Buku tempel penuh kertas sobek
    scrapbook: {
      latar(W, H, p) {
        kotak(0, 0, W, H, p[0]); const c = X(), r = rng(6); c.globalAlpha = .5; for (let x = 30; x < W; x += 54) kotak(x, 0, 3, H, campur(p[0], '#2a4a8a', .25)); for (let y = 30; y < H; y += 54) kotak(0, y, W, 3, campur(p[0], '#2a4a8a', .25)); c.globalAlpha = 1;
        const sobek = (x, y, w, h, k, a) => grup(x, y, 1, () => { let d = `M0 0H${w}V${h}`; for (let i = w; i > 0; i -= 26) d += `L${i - 13} ${h - 6 - r() * 22}L${Math.max(0, i - 26)} ${h + r() * 12}`; grup(10, 12, 1, () => isi(d + 'z', 'rgba(20,10,30,.22)')); isi(d + 'z', k); }, a);
        sobek(-60, 250, 560, 560, p[2], -.1); sobek(610, 1000, 560, 520, '#ffd43d', .09); sobek(560, 150, 420, 360, '#ffffff', .07); for (let i = 0; i < 7; i++) garis(`M620 ${212 + i * 42 + i}l300 ${21}`, 'rgba(40,20,60,.18)', 6);
        grup(180, 1290, 1, () => { kotak(-150, -100, 330, 230, 'rgba(20,10,30,.2)'); kotak(-160, -110, 330, 230, '#fff'); kotak(-146, -96, 302, 202, '#5f6bff'); hati(4, 4, 150, '#ffffff'); }, -.12);
      },
      depan(W, H, p, t) {
        const m = t.slots.length > 2 ? 16 : 26, c = X(); t.slots.forEach(([x, y, w, h], i) => { c.save(); c.beginPath(); c.rect(x - 90, y - 90, w + 200, h + 200); c.rect(x, y, w, h); c.clip('evenodd'); bayang(x - m, y - m, w + m * 2, h + m * 2, 0, 10); kotak(x - m, y - m, w + m * 2, h + m * 2, '#fff'); c.restore(); selotip(x + w * (i % 2 ? .78 : .24), y - m + 2, Math.min(200, w * .42), i % 2 ? .1 : -.12, ['#ff8fc6', '#c8ff3d', '#a9f0ff'][i % 3]); });
        const [x, y, w, h] = area(t); teks('hari ini seru banget!!', W - 300, y - 100, 60, 'tangan', G, 'center', -.05); garis(`M${x + w + 40} ${y - 50}q50 40 20 110m-22-24l20 28 28-20`, G, 8);
        c.save(); c.setLineDash([16, 14]); garis(`M60 ${H - 420}q200-60 380 0t420-20 180 40`, p[2], 8); c.restore(); teks('jangan lupa diulang bulan depan', W / 2, H - 52, 54, 'tangan', G);
      },
    },
  });

  // Gaya judul
  Object.assign(JP.gayaTeks, {
    polos: (t, x, y, z, p) => lapisTeks(t, x, y, [p[1]]),
    chat: (t, x, y, z, p) => { const c = X(); c.textAlign = 'left'; c.fillStyle = p[1]; c.fillText(t, 268, y); c.textAlign = 'center'; },
    krom: (t, x, y, z, p) => { const g = X().createLinearGradient(0, y - z * .4, 0, y + z * .42); [[0, '#ffffff'], [.38, '#bcd0ff'], [.5, '#4d5aa8'], [.56, '#ffffff'], [.8, '#ffb3e0'], [1, '#ffffff']].forEach(([a, k]) => g.addColorStop(a, k)); lapisTeks(t, x, y, [G, z * .3, 0, z * .07], [G, z * .3], ['#ffffff', z * .16], [p[2], z * .07], [g]); },
    panggung: (t, x, y, z, p) => lapisTeks(t, x, y, [p[2], 0, z * .045, z * .05], [G]),
    holo: (t, x, y, z) => { const w = X().measureText(t).width; lapisTeks(t, x, y, [G, z * .32, 0, z * .06], [G, z * .32], ['#ffffff', z * .2], [datar(x - w / 2, x + w / 2, '#ff5fae', '#8f7bff', '#28b8e0', '#ff5fae')]); },
    permen: (t, x, y, z, p) => lapisTeks(t, x, y, [G, z * .34, 0, z * .09], [G, z * .34], ['#ffffff', z * .18], [p[2]]),
    piksel: (t, x, y, z, p) => lapisTeks(t, x, y, [G, z * .2, z * .05, z * .06], [G, z * .2], [p[1]]),
    // Huruf potongan majalah
    tempel: (t, x, y, z, p) => { const c = X(), h = [...t], K = [['#1d1722', '#fff'], ['#ff5fae', '#fff'], ['#fff', '#1d1722'], ['#c8ff3d', '#1d1722'], ['#5f6bff', '#fff'], ['#ffd43d', '#1d1722']], F = ['koran', 'poster', 'mesin', 'gembul', 'jalanan'], u = Math.min(z, JP.tata({ layout: 'story1' }).w * .84 / Math.max(1, h.length) / .78), l = u * .78; h.forEach((q, i) => { if (q === ' ') return; const [a, b] = K[(i * 5 + 1) % 6]; grup(x + (i - (h.length - 1) / 2) * l, y + (i % 2 ? 7 : -7), 1, () => { const w = l * 1.02, v = u * 1.18; isi(`M${-w / 2 + 6} ${-v / 2 + 10}L${w / 2 + 7} ${-v / 2 + 6}L${w / 2 + 2} ${v / 2 + 9}L${-w / 2} ${v / 2 + 4}z`, 'rgba(20,10,30,.3)'); isi(`M${-w / 2} ${-v / 2 + 4}L${w / 2} ${-v / 2}L${w / 2 - 4} ${v / 2}L${-w / 2 - 3} ${v / 2 - 5}z`, a); JP.setFont(c, F[i % 5], u * .92); c.fillStyle = b; c.fillText(q, 0, u * .03); }, ((i * 7) % 5 - 2) * .045); }); },
  });
})();

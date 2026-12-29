// EFEK MUKA. Efek yang mengenali wajah dan bereaksi pada gerakannya: buka mulut, senyum, kedip, angkat alis, atau miringkan kepala.
// Wajahnya dibaca di perangkat pengunjung oleh MediaPipe 0.10.14 (lisensi Apache 2.0, berkasnya di pustaka/muka). Tidak ada foto yang dikirim.
// JANGAN naikkan ke versi 1.x tanpa memeriksa: versi itu mengirim data pemakaian ke Google.
// Berkasnya sekitar 7 MB, jadi baru diunduh saat efek muka pertama kali dipilih.
//
// Menambah efek: tambah satu baris di EFEK. ajak: ajakan yang tampil di kamera, isi: rumus untuk mengubah bentuk muka (lihat js/efek.js),
// lukis(x, M, o): gambar di atas foto. M daftar muka dalam piksel, o = { W, H, k, t, s, asal }. contoh: ekspresi muka kartun di tombolnya.
(function () {
  const TAU = Math.PI * 2, INK = '#17131f', LIME = '#c6ff3d', jepit = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), acak = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  const HURUF = '"Archivo",system-ui,sans-serif';

  // ---------- Kata-kata. Tinggal ditambah atau diganti ----------
  const TIPE = ['Bestie yang selalu telat', 'Si paling "otw" padahal masih mandi', 'Tukang bayarin dulu', 'Anak kopi susu', 'Ratu story, raja repost', 'Sepuh skincare', 'Penyembuh patah hati grup', 'Si paling healing', 'Admin grup yang galak', 'Bales chat 3 hari kerja', 'Tukang foto dadakan', 'Main character', 'Kaum rebahan elite', 'Pakar drama Korea', 'Mental baja, dompet tipis', 'Yang ketawa duluan', 'Bestie paling waras', 'Tukang nitip jajan', 'Tidur jam 3 pagi', 'Bucin tapi gengsi'];
  const BENDERA = ['Bilang "terserah" terus ngambek', 'Bales chat cuma "wkwk"', 'Lupa bawa dompet terus', 'Nyimpen foto aib temen', 'Telat tapi bilang macet', 'Nonton duluan, terus spoiler', 'Baca chat, gak dibales', 'Minjem charger, gak balik', 'Tidur pas lagi ditelepon', 'Pesen pedes terus nangis', 'Stalking mantan jam 2 pagi', 'Laper dikit langsung bete', '"Lima menit lagi" jadi sejam', 'Alarm sepuluh, bangun nol', 'Bilang diet, pesen seblak', 'Playlist galau 24 jam', 'Nyicip minuman orang', 'Gak pernah save nomor'];
  const RAMALAN = ['Ketemu jodoh di antrean kopi', 'Skripsi kelar tanpa revisi', 'Dompet tebal, bukan karena struk', 'Jalan-jalan ke luar negeri', 'Fotomu masuk FYP', 'Dapet THR dari orang gak dikenal', 'Tidur cukup 8 jam sehari', 'Crush nge-chat duluan', 'Jadi lebih kalem, dikit', 'Glow up sampai pangling', 'Nabung beneran, bukan niat doang', 'Dapet kerjaan impian', 'Ketawa terus sama bestie', 'Nonton konser baris depan', 'Move on total', 'Jadi bos di usia muda', 'Rezeki lancar, wifi juga', 'Adopsi kucing oren'];
  const PILIHAN = [['Seblak', 'Mie ayam'], ['Pantai', 'Gunung'], ['Kopi', 'Matcha'], ['Chat', 'Telepon'], ['Begadang', 'Bangun pagi'], ['Bucin', 'Jomblo'], ['Nonton film', 'Nonton konser'], ['Bubur diaduk', 'Gak diaduk'], ['Nasi goreng', 'Mie goreng'], ['Setia', 'Kaya raya'], ['Kucing', 'Anjing'], ['Introvert', 'Extrovert'], ['Rebahan', 'Nongkrong'], ['Dighosting', 'Diselingkuhin'], ['Boba', 'Es teh']];

  // ---------- Membaca muka ----------
  const OVAL = [10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365, 379, 378, 400, 377, 152, 148, 176, 149, 150, 136, 172, 58, 132, 93, 234, 127, 162, 21, 54, 103, 67, 109];
  const PASANGAN = [['matL', 'matR'], ['sisL', 'sisR'], ['mulL', 'mulR'], ['pipL', 'pipR'], ['hidL', 'hidR']];
  const simpanan = new WeakMap(); let janji = null, alat = {}, terakhir = [], waktu = 0, biaya = 0, lewat = 0; const kecil = document.createElement('canvas');
  const balikMuka = f => { const p = {}; for (const n in f.p) p[n] = [1 - f.p[n][0], f.p[n][1]]; PASANGAN.forEach(([a, b]) => { [p[a], p[b]] = [p[b], p[a]]; }); return { p, oval: f.oval.map(([x, y]) => [1 - x, y]), e: { ...f.e } }; };
  function rapikan(r) {
    return r.faceLandmarks.map((l, i) => {
      const n = (...a) => [a.reduce((j, q) => j + l[q].x, 0) / a.length, a.reduce((j, q) => j + l[q].y, 0) / a.length], b = {}; ((r.faceBlendshapes[i] || {}).categories || []).forEach(c => { b[c.categoryName] = c.score; }); const v = (...a) => a.reduce((j, q) => j + (b[q] || 0), 0) / a.length;
      return { p: { matL: n(33, 133), matR: n(362, 263), hid: n(4), dahi: n(10), dagu: n(152), sisL: n(234), sisR: n(454), mulA: n(13), mulB: n(14), mulL: n(61), mulR: n(291), pipL: n(50), pipR: n(280), hidL: n(97), hidR: n(326) }, oval: OVAL.map(q => n(q)),
        e: { buka: jepit((v('jawOpen') - .1) / .4), senyum: jepit((v('mouthSmileLeft', 'mouthSmileRight') - .22) / .4), alis: jepit((Math.max(v('browInnerUp'), v('browOuterUpLeft', 'browOuterUpRight')) - .3) / .45), kedip: v('eyeBlinkLeft', 'eyeBlinkRight'), sedih: jepit((v('mouthFrownLeft', 'mouthFrownRight') - .12) / .35) } };
    }).sort((a, b) => a.p.hid[0] - b.p.hid[0]);
  }
  const alamat = n => new URL('pustaka/muka/' + n, document.baseURI).href;
  // Mengunduh pembaca muka. Aman dipanggil berkali-kali, dan bisa dicoba lagi kalau internetnya sempat putus
  function muat() {
    return janji = janji || (async () => {
      const [V, b] = await Promise.all([import(alamat('vision_bundle.mjs')), fetch(alamat('face_landmarker.task')).then(r => { if (!r.ok) throw new Error('Model muka gagal diunduh'); return r.arrayBuffer(); })]);
      const model = new Uint8Array(b), berkas = { wasmLoaderPath: alamat('vision_wasm_internal.js'), wasmBinaryPath: alamat('vision_wasm_internal.wasm') };
      const buat = mode => V.FaceLandmarker.createFromOptions(berkas, { baseOptions: { modelAssetBuffer: model.slice(), delegate: 'CPU' }, runningMode: mode, numFaces: 4, outputFaceBlendshapes: true });
      alat = { video: await buat('VIDEO'), buat }; return alat;
    })().catch(e => { janji = null; throw e; });
  }
  const perkecil = s => { const w = s.videoWidth || s.naturalWidth || s.width, h = s.videoHeight || s.naturalHeight || s.height, k = Math.min(1, 640 / Math.max(w, h)); kecil.width = Math.round(w * k); kecil.height = Math.round(h * k); kecil.getContext('2d').drawImage(s, 0, 0, kecil.width, kecil.height); return kecil; };
  // Muka di kamera sekarang. Posisinya sudah mengikuti arah yang terlihat di layar. tepat: tanpa penghalusan, dipakai saat memotret
  function lacak(video, balik, tepat) {
    if (!alat.video || !video.videoWidth) return []; if (!tepat && lewat-- > 0) return terakhir; const a0 = performance.now(); waktu = Math.max(waktu + 1, a0); let m = rapikan(alat.video.detectForVideo(perkecil(video), waktu));
    // Kalau orangnya bergerak mendadak, pelacaknya kehilangan muka satu gambar. Saat memotret dicari ulang dari awal
    if (tepat && !m.length) m = rapikan(alat.video.detectForVideo(kecil, ++waktu));
    // Di HP yang lambat, mukanya tidak dibaca di setiap gambar supaya kameranya tetap lancar
    biaya += (performance.now() - a0 - biaya) * .15; lewat = Math.min(4, Math.floor(biaya / 32)); if (balik) m = m.map(balikMuka).reverse();
    if (tepat) return m;
    m = m.map(f => {
      const l = terakhir.reduce((a, q) => { const d = Math.hypot(q.p.hid[0] - f.p.hid[0], q.p.hid[1] - f.p.hid[1]); return d < a.d ? { d, q } : a; }, { d: .12 }); if (!l.q) return f;
      const a = jepit(.4 + l.d * 28), c = (x, y) => [x[0] + (y[0] - x[0]) * a, x[1] + (y[1] - x[1]) * a], g = { p: {}, oval: f.oval.map((o, i) => c(l.q.oval[i], o)), e: {} }; for (const n in f.p) g.p[n] = c(l.q.p[n], f.p[n]); for (const n in f.e) g.e[n] = n === 'kedip' ? f.e[n] : l.q.e[n] + (f.e[n] - l.q.e[n]) * .55; return g;
    });
    return terakhir = m;
  }
  // Muka di foto yang sudah jadi
  async function foto(sumber) { if (simpanan.has(sumber)) return simpanan.get(sumber); const a = await muat(); a.foto = a.foto || a.buat('IMAGE'); const f = await a.foto, m = rapikan(f.detect(perkecil(sumber))); simpanan.set(sumber, m); return m; }

  // Muka dalam piksel. pusatnya di antara dua mata, s lebar muka, a kemiringan kepala
  function kePiksel(f, W, H) {
    const p = {}; for (const n in f.p) p[n] = [f.p[n][0] * W, f.p[n][1] * H]; const jarak = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), a = Math.atan2(p.matR[1] - p.matL[1], p.matR[0] - p.matL[0]), s = Math.max(jarak(p.sisL, p.sisR), jarak(p.matL, p.matR) * 2.2), x = (p.matL[0] + p.matR[0]) / 2, y = (p.matL[1] + p.matR[1]) / 2, c = Math.cos(a), i = Math.sin(a);
    const l = {}; for (const n in p) { const dx = p[n][0] - x, dy = p[n][1] - y; l[n] = [(dx * c + dy * i) / s, (dy * c - dx * i) / s]; }
    return { x, y, s, a, p, l, e: f.e, oval: f.oval.map(([u, v]) => [u * W, v * H]), atas: Math.min(-.55, l.dahi[1] - .2) };
  }
  // Angka untuk rumus di kartu grafis: A = tengah muka, ukuran, kemiringan. E = dua mata. G = mulut, bukaan mulut, alis
  function angka(M, W, H) {
    const A = new Float32Array(16), E = new Float32Array(16), G = new Float32Array(16), n = Math.min(W, H), u = ([x, y]) => [(x - W / 2) / n, (y - H / 2) / n];
    M.map(f => kePiksel(f, W, H)).sort((a, b) => b.s - a.s).slice(0, 4).forEach((m, i) => { const mul = [(m.p.mulA[0] + m.p.mulB[0]) / 2, (m.p.mulA[1] + m.p.mulB[1]) / 2]; A.set([...u([(m.x + mul[0]) / 2, (m.y + mul[1]) / 2]), m.s / n, m.a], i * 4); E.set([...u(m.p.matL), ...u(m.p.matR)], i * 4); G.set([...u(mul), m.e.buka, m.e.alis], i * 4); });
    return { A, E, G };
  }

  // ---------- Alat gambar ----------
  // Menggambar dengan satuan lebar muka, ikut miring bersama kepalanya
  const lokal = (x, m, f) => { x.save(); x.translate(m.x, m.y); x.rotate(m.a); x.scale(m.s, m.s); x.lineJoin = x.lineCap = 'round'; f(m.l); x.restore(); };
  const di = (x, a, b, f, r = 0, z = 1, zy = z) => { x.save(); x.translate(a, b); x.rotate(r); x.scale(z, zy); f(); x.restore(); };
  const isi = (x, warna, garis = 0, g = INK) => { if (warna) { x.fillStyle = warna; x.fill(); } if (garis) { x.lineWidth = garis; x.strokeStyle = g; x.stroke(); } };
  const bulat = (x, a, b, r, ry = r) => { x.beginPath(); x.ellipse(a, b, Math.max(0, r), Math.max(0, ry), 0, 0, TAU); };
  const hati = (x, r) => { x.beginPath(); x.moveTo(0, r * .95); x.bezierCurveTo(-r * 1.5, -r * .05, -r * .85, -r * 1.15, 0, -r * .42); x.bezierCurveTo(r * .85, -r * 1.15, r * 1.5, -r * .05, 0, r * .95); x.closePath(); };
  const bintang = (x, r, n = 5, d = .48) => { x.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n - Math.PI / 2, q = i % 2 ? r * d : r; x.lineTo(Math.cos(a) * q, Math.sin(a) * q); } x.closePath(); };
  const kotak = (x, a, b, w, h, r) => { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); };
  const pendar = (x, a, b, r, w0, w1) => { const g = x.createRadialGradient(a, b, 0, a, b, r); g.addColorStop(0, w0); g.addColorStop(1, w1); x.fillStyle = g; x.beginPath(); x.arc(a, b, r, 0, TAU); x.fill(); };
  // Tulisan yang dipecah dan dikecilkan sampai muat
  function tulis(x, teks, cx, cy, w, h, u, warna = INK, tebal = 900) {
    let baris; for (; u > 4; u *= .92) { x.font = `${tebal} ${u}px ${HURUF}`; baris = []; let b = ''; teks.split(' ').forEach(k => { const c = b ? b + ' ' + k : k; if (b && x.measureText(c).width > w) { baris.push(b); b = k; } else b = c; }); baris.push(b); if (baris.length * u * 1.08 <= h && baris.every(q => x.measureText(q).width <= w)) break; }
    x.fillStyle = warna; x.textAlign = 'center'; x.textBaseline = 'middle'; baris.forEach((q, i) => x.fillText(q, cx, cy + (i - (baris.length - 1) / 2) * u * 1.08 + u * .04));
  }
  // Papan di atas kepala. gambar(w, h) digambar dengan titik nol di pojok kiri atas papan
  function papan(x, m, o, lebar, tinggi, gambar) {
    const s = m ? m.s : Math.min(o.W, o.H) * .34, w = Math.min(lebar * s, o.W * .92), z = w / (lebar * s), h = tinggi * s * z, cx = m ? m.x + Math.sin(m.a) * -m.atas * s : o.W / 2, dasar = m ? m.y + Math.cos(m.a) * m.atas * s : o.H * .3, px = jepit(cx, w / 2 + o.W * .02, o.W - w / 2 - o.W * .02), aman = o.H * jepit((1 - o.W / o.H / 1.5) / 2 + .015, .02, .2);
    // Kotak foto sering memotong bagian atas, jadi papannya diturunkan sedikit asal tidak menutupi mata
    const py = jepit(Math.max(dasar - h, m ? Math.min(aman, m.y - m.s * .24 - h) : aman), o.H * .02, o.H - h);
    x.save(); x.translate(px, py + h); x.rotate(m ? m.a * .4 : 0); x.translate(-w / 2, -h); x.lineJoin = 'round'; gambar(w, h, s * z); x.restore();
  }
  const kertas = (x, a, b, w, h, r, warna, s) => { kotak(x, a + s * .03, b + s * .035, w, h, r); isi(x, INK); kotak(x, a, b, w, h, r); isi(x, warna, s * .022); };
  // Potongan muka dengan pinggir lembut, untuk ditempel di tempat lain
  function potong(asal, m) {
    const r = Math.ceil(m.s * .85), c = document.createElement('canvas'), x = c.getContext('2d'); c.width = c.height = r * 2; const cx = m.x - Math.sin(m.a) * m.s * .2, cy = m.y + Math.cos(m.a) * m.s * .2; x.drawImage(asal, r - cx, r - cy);
    x.globalCompositeOperation = 'destination-in'; x.translate(r, r); x.rotate(m.a); x.scale(.5 * m.s, .67 * m.s); const g = x.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(.7, '#000'); g.addColorStop(1, 'transparent'); x.fillStyle = g; x.fillRect(-4, -4, 8, 8); return { c, x: cx - r, y: cy - r, r };
  }

  // ---------- Bagian gambar ----------
  const kuping = (x, m, k, alis, sisi) => di(x, sisi * .34, m.atas + .12, () => {
    x.beginPath(); x.moveTo(-.2, .1); x.quadraticCurveTo(-.16, -.3, .06, -.42); x.quadraticCurveTo(.24, -.2, .22, .14); x.quadraticCurveTo(0, .02, -.2, .1); const g = x.createLinearGradient(0, -.4, 0, .14); g.addColorStop(0, '#ff9a3d'); g.addColorStop(1, '#ffc07a'); isi(x, g, .026);
    x.beginPath(); x.moveTo(-.1, .03); x.quadraticCurveTo(-.07, -.2, .05, -.29); x.quadraticCurveTo(.15, -.14, .13, .05); x.quadraticCurveTo(.02, -.02, -.1, .03); isi(x, '#ff9dbb');
  }, sisi * (.16 - .16 * alis), sisi * (.75 + .5 * k), (.75 + .5 * k) * (1 + .22 * alis));
  const kacamata = [
    ['hati', (x, e) => { [-1, 1].forEach(q => di(x, q * e, .02, () => { hati(x, .235); const g = x.createLinearGradient(0, -.2, 0, .2); g.addColorStop(0, 'rgba(255,60,120,.9)'); g.addColorStop(1, 'rgba(255,150,190,.72)'); isi(x, g, .035, '#e0003f'); })); jembatan(x, e, .12, '#e0003f'); kilau(x, e); }],
    ['2027', (x, e) => { const w = e * 2 + .52; x.save(); x.font = `900 .5px ${HURUF}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = .07; x.strokeStyle = INK; ['2', '0', '2', '7'].forEach((n, i) => di(x, (i - 1.5) * w * .27, -.02, () => { x.strokeText(n, 0, 0); x.fillStyle = ['#ffd23f', '#ff6bb0', '#9d7bff', '#2de2c4'][i]; x.fillText(n, 0, 0); }, 0, 1.06, 1.12)); x.restore(); [-1, 0, 1].forEach(i => di(x, i * w * .36, -.34 - .06 * (i === 0), () => { bintang(x, .07); isi(x, '#ffd23f', .018); }, i * .2)); }],
    ['bintang', (x, e) => { [-1, 1].forEach(q => di(x, q * e, 0, () => { bintang(x, .3, 5, .6); isi(x, 'rgba(255,200,30,.86)', .035, '#7a4a00'); }, q * .08)); jembatan(x, e, .16, '#7a4a00'); kilau(x, e); }],
    ['piksel', (x, e) => { const u = .055, w = Math.ceil((e + .2) / u); x.fillStyle = '#0c0a12'; x.fillRect(-w * u, -.11, w * 2 * u, u * 1.1); [-1, 1].forEach(q => { const a = q * e; for (let i = 0; i < 4; i++) x.fillRect(a - (4 - i * .8) * u, -.11 + i * u, (8 - i * 1.6) * u, u * 1.06); x.fillStyle = '#fff'; x.fillRect(a - 2.6 * u, -.055, u, u); x.fillRect(a - 1.6 * u, 0, u, u); x.fillRect(a - .6 * u, -.055, u, u); x.fillStyle = '#0c0a12'; }); }],
    ['perisai', (x, e) => { const w = e + .24; x.beginPath(); x.moveTo(-w, -.13); x.quadraticCurveTo(0, -.22, w, -.13); x.quadraticCurveTo(w + .03, .15, e * .6, .17); x.quadraticCurveTo(.05, .15, 0, .03); x.quadraticCurveTo(-.05, .15, -e * .6, .17); x.quadraticCurveTo(-w - .03, .15, -w, -.13); x.closePath(); const g = x.createLinearGradient(-w, -.2, w, .2); ['#62f0ff', '#8d7bff', '#ff6bd0', '#ffd66b'].forEach((c, i) => g.addColorStop(i / 3, c)); x.globalAlpha *= .88; isi(x, g); x.globalAlpha = 1; isi(x, null, .03, '#e9ecf5'); x.beginPath(); x.moveTo(-w * .75, -.06); x.lineTo(-w * .3, -.1); isi(x, null, .035, 'rgba(255,255,255,.85)'); }],
    ['bunga', (x, e) => { [-1, 1].forEach(q => di(x, q * e, 0, () => { for (let i = 0; i < 6; i++) { bulat(x, Math.cos(i * TAU / 6) * .17, Math.sin(i * TAU / 6) * .17, .105); isi(x, q < 0 ? '#ff8fc4' : '#b18cff', .024); } bulat(x, 0, 0, .15); isi(x, 'rgba(40,20,60,.72)', .024); })); jembatan(x, e, .24, INK); kilau(x, e); }],
  ];
  const jembatan = (x, e, r, w) => { x.beginPath(); x.moveTo(-e + r, -.03); x.quadraticCurveTo(0, -.09, e - r, -.03); isi(x, null, .035, w); }, kilau = (x, e) => [-1, 1].forEach(q => { x.beginPath(); x.moveTo(q * e - .1, -.03); x.lineTo(q * e - .04, -.09); isi(x, null, .03, 'rgba(255,255,255,.85)'); });
  const kupu = (x, u, kepak, w) => { [-1, 1].forEach(q => { x.save(); x.scale(q * (.25 + .75 * Math.abs(kepak)), 1); x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(u * .3, -u * 1.2, u * 1.35, -u * 1.1, u * 1.05, -u * .25); x.bezierCurveTo(u * .95, u * .1, u * .4, u * .1, 0, 0); isi(x, w[0], u * .1); x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(u * .5, u * .05, u * 1., u * .35, u * .65, u * .8); x.bezierCurveTo(u * .35, u * .95, u * .1, u * .5, 0, 0); isi(x, w[1], u * .1); bulat(x, u * .72, -u * .55, u * .16); isi(x, 'rgba(255,255,255,.85)'); x.restore(); }); bulat(x, 0, u * .08, u * .1, u * .42); isi(x, INK); };
  // Pengacak: hasilnya berputar dulu, makin pelan, lalu berhenti
  const putaran = (s, i, daftar) => daftar[Math.floor(acak(s.n + i * 7.7 + (s.u >= 1 ? 0 : 1 + Math.floor(26 * (1 - Math.pow(1 - s.u, 2.4))))) * daftar.length)];
  const kartuAcak = (judul, warna, daftar, hias) => (x, M, o) => (M.length ? M : [null]).forEach((m, i) => papan(x, m, o, 1.75, .74, (w, h, s) => {
    const z = .8 + .4 * o.k, sel = o.s.u >= 1; di(x, w / 2, h, () => { x.translate(-w / 2, -h); kertas(x, 0, h * .16, w, h * .84, s * .1, sel ? '#fff' : '#fff6c9', s); kertas(x, w * .13, 0, w * .74, h * .32, s * .07, warna[0], s); tulis(x, judul, w / 2, h * .165, w * .68, h * .24, s * .135, warna[1]); tulis(x, putaran(o.s, i, daftar), w / 2, h * .65, w * .88, h * .54, s * .2); if (hias) hias(x, w, h, s, o); }, 0, z * (sel ? 1 : .97));
  }));

  const EFEK = {
    kucing: { nama: 'Kucing oren', k: .5, gerak: true, ajak: 'Buka mulut buat ngeong!', contoh: { senyum: 1 }, lukis: (x, M, o) => M.forEach(m => {
      lokal(x, m, l => {
        kuping(x, m, o.k, m.e.alis, -1); kuping(x, m, o.k, m.e.alis, 1); [l.pipL, l.pipR].forEach(([a, b]) => pendar(x, a * 1.05, b + .04, .17, 'rgba(255,90,130,.5)', 'rgba(255,90,130,0)'));
        const [hx, hy] = l.hid; [-1, 1].forEach(q => [-1, 0, 1].forEach(i => { x.beginPath(); x.moveTo(hx + q * .15, hy + .07 + i * .035); x.quadraticCurveTo(hx + q * .34, hy + .05 + i * .07, hx + q * (.56 + .05 * o.k), hy + .02 + i * .13 + .012 * Math.sin(o.t * 5 + i)); isi(x, null, .026, INK); isi(x, null, .014, '#fff'); }));
        di(x, hx, hy, () => { x.beginPath(); x.moveTo(0, .05); x.bezierCurveTo(-.03, .04, -.085, 0, -.075, -.03); x.quadraticCurveTo(0, -.06, .075, -.03); x.bezierCurveTo(.085, 0, .03, .04, 0, .05); isi(x, '#ff7ba5', .016); bulat(x, -.025, -.022, .018, .009); isi(x, '#fff'); }, 0, 1.15);
      });
      if (m.e.buka > .35) { const q = m.x > o.W * .6 ? -1 : 1, w = m.s * .82, h = m.s * .36, a = jepit(m.x + q * m.s * .98, w * .55, o.W - w * .55), b = Math.max(h * .7, m.y - m.s * .28); di(x, a, b, () => { x.beginPath(); x.ellipse(0, 0, w / 2, h / 2, 0, 0, TAU); isi(x, '#fff', m.s * .025); x.beginPath(); x.moveTo(-q * w * .22, h * .38); x.lineTo(-q * w * .48, h * .78); x.lineTo(-q * w * .06, h * .46); isi(x, '#fff', m.s * .025); bulat(x, -q * w * .13, h * .33, w * .12, h * .1); isi(x, '#fff'); tulis(x, 'MEONG!', 0, 0, w * .84, h * .6, m.s * .2); }, q * .1, .9 + .1 * Math.sin(o.t * 14)); }
    }) },
    ramalan: { nama: 'Ramalan 2027', k: .5, acak: true, ajak: 'Diem bentar, lagi diramal...', contoh: {}, lukis: kartuAcak('RAMALAN 2027', ['#7a4dff', '#fff'], RAMALAN, (x, w, h, s, o) => [[.05, .1, .09], [.95, .13, .07], [.97, .93, .1]].forEach(([a, b, u], i) => di(x, w * a, h * b, () => { bintang(x, s * u, 4, .34); isi(x, '#ffd23f', s * .016); }, .2 * Math.sin(o.t * 2 + i)))) },
    pilih: { nama: 'Pilih mana?', k: .5, tanya: true, ajak: 'Miringin kepala buat milih!', contoh: { miring: .3 }, lukis: (x, M, o) => {
      const q = PILIHAN[Math.floor(o.s.n) % PILIHAN.length], pil = m => m.a > .17 ? 1 : m.a < -.17 ? -1 : 0, semua = M.map(pil), n = M.length, T = n ? { x: M.reduce((j, m) => j + m.x, 0) / n, y: Math.min(...M.map(m => m.y)), s: Math.max(...M.map(m => m.s)), a: 0, atas: Math.min(...M.map(m => m.atas)) } : null, nama = i => q[(i > 0) !== !!o.s.tukar ? 1 : 0];
      papan(x, T, o, 2.1 * (.85 + .3 * o.k), .56 * (.85 + .3 * o.k), (w, h, s) => { [-1, 1].forEach(i => { const ya = semua.includes(i), beda = !ya && semua.some(v => v); di(x, w / 2 + i * w * .255, h / 2, () => { x.globalAlpha = beda ? .72 : 1; kertas(x, -w * .225, -h * .38, w * .45, h * .76, s * .1, ya ? LIME : '#fff', s); tulis(x, nama(i), 0, 0, w * .38, h * .6, s * .2); }, ya ? i * .06 : 0, ya ? 1.08 : beda ? .9 : 1); }); bulat(x, w / 2, h / 2, s * .13); isi(x, '#ff4d8d', s * .022); tulis(x, 'VS', w / 2, h / 2, s * .2, s * .2, s * .12, '#fff'); });
      if (n > 1) M.forEach((m, i) => semua[i] && di(x, m.x, m.y + m.s * 1.02, () => { const w = m.s * 1.1, h = m.s * .27; kertas(x, -w / 2, -h / 2, w, h, h * .4, '#ffd23f', m.s); tulis(x, 'Tim ' + nama(semua[i]), 0, 0, w * .88, h * .8, m.s * .15); }));
    } },
    kaget: { nama: 'Kaget', k: .65, ajak: 'Buka mulut, matamu makin melotot!', contoh: { buka: .7 }, isi: `
      vec2 q = p; for (int i = 0; i < 4; i++) { float s = A[i].z; if (s <= 0.) continue; float n = k * (.62 + .22 * G[i].z);
        for (int j = 0; j < 2; j++) { vec2 e = j == 0 ? E[i].xy : E[i].zw, d = q - e; float r = length(putar(-A[i].w) * d * vec2(1., 1.08)) / (.29 * s); if (r < 1.) { float a = 1. - r * r; q = e + d * (1. - min(.86, n * 1.05) * a * a); } }
        vec2 d = putar(-A[i].w) * (q - G[i].xy); float r = length(d * vec2(1.25, .8)) / (.36 * s); if (r < 1.) { float a = 1. - r * r; d.y *= 1. - .6 * k * (.25 + .75 * G[i].z) * a; d.x *= 1. + .35 * k * a * (1. - G[i].z); q = G[i].xy + putar(A[i].w) * d; } }
      return F(q);` },
    mulutbesar: { nama: 'Mulut gede', k: .6, ajak: 'Ngomong atau ketawa yang lebar!', contoh: { senyum: 1, buka: .5 }, isi: `
      vec2 q = p; for (int i = 0; i < 4; i++) { float s = A[i].z; if (s <= 0.) continue; vec2 d = putar(-A[i].w) * (q - G[i].xy); float r = length(d * vec2(.82, 1.12)) / (.44 * s); if (r < 1.) { float a = 1. - r * r; d *= 1. - k * (.82 + .1 * G[i].z) * a * sqrt(a); q = G[i].xy + putar(A[i].w) * d; } }
      return F(q);` },
    minimuka: { nama: 'Muka mini', k: .6, ajak: 'Coba senyum, imut banget!', contoh: { senyum: 1 }, isi: `
      vec2 q = p; for (int i = 0; i < 4; i++) { float s = A[i].z; if (s <= 0.) continue; vec2 d = putar(-A[i].w) * (q - A[i].xy); float r = length(d / vec2(.5, .6)) / s; if (r < 1. && r > 0.) { float b = 1. - .62 * k; d *= 1. / (r + (1. - r) * b); q = A[i].xy + putar(A[i].w) * d; } }
      return F(q);` },
    zoommuka: { nama: 'Zoom muka', k: .6, ajak: 'Gerak aja, kameranya ngikutin!', contoh: {}, isi: `
      if (A[0].z <= 0.) return F(p); float z = min(1., mix(1., 1.45 * A[0].z, k)) * (1. - .38 * G[0].z); vec2 q = A[0].xy + p * z; float r = length(p); vec3 c = F(q); if (G[0].z > .3) { c = vec3(0.); for (int i = 0; i < 6; i++) c += F(A[0].xy + p * z * (1. - .035 * float(i) * smoothstep(.25, .8, r))) / 6.; } return c * (1. - .3 * smoothstep(.45, .85, r));` },
    kacamata: { nama: 'Kedip kacamata', k: .5, ajak: 'Kedip buat ganti kacamata!', contoh: { senyum: 1 }, lukis: (x, M, o) => M.forEach((m, i) => lokal(x, m, l => { const z = .85 + .4 * o.k; x.scale(z, z); kacamata[(o.s.n + i) % kacamata.length][1](x, (l.matR[0] - l.matL[0]) / 2 / z); })) },
    redflag: { nama: 'Red flag kamu', k: .5, acak: true, ajak: 'Siap-siap, aibmu kebongkar...', contoh: {}, lukis: (x, M, o) => (M.length ? M : [null]).forEach((m, i) => papan(x, m, o, 1.85 * (.85 + .3 * o.k), .98 * (.85 + .3 * o.k), (w, h, s) => {
      kertas(x, w * .16, 0, w * .68, h * .2, s * .06, '#fff', s); tulis(x, 'RED FLAG KAMU', w / 2, h * .1, w * .6, h * .17, s * .13, '#d60030');
      for (let j = 0; j < 3; j++) { const buka = o.s.u >= (j + 1) / 3, y = h * (.25 + j * .25); kertas(x, w * .07, y, w * .93, h * .21, s * .05, buka ? '#ff2d4b' : '#e9e4ee', s); di(x, w * .07, y + h * .1, () => { x.beginPath(); x.moveTo(0, s * .15); x.lineTo(0, -s * .15); isi(x, null, s * .05); x.beginPath(); x.moveTo(0, -s * .15); x.quadraticCurveTo(s * .1, -s * .2, s * .2, -s * .11); x.quadraticCurveTo(s * .1, -s * .03, 0, -s * .02); isi(x, buka ? '#ff2d4b' : '#fff', s * .02); }, .12 * Math.sin(o.t * 3 + j)); tulis(x, buka ? BENDERA[(Math.floor(acak(o.s.n + i * 3.3) * 900) + j * 5) % BENDERA.length] : '? ? ?', w * .57, y + h * .105, w * .74, h * .2, s * .125, buka ? '#fff' : INK, 800); }
    })) },
    tukar: { nama: 'Tukar muka', k: .8, butuh: 2, ajak: 'Mepet sama bestie, mukanya ketuker!', contoh: { dua: true }, lukis: (x, M, o) => {
      if (M.length < 2) return; const P = M.map(m => potong(o.asal, m)), titik = m => [m.p.matL, m.p.matR, [(m.p.mulL[0] + m.p.mulR[0]) / 2, (m.p.mulL[1] + m.p.mulR[1]) / 2]];
      M.forEach((m, i) => { const j = (i + 1) % M.length, [a, b, c] = titik(M[j]), [p, q, r] = titik(m), d = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]); if (!d) return; const f = n => { const u = q[n] - p[n], v = r[n] - p[n], A = (u * (c[1] - a[1]) - v * (b[1] - a[1])) / d, B = (v * (b[0] - a[0]) - u * (c[0] - a[0])) / d; return [A, B, p[n] - A * a[0] - B * a[1]]; }, [A, B, C] = f(0), [D, E, F] = f(1); x.save(); x.globalAlpha = Math.min(1, .3 + o.k); x.transform(A, D, B, E, C, F); x.drawImage(P[j].c, P[j].x, P[j].y); x.restore(); });
    } },
    siapa: { nama: 'Kamu tipe apa?', k: .5, acak: true, ajak: 'Lagi ngacak, jangan kedip...', contoh: {}, lukis: kartuAcak('KAMU ITU...', [LIME, INK], TIPE) },
    tangis: { nama: 'Nangis lebay', k: .6, gerak: true, ajak: 'Buka mulut, nangis sekencengnya!', contoh: { buka: .4, sedih: 1 }, lukis: (x, M, o) => {
      let deras = 0; M.forEach(m => { const n = jepit(.35 + .65 * Math.max(m.e.buka, m.e.sedih)) * (.55 + .75 * o.k); deras = Math.max(deras, m.e.buka); lokal(x, m, l => [l.matL, l.matR].forEach(([a, b], i) => {
        const q = i ? 1 : -1, w = .13 * n + .03, L = .5 + .75 * n, tepi = (v, s) => a + q * (.02 + .16 * Math.min(1, v * 1.5) * v) + s * w * (.55 + .6 * v) + .012 * Math.sin(v * 14 - o.t * 9 + i);
        bulat(x, a, b + .045, .115, .05); isi(x, 'rgba(120,205,255,.55)'); x.beginPath(); for (let v = 0; v <= 1.001; v += .1) x.lineTo(tepi(v, -1), b + .05 + v * L); for (let v = 1; v >= -.001; v -= .1) x.lineTo(tepi(v, 1), b + .05 + v * L); x.closePath(); const g = x.createLinearGradient(0, b, 0, b + L); g.addColorStop(0, 'rgba(170,228,255,.86)'); g.addColorStop(.75, 'rgba(70,170,255,.8)'); g.addColorStop(1, 'rgba(70,170,255,.35)'); isi(x, g, .012, 'rgba(255,255,255,.85)');
        for (let j = 0; j < 4; j++) { const v = (o.t * 1.3 + j / 4 + i * .1) % 1; x.beginPath(); x.moveTo(tepi(v, -.35 + (j % 3) * .35), b + .05 + v * L); x.lineTo(tepi(Math.min(1, v + .14), -.35 + (j % 3) * .35), b + .05 + Math.min(1, v + .14) * L); isi(x, null, .016, 'rgba(255,255,255,.9)'); }
        for (let j = 0; j < 7; j++) { const v = (o.t * 1.7 + acak(j + i * 9)) % 1, u = tepi(1, 0) + (acak(j + 3) - .5) * .5 * v + q * .12 * v, y = b + .05 + L - .16 * Math.sin(v * Math.PI) + .12 * v * v; bulat(x, u, y, .024 * (1 - v * .5)); isi(x, 'rgba(150,215,255,.95)', .006, '#fff'); }
        [[-.03, -.02, .026], [.03, .01, .015]].forEach(([c, d, r]) => { bulat(x, a + c, b + d, r); isi(x, 'rgba(255,255,255,.95)'); });
      })); });
      if (deras > .3) { const y0 = o.H * (1 - .2 * deras * (.5 + o.k)); x.beginPath(); x.moveTo(0, o.H); for (let i = 0; i <= 40; i++) x.lineTo(o.W * i / 40, y0 + o.H * .012 * Math.sin(i * .7 + o.t * 4)); x.lineTo(o.W, o.H); x.closePath(); const g = x.createLinearGradient(0, y0, 0, o.H); g.addColorStop(0, 'rgba(120,210,255,.72)'); g.addColorStop(1, 'rgba(30,120,230,.82)'); isi(x, g, o.H * .008, 'rgba(255,255,255,.9)'); }
    } },
    naga: { nama: 'Napas naga', k: .6, gerak: true, ajak: 'Buka mulut, semburin apinya!', contoh: { buka: 1 }, lukis: (x, M, o) => M.forEach(m => {
      lokal(x, m, l => {
        [-1, 1].forEach(q => di(x, q * .3, m.atas + .08, () => { x.beginPath(); x.moveTo(-.1, .08); x.quadraticCurveTo(-.08, -.22, .2, -.42); x.quadraticCurveTo(.16, -.14, .12, .1); x.closePath(); const g = x.createLinearGradient(0, -.4, 0, .1); g.addColorStop(0, '#ffe9a8'); g.addColorStop(1, '#2fae6b'); isi(x, g, .026); x.beginPath(); x.moveTo(-.04, -.07); x.lineTo(.09, -.03); x.moveTo(.0, -.17); x.lineTo(.12, -.13); isi(x, null, .016); }, 0, q, 1));
        for (let i = -1; i < 2; i++) di(x, i * .13, m.atas + .02, () => { x.beginPath(); x.moveTo(-.07, .08); x.lineTo(0, -.16 + .04 * Math.abs(i)); x.lineTo(.07, .08); x.closePath(); isi(x, '#46d487', .024); }, i * .12);
        if (m.e.buka < .3) [l.hidL, l.hidR].forEach(([a, b], i) => { for (let j = 0; j < 6; j++) { const v = (o.t * .6 + j / 6) % 1, q = i ? 1 : -1; bulat(x, a + q * (.03 + v * .3), b + .04 + .05 * Math.sin(v * 5) - v * .1, .025 + v * .07); isi(x, `rgba(235,235,245,${.6 * (1 - v)})`); } });
      });
      if (m.e.buka >= .3) {
        const a = (m.p.mulA[0] + m.p.mulB[0]) / 2, b = (m.p.mulA[1] + m.p.mulB[1]) / 2, L = m.s * (1.1 + 1.3 * o.k) * (.5 + .5 * m.e.buka), dx = jepit(m.l.hid[0] * 3, -.8, .8), sudut = m.a + Math.PI / 2 - dx, n = 70, bola = []; for (let i = 0; i < n; i++) bola.push([(o.t * 1.5 + i / n) % 1, i]); bola.sort((p, q) => q[0] - p[0]);
        pendar(x, a, b, L * 1.2, 'rgba(255,120,0,.4)', 'rgba(255,80,0,0)');
        bola.forEach(([v, i]) => { const e = sudut + (acak(i) - .5) * .95 * (.35 + v), r = m.s * (.07 + .34 * Math.sqrt(v)) * (.75 + .5 * acak(i + 40)), u = a + Math.cos(e) * L * v, w = b + Math.sin(e) * L * v, z = Math.pow(1 - v, .7); const [c, d] = v < .22 ? ['255,250,210', '255,190,40'] : v < .52 ? ['255,205,60', '255,110,10'] : v < .8 ? ['255,120,20', '225,40,10'] : ['120,50,50', '60,40,50']; pendar(x, u, w, r, `rgba(${c},${.85 * z + .1})`, `rgba(${d},0)`); });
        for (let i = 0; i < 16; i++) { const v = (o.t * 1.1 + acak(i + 80)) % 1, e = sudut + (acak(i + 9) - .5) * 1.7; bulat(x, a + Math.cos(e) * L * 1.35 * v, b + Math.sin(e) * L * 1.35 * v, m.s * .016 * (1 - v * .6)); isi(x, `rgba(255,220,90,${1 - v})`); }
      }
    }) },
    malaikat: { nama: 'Baik atau jahat', k: .6, gerak: true, ajak: 'Senyum jadi malaikat, cemberut jadi iblis!', contoh: { senyum: 1 }, lukis: (x, M, o) => M.forEach(m => {
      const baik = m.e.senyum > .3; x.save(); x.globalCompositeOperation = baik ? 'screen' : 'multiply'; pendar(x, m.x, m.y, m.s * 2.4, baik ? `rgba(255,236,170,${.38 * o.k})` : `rgba(255,70,60,${.75 * o.k})`, baik ? 'rgba(255,220,140,0)' : 'rgba(255,255,255,0)'); x.restore();
      lokal(x, m, () => {
        if (baik) { di(x, 0, m.atas - .2 + .03 * Math.sin(o.t * 2.4), () => { x.shadowColor = '#ffe27a'; x.shadowBlur = m.s * .16; bulat(x, 0, 0, .42, .12); isi(x, null, .085, '#ffd23f'); x.shadowBlur = 0; bulat(x, 0, 0, .42, .12); isi(x, null, .035, '#fffbe0'); }); for (let i = 0; i < 9; i++) { const v = (o.t * .35 + acak(i)) % 1; di(x, (acak(i + 5) - .5) * 1.9, m.atas + .1 + v * 1.1, () => { bintang(x, .06 * Math.sin(v * Math.PI) + .012, 4, .22); isi(x, '#fff8cf'); }, i); } }
        else { [-1, 1].forEach(q => di(x, q * .27, m.atas + .13, () => { x.beginPath(); x.moveTo(-.12, .05); x.bezierCurveTo(-.1, -.2, .12, -.2, .1, -.44); x.bezierCurveTo(.32, -.22, .2, .02, .12, .07); x.quadraticCurveTo(0, .0, -.12, .05); const g = x.createLinearGradient(0, -.44, 0, .06); g.addColorStop(0, '#3b0010'); g.addColorStop(.5, '#e0122f'); g.addColorStop(1, '#ff5a4d'); isi(x, g, .026); x.beginPath(); x.moveTo(-.02, -.06); x.quadraticCurveTo(.06, -.14, .13, -.24); isi(x, null, .02, 'rgba(255,255,255,.55)'); }, 0, q * (.8 + .4 * o.k), .8 + .4 * o.k)); for (let i = 0; i < 12; i++) { const v = (o.t * .5 + acak(i)) % 1; bulat(x, (acak(i + 5) - .5) * 2, .9 - v * 1.7, .022 * (1 - v)); isi(x, i % 2 ? '#ff7a1a' : '#ffcf3a'); } }
      });
    }) },
    bucin: { nama: 'Bucin parah', k: .6, gerak: true, ajak: 'Senyum, matamu jadi love!', contoh: { senyum: 1 }, lukis: (x, M, o) => M.forEach(m => lokal(x, m, l => {
      [[l.pipL, -1], [l.pipR, 1]].forEach(([[a, b], q]) => { pendar(x, a, b + .02, .2, `rgba(255,60,110,${.35 + .35 * o.k})`, 'rgba(255,60,110,0)'); [[-.05, .0, .03], [.045, -.03, .022], [.03, .06, .026]].forEach(([c, d, r], i) => di(x, a + c * q, b + d, () => { hati(x, r); isi(x, '#ff2e6d'); }, (i - 1) * .3)); });
      if (m.e.senyum > .3) [l.matL, l.matR].forEach(([a, b], i) => di(x, a, b, () => { hati(x, .19); const g = x.createLinearGradient(0, -.2, 0, .2); g.addColorStop(0, '#ff6b9d'); g.addColorStop(1, '#f1004f'); isi(x, g, .024); bulat(x, -.075, -.075, .035, .024); isi(x, 'rgba(255,255,255,.9)'); }, (i ? 1 : -1) * .08, 1 + .12 * Math.sin(o.t * 7)));
      const n = Math.round(10 + 14 * o.k) * (m.e.senyum > .3 ? 1 : .5); for (let i = 0; i < n; i++) { const v = (o.t * (.22 + .2 * acak(i)) + acak(i + 3)) % 1, q = i % 2 ? 1 : -1; di(x, q * (.62 + .5 * acak(i + 7)) + .05 * Math.sin(o.t * 2 + i), .85 - v * 1.9, () => { hati(x, (.04 + .06 * acak(i + 1)) * Math.sin(Math.min(1, v * 1.4) * Math.PI * .8 + .3)); isi(x, ['#ff2e6d', '#ff8fb8', '#ffd1e2'][i % 3], .012); }, .3 * Math.sin(o.t * 2 + i * 2)); }
    })) },
    banyak: { nama: 'Muka nyebar', k: .5, gerak: true, ajak: 'Pasang muka paling aneh!', contoh: { senyum: 1 }, lukis: (x, M, o) => M.forEach((m, j) => {
      const p = potong(o.asal, m), n = Math.round(4 + 6 * o.k); for (let i = 0; i < n; i++) { const e = i * TAU / n + o.t * .5 + j, z = .42 + .14 * Math.sin(i * 2.1 + o.t * 2), a = m.x + Math.cos(e) * m.s * 1.18, b = m.y + m.s * .1 + Math.sin(e) * m.s * 1.05; di(x, a, b, () => x.drawImage(p.c, -p.r, -p.r), .5 * Math.sin(o.t * 2.2 + i * 1.7) - m.a, z); }
    }) },
    kupu: { nama: 'Kupu-kupu', k: .5, gerak: true, ajak: 'Goyang kepala, kupunya ngikut!', contoh: {}, lukis: (x, M, o) => M.forEach(m => lokal(x, m, l => {
      const W = [['#ff7ac0', '#ffc2e2'], ['#6bb8ff', '#c3e4ff'], ['#a77bff', '#dccbff'], ['#ffc83d', '#fff0b8']], n = Math.round(5 + 6 * o.k); for (let i = 0; i < n; i++) { const e = i * TAU / n + o.t * .7, d = Math.sin(e), u = .12 + .05 * d + .03 * acak(i); x.save(); if (d < 0) { x.beginPath(); x.rect(-9, -9, 18, 18); x.ellipse(0, .08, .56, .8, 0, 0, TAU); x.clip('evenodd'); } di(x, Math.cos(e) * .92, -.42 + d * .2 + .1 * Math.sin(o.t * 1.6 + i * 2) + (i % 2) * .16, () => kupu(x, u, Math.sin(o.t * 11 + i), W[i % 4]), .35 * Math.sin(o.t + i)); x.restore(); }
      di(x, l.hid[0], l.hid[1] - .06, () => kupu(x, .075, .75 + .25 * Math.sin(o.t * 5), W[1])); for (let i = 0; i < 10; i++) di(x, (acak(i) - .5) * 2.1, -.95 + acak(i + 4) * 1.5, () => { bintang(x, .045 * Math.abs(Math.sin(o.t * 2 + i)), 4, .2); isi(x, '#fff'); });
    })) },
    laser: { nama: 'Mata laser', k: .6, gerak: true, ajak: 'Angkat alis, tembak lasernya!', contoh: { alis: 1 }, lukis: (x, M, o) => M.forEach(m => {
      const tembak = m.e.alis > .3, z = m.s * (.7 + .6 * o.k), g = .92 + .08 * Math.sin(o.t * 40), arah = m.a + Math.PI / 2 - jepit(m.l.hid[0] * 3, -.8, .8), jauh = o.W + o.H;
      [m.p.matL, m.p.matR].forEach(([a, b], i) => {
        if (tembak) { const e = arah + (i ? -.3 : .3), garis = (w, c) => { x.beginPath(); x.moveTo(a, b); x.lineTo(a + Math.cos(e) * jauh, b + Math.sin(e) * jauh); x.lineCap = 'round'; x.lineWidth = w * z * g; x.strokeStyle = c; x.stroke(); }; garis(.26, 'rgba(255,0,40,.22)'); garis(.15, 'rgba(255,0,40,.55)'); garis(.085, '#ff2b3f'); garis(.035, '#fff'); }
        pendar(x, a, b, z * (tembak ? .42 : .26), 'rgba(255,40,50,.95)', 'rgba(255,0,30,0)'); di(x, a, b, () => { bulat(x, 0, 0, z * (tembak ? .75 : .42), z * .018); isi(x, 'rgba(255,90,90,.85)'); }, m.a); pendar(x, a, b, z * .1, '#fff', 'rgba(255,200,200,0)');
      });
    }) },
  };
  for (const n in EFEK) EFEK[n].muka = true;
  // Efek muka ditaruh paling depan karena paling seru dicoba
  const D = JP.efek.DAFTAR, lama = { ...D }; for (const n in D) delete D[n]; Object.assign(D, EFEK, lama);

  // ---------- Keadaan permainan (undian, soal, kacamata) ----------
  const baru = () => Math.floor(Math.random() * 9000) + 1;
  const mulai = (f, lama = 2200) => ({ n: baru(), u: 0, t0: performance.now(), lama }), akhir = () => ({ n: baru(), u: 1 });
  // Dipanggil tiap gambar kamera. bunyi(nada) untuk suara kecil
  function langkah(f, M, kini, bunyi) {
    const d = D[f.id], s = f.s; if (!s) return;
    if (d.acak) { const u = jepit((kini - s.t0) / s.lama), b = f.id === 'redflag' ? 3 : 14; if (Math.floor(u * b) !== Math.floor(s.u * b)) bunyi(u >= 1 ? 990 : 480 + u * 260); s.u = u; }
    if (f.id === 'kacamata') { const k = M.some(m => m.e.kedip > .5); if (k && !s.k) { s.n++; bunyi(820); } s.k = k; }
    if (d.tanya) { const rasio = M.map(m => Math.atan2((m.p.matR[1] - m.p.matL[1]) * f.r, m.p.matR[0] - m.p.matL[0])), p = rasio.some(a => Math.abs(a) > .17); if (p && !s.p) { s.p = kini; bunyi(880); } else if (!p) { if (s.p && kini - s.p > 700 && !s.tahan) { s.n++; bunyi(620); } s.p = 0; } }
  }

  // ---------- Muka kartun untuk gambar tombol ----------
  const kartunan = {};
  function kartun(id) {
    if (kartunan[id]) return kartunan[id]; const c = document.createElement('canvas'), x = c.getContext('2d'), e = { buka: 0, senyum: 0, alis: 0, sedih: 0, kedip: 0, ...(EFEK[id].contoh || {}) }, papan = EFEK[id].acak || EFEK[id].tanya; c.width = c.height = 240; const l = x.createLinearGradient(0, 0, 240, 240); l.addColorStop(0, '#ffe08a'); l.addColorStop(1, '#ff9ec6'); x.fillStyle = l; x.fillRect(0, 0, 240, 240); x.lineJoin = x.lineCap = 'round';
    const satu = (cx, cy, s, kulit, rambut, bibir) => {
      const a = e.miring || 0, q = (u, v) => [(cx + (u * Math.cos(a) - v * Math.sin(a)) * s) / 240, (cy + (u * Math.sin(a) + v * Math.cos(a)) * s) / 240], bk = .035 + .15 * e.buka;
      x.save(); x.translate(cx, cy); x.rotate(a); x.scale(s, s); x.beginPath(); x.ellipse(0, .1, .66, .8, 0, 0, TAU); isi(x, rambut, .03); x.fillRect(-.66, .1, 1.32, 1.3); bulat(x, 0, 1.5, .85, .55); isi(x, '#7a4dff', .03); bulat(x, 0, .16, .5, .62); isi(x, kulit, .03); x.beginPath(); x.moveTo(-.5, -.02); x.quadraticCurveTo(-.3, -.5, .1, -.34); x.quadraticCurveTo(.4, -.3, .5, .0); x.quadraticCurveTo(.42, -.62, 0, -.62); x.quadraticCurveTo(-.45, -.6, -.5, -.02); isi(x, rambut);
      [-.22, .22].forEach(u => { bulat(x, u, 0, .085, .1); isi(x, '#fff', .02); bulat(x, u, .01, .05, .06); isi(x, INK); bulat(x, u - .015, -.015, .018); isi(x, '#fff'); x.beginPath(); x.moveTo(u - .09, -.17 - .05 * e.alis); x.quadraticCurveTo(u, -.22 - .06 * e.alis, u + .09, -.17 - .05 * e.alis); isi(x, null, .03, rambut); }); x.beginPath(); x.moveTo(-.02, .22); x.quadraticCurveTo(.03, .27, .04, .21); isi(x, null, .022);
      x.beginPath(); const y = .42, t = .07 * e.senyum - .06 * e.sedih; if (e.buka > .2) { x.ellipse(0, y + .03, .12 + .03 * e.senyum, bk, 0, 0, TAU); isi(x, '#7c1030', .024); bulat(x, 0, y + .03 + bk * .5, .07, bk * .35); isi(x, '#ff7a93'); } else { x.moveTo(-.13, y - t * .6); x.quadraticCurveTo(0, y + t * 1.8, .13, y - t * .6); isi(x, null, .04, bibir); } x.restore();
      const p = { matL: q(-.22, 0), matR: q(.22, 0), hid: q(0, .22), dahi: q(0, -.4), dagu: q(0, .78), sisL: q(-.5, .1), sisR: q(.5, .1), mulA: q(0, y - bk), mulB: q(0, y + bk), mulL: q(-.13, y), mulR: q(.13, y), pipL: q(-.3, .22), pipR: q(.3, .22), hidL: q(-.05, .25), hidR: q(.05, .25) }; return { p, oval: OVAL.map((_, i) => q(.5 * Math.sin(i * TAU / 36), .16 - .6 * Math.cos(i * TAU / 36))), e };
    };
    simpanan.set(c, e.dua ? [satu(66, 112, 92, '#ffd2ae', '#3a2233', '#d6285a'), satu(174, 112, 92, '#b97a4f', '#f7c43c', '#7c1030')] : [papan ? satu(120, 172, 104, '#ffd2ae', '#3a2233', '#d6285a') : satu(120, 124, 128, '#ffd2ae', '#3a2233', '#d6285a')]); return kartunan[id] = c;
  }

  // Menggambar hiasan muka di atas hasil rumus. asal: kanvas polos sebelum dihias, dipakai efek yang menyalin muka
  function lukis(x, W, H, f, M) { const d = D[f.id]; if (!d || !d.lukis) return; let asal = null; if (f.id === 'tukar' || f.id === 'banyak') { asal = document.createElement('canvas'); asal.width = W; asal.height = H; asal.getContext('2d').drawImage(x.canvas, 0, 0); } x.save(); d.lukis(x, M.map(m => kePiksel(m, W, H)), { W, H, k: f.k, t: f.t || 0, s: f.s || { n: 1, u: 1 }, asal }); x.restore(); }
  // Arah foto dibalik: posisi mukanya ikut, dan pilihan kiri kanan tetap di kepala yang miring ke arahnya
  const balikEfek = f => f && D[f.id] && D[f.id].tanya && f.s ? { ...f, s: { ...f.s, tukar: !f.s.tukar } } : f;
  JP.muka = { muat, siap: () => !!alat.video, lacak, foto, angka, lukis, langkah, mulai, akhir, kartun, balikEfek, dari: s => simpanan.get(s) || [], ada: s => simpanan.has(s), taruh: (s, m) => { if (m) simpanan.set(s, m); return s; }, balikan: m => m.map(balikMuka).reverse(), lupa: () => { terakhir = []; } };
})();

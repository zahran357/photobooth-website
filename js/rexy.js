// REXYBRAW 3D di halaman depan. Karakter milik Rexybraw, modelnya sama dengan yang ada di landing page Rexybraw.
// Ketuk kepala: marah. Elus kepala: nyaman. Ketuk badan: lompat. Ketuk kaki: geli. Geser: berputar.
JP.pasangRexy = (cv, { kata, saatLompat = () => {} }) => {
  const T = window.THREE, diam = JP.hidup.diam(), m = diam ? 0 : 1;
  const R = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }), scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, .1, 100);
  scene.add(new T.HemisphereLight(0xffffff, 0x2a4a48, .75), new T.AmbientLight(0xffffff, .2));
  const terang = new T.DirectionalLight(0xfff4e6, .44); terang.position.set(3, 5, 6); scene.add(terang);
  const belakang = new T.DirectionalLight(0x5ff5ee, .35); belakang.position.set(-4, 3, -4); scene.add(belakang);

  // ---------- Model ----------
  const M = c => new T.MeshLambertMaterial({ color: c }), B = (c, o = 1) => new T.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o, side: T.DoubleSide });
  const emas = new T.MeshStandardMaterial({ color: 0xf4bb2a, metalness: .65, roughness: .3, emissive: 0x4a3000, side: T.DoubleSide });
  const C = { kulit: 0xf0bf93, rambut: 0x4a2c19, rambut2: 0x6b4227, kaus: 0x1fb3ad, kaus2: 0x178f8a, celana: 0x2a3247, sepatu: 0x161616, mata: 0x3a2010, alis: 0x2a140a, mulut: 0x5a1f16 };
  const grup = (induk, x, y, z, bagian) => { const g = new T.Group(); g.position.set(x, y, z); if (bagian) g.userData.bagian = bagian; induk.add(g); return g; };
  const kotak = (g, w, h, d, c, x, y, z, rot = 0) => { const k = new T.Mesh(new T.BoxGeometry(w, h, d), M(c)); k.position.set(x, y, z); k.rotation.z = rot; g.add(k); return k; };
  const tempel = (g, geo, mat, x = 0, y = 0, z = 0) => { const k = new T.Mesh(geo, mat); k.position.set(x, y, z); g.add(k); return k; };

  const rexy = grup(scene, 0, -.1, 0), badan = grup(rexy, 0, 0, 0, 'badan');
  const kaki = grup(badan, 0, 1.15, 0, 'kaki');
  const [kakiL, kakiR] = [-1, 1].map(s => { const g = grup(kaki, s * .32, 0, 0); kotak(g, .58, 1.15, .62, C.celana, 0, -.55, 0); kotak(g, .6, .2, .7, C.sepatu, 0, -1.05, .04); return g; });
  const atas = grup(badan, 0, 1.15, 0, 'badan');
  kotak(atas, 1.3, 1.35, .7, C.kaus, 0, .7, 0); kotak(atas, .62, .08, .72, C.kaus2, 0, 1.35, 0);
  const lambang = new T.Shape(); lambang.moveTo(-.13, .15); lambang.lineTo(.13, .15); lambang.lineTo(.13, 0); lambang.quadraticCurveTo(.12, -.12, 0, -.18); lambang.quadraticCurveTo(-.12, -.12, -.13, 0); lambang.closePath();
  tempel(atas, new T.ExtrudeGeometry(lambang, { depth: .03, bevelEnabled: false }), M(0xf4f6f6), .33, .97, .35);
  tempel(atas, new T.CircleGeometry(.075, 4), B(0x18c8dc), .33, .96, .385).scale.set(.75, 1, 1);
  const [lenganL, lenganR] = [-1, 1].map(s => {
    const g = grup(atas, s * .95, 1.27, 0); kotak(g, .6, .48, .64, C.kaus, 0, -.22, 0); kotak(g, .62, .08, .66, C.kaus2, 0, -.46, 0); kotak(g, .52, .4, .56, C.kulit, 0, -.67, 0);
    const siku = grup(g, 0, -.86, 0); kotak(siku, .5, .52, .54, C.kulit, 0, -.25, 0); g.userData.siku = siku; return g;
  });
  const sikuL = lenganL.userData.siku, sikuR = lenganR.userData.siku;

  const kepala = grup(atas, 0, 1.43, 0, 'kepala');
  kotak(kepala, 1.12, 1.08, 1.02, C.kulit, 0, .56, 0); kotak(kepala, 1.22, .32, 1.12, C.rambut, 0, 1.18, -.02); kotak(kepala, 1.22, .9, .22, C.rambut, 0, .72, -.5);
  [-.6, .6].forEach(x => kotak(kepala, .16, .6, 1, C.rambut, x, .86, -.05));
  [[-.38, .95, .34, .3, .5], [-.08, .98, .3, .24, .12], [.2, .96, .32, .3, -.3], [.44, .98, .26, .22, -.4]].forEach(([x, y, w, h, r]) => kotak(kepala, w, h, .16, C.rambut, x, y, .52, r));
  [[-.3, 1.36, .6], [.05, 1.4, -.2], [.34, 1.35, -.5]].forEach(([x, y, r]) => kotak(kepala, .34, .22, .5, C.rambut2, x, y, .1, r));
  const mahkota = grup(kepala, 0, 1.5, 0); mahkota.rotation.z = -.08; tempel(mahkota, new T.CylinderGeometry(.5, .5, .2, 5, 1, true), emas);
  for (let i = 0; i < 5; i++) { const a = (i + .5) / 5 * Math.PI * 2; tempel(mahkota, new T.ConeGeometry(.16, .42, 4), emas, Math.sin(a) * .42, .28, Math.cos(a) * .42); tempel(mahkota, new T.SphereGeometry(.045, 8, 8), B(0xe8f8ff), Math.sin(a) * .5, 0, Math.cos(a) * .5); }

  // ---------- Wajah ----------
  const wajah = grup(kepala, 0, .56, .515), datar = (w, h, mat, x, y, z) => tempel(wajah, new T.PlaneGeometry(w, h), mat, x, y, z);
  const lengkung = (r, t, sudut, c) => tempel(wajah, new T.TorusGeometry(r, t, 6, 20, sudut), B(c));
  const bentukBintang = new T.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? .04 : .1, a = i / 10 * Math.PI * 2 + Math.PI / 2; bentukBintang[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
  const mata = [-.24, .24].map(x => {
    const tutup = lengkung(.09, .022, Math.PI, C.mata); tutup.position.set(x, 0, .006);
    const pusing = grup(wajah, x, .04, .007); [.085, .05, .02].forEach((r, i) => { tempel(pusing, new T.TorusGeometry(r, .014, 5, 18, Math.PI * 1.5), B(C.mata)).rotation.z = i * 2.1; });
    return { x, putih: datar(.24, .2, B(0xffffff), x, .05, .001), hitam: datar(.12, .15, B(C.mata), x, .04, .003), kilau: datar(.04, .04, B(0xffffff), x + .025, .08, .005), tutup, pusing, bintang: tempel(wajah, new T.ShapeGeometry(bentukBintang), B(0xf4bb2a), x, .04, .007) };
  });
  const alis = [-1, 1].map(s => datar(.3, .07, B(C.alis), s * .24, .24, .002)), pipi = [-1, 1].map(s => datar(.14, .06, B(0xf37a66, .35), s * .34, -.1, .002));
  const nyengir = new T.Shape(); nyengir.moveTo(-.2, 0); nyengir.lineTo(.2, 0); nyengir.quadraticCurveTo(.18, -.2, 0, -.2); nyengir.quadraticCurveTo(-.18, -.2, -.2, 0);
  const mulut = { senyum: lengkung(.16, .022, Math.PI * .75, 0x8a3b2a), cemberut: lengkung(.13, .024, Math.PI * .7, 0x8a3b2a), nyengir: tempel(wajah, new T.ShapeGeometry(nyengir), B(C.mulut), 0, -.1, .004), o: tempel(wajah, new T.CircleGeometry(.07, 16), B(C.mulut), 0, -.2, .004), keriting: grup(wajah, 0, -.2, .004) };
  mulut.senyum.rotation.z = Math.PI * 1.125; mulut.senyum.position.set(.04, -.12, .004); mulut.cemberut.rotation.z = Math.PI * .15; mulut.cemberut.position.set(0, -.3, .004); mulut.o.scale.set(.8, 1.15, 1);
  tempel(mulut.nyengir, new T.PlaneGeometry(.34, .05), B(0xffffff), 0, -.025, .001); tempel(mulut.nyengir, new T.CircleGeometry(.07, 12, 0, Math.PI), B(0xe0605a), 0, -.19, .001);
  for (let i = 0; i < 4; i++) tempel(mulut.keriting, new T.TorusGeometry(.045, .016, 5, 10, Math.PI), B(0x8a3b2a), -.135 + i * .09).rotation.z = i % 2 ? Math.PI : 0;

  // ---------- Ekspresi ----------
  // alis: [miring, naik]. Kalimat dipilih acak dari kata
  const EKSPRESI = {
    biasa: { alis: [.22, 0], mulut: 'senyum', pipi: .35 },
    marah: { alis: [-.55, -.05], mata: .85, hitam: .7, mulut: 'cemberut', pipi: 0, kata: ['Aduh! Kepalaku jangan dipukul!', 'Hei! Mahkotaku hampir jatuh!'] },
    nyaman: { alis: [.35, .03], tutup: 2, mulut: 'senyum', pipi: 1, kata: ['Hehe... enak dielus...', 'Lagi dong, lagi...'] },
    geli: { alis: [.4, .04], tutup: 2, mulut: 'nyengir', pipi: .7, kata: ['Hahaha geli!', 'Ampun, ampun!'] },
    lompat: { alis: [.3, .04], mata: 1.1, hitam: 1.1, mulut: 'nyengir', pipi: .5, kata: ['Yuhuu! Ayo foto!', 'Halo, aku Rexy!', 'Mantap!'] },
    joget: { alis: [.35, .05], mulut: 'nyengir', pipi: .5, bintang: 1, kata: ['Joget dulu sebelum foto!'] },
    cekrek: { alis: [.15, .03], tutup: 1, mulut: 'senyum', pipi: .6, kata: ['Cekrek! Pose dulu.'] },
    semangat: { alis: [-.3, -.02], mulut: 'nyengir', pipi: .2, kata: ['Pilih yang mana, ya?', 'Undian dimulai!'] },
    takut: { alis: [.5, .08], mata: 1.3, hitam: .45, mulut: 'o', pipi: 0, kata: ['Kaget! Lampunya silau!'] },
    pusing: { alis: [.35, .06], pusing: 1, mulut: 'keriting', pipi: 0, kata: ['Wuaaa... dunia berputar...'] },
  };
  let kini = 'biasa', sampai = 0, lompat = -1, goyang = 0, putar = 0, laju = 0, meter = 0, lihatX = 0, lihatY = 0, cx = 0, cy = 0, terakhir = 0, kedip = 0, bebas = true;
  const sekarang = { miring: .22, naik: 0, mata: 1, hitam: 1, pipi: .35 }, L = (a, b, k) => a + (b - a) * k;
  function ekspresi(nama, ms = 1700, bicara = true) {
    kini = nama; sampai = ms ? performance.now() + ms : Infinity; const k = EKSPRESI[nama].kata; if (bicara && k) kata(k[Math.floor(Math.random() * k.length)]);
    if (nama === 'lompat' && !diam) { lompat = 0; saatLompat(); }
  }
  function langkah(t, waktu) {
    if (waktu > sampai) { kini = 'biasa'; sampai = Infinity; }
    const e = EKSPRESI[kini];
    if (waktu - terakhir > 3500) { lihatX = Math.sin(t * .7) * .6 * m; lihatY = Math.sin(t * .43) * .25 * m; }
    cx += (lihatX - cx) * .12; cy += (lihatY - cy) * .12;
    sekarang.miring = L(sekarang.miring, e.alis[0], .2); sekarang.naik = L(sekarang.naik, e.alis[1], .2); sekarang.mata = L(sekarang.mata, e.mata || 1, .2); sekarang.hitam = L(sekarang.hitam, e.hitam || 1, .2); sekarang.pipi = L(sekarang.pipi, e.pipi, .1);
    alis.forEach((a, i) => { a.rotation.z = (i ? -1 : 1) * sekarang.miring; a.position.y = .24 + sekarang.naik; }); pipi.forEach(p => { p.material.opacity = sekarang.pipi; });
    const q = waktu > kedip ? Math.min(1, (waktu - kedip) / 140) : 0; if (q >= 1) kedip = waktu + 2000 + Math.random() * 3000; const buka = q ? Math.max(.08, Math.abs(1 - 2 * q)) : 1;
    mata.forEach((o, i) => {
      const tutup = e.tutup === 2 || (e.tutup === 1 && !i); o.putih.visible = !tutup && !e.pusing; o.hitam.visible = o.kilau.visible = !tutup && !e.pusing && !e.bintang; o.tutup.visible = tutup;
      o.pusing.visible = !!e.pusing; o.pusing.rotation.z = -t * 8; o.bintang.visible = !!e.bintang; o.bintang.rotation.z = t * 3;
      o.putih.scale.set(sekarang.mata, sekarang.mata * buka, 1); o.hitam.scale.set(sekarang.hitam, sekarang.hitam * buka, 1); o.kilau.scale.setScalar(sekarang.hitam);
      o.hitam.position.set(o.x + cx * .06, .04 - cy * .04, .003); o.kilau.position.set(o.x + .025 + cx * .06, .08 - cy * .04, .005);
    });
    for (const n in mulut) mulut[n].visible = n === e.mulut;

    const napas = Math.sin(t * 2) * .03 * m; let hx = cy * .35, hy = cx * .55, hz = 0, naik = napas, hadap = cx * .15, lz = -.08 - napas, rz = .08 + napas, lx = 0, rx = Math.sin(t * 1.3) * .06 * m, sl = 0, sr = 0, oleng = 0;
    if (kini === 'nyaman') { hz = Math.sin(t * 2.5) * .12 * m + .15; hx = .12; }
    if (kini === 'marah') { lz = -.35; rz = .35; lx = rx = -.3; hx = -.1; }
    if (kini === 'geli') { naik += Math.abs(Math.sin(t * 18)) * .08 * m; hz = Math.sin(t * 16) * .1 * m; }
    if (kini === 'joget') { const g = Math.sin(t * 7) * m; naik += Math.abs(g) * .18; lz = -2.4 + g * .4; rz = 2.4 - g * .4; hz = g * .12; }
    if (kini === 'cekrek') { rz = 2.6; rx = -.4; hz = -.15; }
    if (kini === 'semangat') { rz = 2.9 + Math.sin(t * 9) * .2 * m; lz = -.2; lx = -.5; }
    if (kini === 'takut') { lx = rx = -1.2; lz = .3; rz = -.3; hx = -.15; hy += Math.sin(t * 50) * .03 * m; }
    if (kini === 'lompat' && lompat < 0) { lz = -2.3; rz = 2.3; }
    if (kini === 'pusing') { oleng = Math.sin(t * 3) * .16 * m; lz = -.7; rz = .7; sl = sr = -.4; hz = Math.sin(t * 3.6) * .2 * m; }
    if (goyang > 0) { hy += Math.sin(t * 40) * .15 * goyang * m; goyang = Math.max(0, goyang - .03); }
    kepala.rotation.x = L(kepala.rotation.x, hx, .2); kepala.rotation.y = L(kepala.rotation.y, hy, .2); kepala.rotation.z = L(kepala.rotation.z, hz, .2); badan.position.y = naik; badan.rotation.y = L(badan.rotation.y, hadap, .15); rexy.rotation.z = L(rexy.rotation.z, oleng, .1);
    lenganL.rotation.z = L(lenganL.rotation.z, lz, .12); lenganR.rotation.z = L(lenganR.rotation.z, rz, .12); lenganL.rotation.x = L(lenganL.rotation.x, lx, .12); lenganR.rotation.x = L(lenganR.rotation.x, rx, .12); sikuL.rotation.x = L(sikuL.rotation.x, sl, .12); sikuR.rotation.x = L(sikuR.rotation.x, sr, .12);
    // Bahu ikut merapat saat tangan terangkat supaya tidak terlihat lepas
    [[lenganL, -1], [lenganR, 1]].forEach(([g, s]) => { g.position.x = s * (.95 - .3 * Math.min(1, Math.abs(Math.sin(g.rotation.z)))); });
    mahkota.rotation.y = Math.sin(t * .8) * .15 * m;
    putar += laju; laju *= .94; meter = Math.abs(laju) > .1 ? meter + Math.abs(laju) : Math.max(0, meter - .05); if (meter > 32) { meter = 0; laju = 0; ekspresi('pusing', 3400); }
    rexy.position.y = -.1; rexy.rotation.y = -.18 + putar;
    if (lompat >= 0) { lompat += 1 / 50; const p = Math.min(1, lompat), s = Math.sin(p * Math.PI); rexy.position.y = -.1 + s * .7; rexy.rotation.y += p * Math.PI * 2; lenganL.rotation.z = -.08 - s * 2.2; lenganR.rotation.z = .08 + s * 2.2; if (p >= 1) lompat = -1; }
  }

  // ---------- Kamera ----------
  const bingkai = (w, h, dekat) => { cam.aspect = w / h; const z = dekat ? 7.6 : 12.4, y = dekat ? 3.15 : 2.08; cam.position.set(0, y + .3, Math.max(z, z * .62 / cam.aspect)); cam.lookAt(0, y, 0); cam.updateProjectionMatrix(); };
  const pas = () => { const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; R.setPixelRatio(Math.min(2, devicePixelRatio)); R.setSize(w, h, false); bingkai(w, h, false); };
  new ResizeObserver(pas).observe(cv); pas();
  // Foto Rexy dengan pose tertentu. Tanpa latar kalau warna kosong
  function potret(pose, w, h, warna, dekat = true) {
    const simpan = [kini, sampai, lompat, putar, laju, goyang, kedip, terakhir, lihatX, lihatY], t = 1.9; kini = pose; sampai = Infinity; lompat = -1; putar = pose === 'cekrek' ? .3 : 0; laju = goyang = 0; kedip = Infinity; terakhir = Infinity; lihatX = lihatY = 0;
    for (let i = 0; i < 70; i++) langkah(t, 0); R.setPixelRatio(1); R.setSize(w, h, false); bingkai(w, h, dekat); R.render(scene, cam);
    const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); if (warna) { x.fillStyle = warna; x.fillRect(0, 0, w, h); } x.drawImage(cv, 0, 0);
    [kini, sampai, lompat, putar, laju, goyang, kedip, terakhir, lihatX, lihatY] = simpan; pas(); R.render(scene, cam); return c;
  }

  // ---------- Sentuhan ----------
  const lihat = e => { const r = cv.getBoundingClientRect(); lihatX = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / (innerWidth * .45))); lihatY = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height * .3) / (innerHeight * .45))); terakhir = performance.now(); };
  addEventListener('pointermove', lihat, { passive: true }); addEventListener('pointerdown', lihat, { passive: true });
  const sinar = new T.Raycaster(), titik = new T.Vector2();
  const bagian = e => { const r = cv.getBoundingClientRect(); titik.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); sinar.setFromCamera(titik, cam); const k = sinar.intersectObject(rexy, true)[0]; let o = k && k.object; while (o && !o.userData.bagian) o = o.parent; return o ? o.userData.bagian : null; };
  let tahan = null, elus = { n: 0, arah: 0, x: 0, t: 0 };
  cv.addEventListener('pointerdown', e => { if (!bebas) return; tahan = { x: e.clientX, y: e.clientY, lx: e.clientX, putar: bagian(e) !== 'kepala', elus: false }; elus.n = 0; if (tahan.putar) { laju = 0; cv.setPointerCapture(e.pointerId); } });
  cv.addEventListener('pointermove', e => {
    if (!bebas) return; if (tahan && tahan.putar) { const d = e.clientX - tahan.lx; tahan.lx = e.clientX; if (Math.abs(e.clientX - tahan.x) > 8) { laju = d * .012; putar += laju; } return; }
    if (bagian(e) !== 'kepala') { elus.n = 0; return; } const w = performance.now(), d = e.clientX - elus.x; if (w - elus.t > 700) elus.n = 0;
    if (Math.abs(d) > 4) { const a = Math.sign(d); if (elus.arah && a !== elus.arah) { elus.n++; elus.t = w; } elus.arah = a; elus.x = e.clientX; }
    if (elus.n >= (tahan ? 2 : 4)) { if (kini !== 'nyaman') ekspresi('nyaman'); else sampai = w + 1200; if (tahan) tahan.elus = true; elus.n = 1; }
  });
  cv.addEventListener('pointerup', e => {
    const a = tahan; tahan = null; if (!bebas || !a || a.elus || Math.hypot(e.clientX - a.x, e.clientY - a.y) > 12) return;
    const b = bagian(e); if (b === 'kepala') { ekspresi('marah'); goyang = 1; } else if (b === 'kaki') ekspresi('geli', 1400); else if (b) ekspresi('lompat', 1500);
  });
  cv.addEventListener('pointercancel', () => { tahan = null; });

  // Berhenti menggambar kalau Rexy tidak terlihat, supaya baterai hemat
  let terlihat = false, jalan = 0; const jam = new T.Clock();
  const ulang = () => { jalan = 0; if (!terlihat || document.hidden) return; langkah(jam.getElapsedTime(), performance.now()); R.render(scene, cam); jalan = requestAnimationFrame(ulang); };
  new IntersectionObserver(l => { terlihat = l[l.length - 1].isIntersecting; if (terlihat && !jalan) ulang(); }).observe(cv);
  document.addEventListener('visibilitychange', () => { if (terlihat && !jalan) ulang(); });
  return { ekspresi, potret, kunci: v => { bebas = !v; tahan = null; if (v) putar = laju = 0; } };
};

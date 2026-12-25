// LATAR HIDUP di halaman depan. Gambar lanskapnya ada di js/lanskap.js.
// Panggung latar menempel di layar, jadi saat halaman digulir kotanya bergeser, langitnya berganti waktu, dan kartunya berayun.
// Isi satu benda: [stiker, gerak, tinggi dalam %, ukuran px, lama gerak dalam detik, mulai dalam detik]
// Gerak: 'kanan' dan 'kiri' menyeberangi langit, 'jalan' menyusuri tanah, 'naik', 'apung', 'jatuh'. Untuk tiga terakhir angka mulai berarti posisi kiri dalam %.
(function () {
  const svg = (w, h, isi) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'>${isi}</svg>`)}")`;
  const G = `stroke='#2b2028' stroke-width='5' stroke-linejoin='round'`, balon = (a, b) => [140, 190, `<g ${G}><path d='M70 6q60 2 60 60-6 40-42 74H52Q16 106 10 66 10 8 70 6z' fill='${a}'/><path d='M70 6q-34 60-12 134h24Q104 66 70 6z' fill='${b}'/><path d='M54 140l2 18M86 140l-2 18' fill='none'/><rect x='48' y='156' width='44' height='28' rx='6' fill='#c98a4a'/></g>`];
  // Benda khusus latar yang tidak ada di menu stiker
  const KHUSUS = {
    balon1: balon('#ff6a6a', '#fff3d0'), balon2: balon('#ffc62e', '#49b0d8'), balon3: balon('#3fb59a', '#fff3d0'),
    pesawat: [420, 110, `<g ${G}><path d='M4 34h150l14 22-14 22H4l14-22z' fill='#ffd24a'/><path d='M168 56h60' fill='none'/><path d='M228 52l-6-30h20l14 22h108q36 4 40 20-8 16-44 18H258q-26-4-30-30z' fill='#fff'/><path d='M300 62h48l-40 42h-24z' fill='#e0433f'/><path d='M300 46l-14-28h18l28 28z' fill='#e0433f'/><circle cx='372' cy='58' r='7' fill='#8fd8f0'/></g><text x='86' y='67' font-family='Arial' font-weight='900' font-size='27' text-anchor='middle' fill='#8e1431'>CEKREK!</text>`],
    lampionterbang: [90, 120, `<circle cx='45' cy='62' r='45' fill='#ffb347' opacity='.22'/><path d='M22 30q23-22 46 0l-6 60H28z' fill='#ffb347'/><path d='M34 24q-6 34 0 66h22q6-32 0-66-11-6-22 0z' fill='#ffe08a'/><path d='M28 90h34v7H28z' fill='#c9682e'/>`],
  };
  const DUNIA = [['pesawat', 'kanan', 9, 230, 34, -6], ['balon1', 'apung', 20, 128, 7, 94], ['balon2', 'apung', 34, 92, 6, 5], ['balon3', 'apung', 13, 66, 8, 20], ['sakura', 'jatuh', 0, 30, 13, 22], ['sakura', 'jatuh', 0, 24, 17, 48], ['sakura', 'jatuh', 0, 28, 15, 78], ['bikun', 'jalan', 0, 118, 30, 0], ['bajaj', 'jalan', 0, 92, 22, -12], ['busmerah', 'jalan', 0, 112, 36, -22], ['sepeda', 'jalan', 0, 88, 44, -34]];
  const KAMPUS = [['lampionterbang', 'naik', 0, 58, 21, 6], ['lampionterbang', 'naik', 0, 38, 28, 18], ['lampionterbang', 'naik', 0, 46, 24, 84], ['lampionterbang', 'naik', 0, 62, 19, 93], ['lampionterbang', 'naik', 0, 34, 31, 68], ['lampionterbang', 'naik', 0, 40, 26, 36], ['pesawatkertas', 'kanan', 16, 70, 17, -4], ['mhs-ui', 'jalan', 0, 120, 38, 0], ['mhs-ugm2', 'jalan', 0, 120, 38, -5], ['mhs-itb2', 'jalan', 0, 120, 34, -16], ['mhs-unj2', 'jalan', 0, 120, 36, -27]];
  const url = n => { const k = KHUSUS[n]; return k ? svg(...k).slice(5, -2) : JP.stickerURL(n); };
  const buat = (tag, kelas, gaya) => { const e = document.createElement(tag); e.className = kelas; Object.entries(gaya || {}).forEach(([k, v]) => e.style.setProperty(k, v)); return e; };
  const diam = () => JP.hidup.diam(), semua = [];

  JP.suasana = nama => {
    const w = buat('div', 'suasana'), s = buat('div', 'panggungLatar'), malam = nama === 'kampus', ls = JP.lanskap; w.setAttribute('aria-hidden', 'true'); w.append(s);
    const langit2 = buat('i', 'langit2'), surya = buat('i', malam ? 'bulan' : 'matahari'), cat = buat('canvas', 'percik'), lapis = [];
    const tengah = malam ? null : buat('i', 'langitTengah'); if (tengah) s.append(tengah); s.append(langit2); if (malam) s.append(buat('i', 'taburan', { 'background-image': ls.bintang() }));
    s.append(surya); if (!malam) s.append(buat('i', 'mendung', { 'background-image': ls.awan() }));
    ls[nama]().forEach(([gambar, W, H, tinggi, bawah, dalam], n) => { const e = buat('i', 'lapisan', { 'background-image': gambar, '--w': W / H, '--h': tinggi, bottom: bawah + 'px' }); s.append(e); lapis.push({ e, W, H, tinggi, dalam }); if (malam && n === 1) s.append(cat, buat('i', 'lampuSorot'), buat('i', 'lampuSorot dua')); });
    s.append(buat('i', 'tanah')); if (malam) s.append(buat('i', 'penonton', { 'background-image': ls.penonton() })); else s.append(buat('i', 'senja'), cat);
    const senja = s.querySelector('.senja');
    (malam ? KAMPUS : DUNIA).forEach(([id, gerak, y, u, d, m]) => {
      const e = buat('span', 'benda-latar g-' + gerak, { '--y': y + '%', '--u': u + 'px', '--d': d + 's', '--x': m + '%', '--m': (m < 0 ? m : 0) + 's', '--n': -(m * 7 % d) + 's' }), im = buat('img', ''); im.src = url(id); im.alt = ''; im.draggable = false; e.append(im);
      malam && gerak === 'jalan' ? s.querySelector('.penonton').before(e) : s.append(e);
      // Bisa diketuk: bendanya melompat dan berputar
      im.addEventListener('pointerdown', () => im.animate([{ transform: 'none' }, { transform: 'translateY(-46px) rotate(200deg) scale(1.25)' }, { transform: 'rotate(360deg)' }], { duration: 640, easing: 'cubic-bezier(.3,.8,.4,1)' }));
    });
    const o = { w, s, cat, malam, lapis, langit2, tengah, surya, senja, butir: [], tampak: false, p: -1, nanti: 0, mx: 0 }; semua.push(o);
    lihat.observe(w); return w;
  };

  // Animasi hanya jalan saat bagiannya terlihat, supaya HP tidak cepat panas
  const lihat = new IntersectionObserver(l => { l.forEach(x => { x.target.classList.toggle('tampak', x.isIntersecting); const o = semua.find(q => q.w === x.target); o.tampak = x.isIntersecting; o.p = -1; if (o.tampak) ukur(o); }); mulai(); });
  function ukur(o) {
    o.vw = o.s.clientWidth; o.vh = o.s.clientHeight; const c = o.cat; c.width = o.vw; c.height = o.vh; o.p = -1;
    const jarak = Math.max(300, o.w.clientHeight - innerHeight);
    o.lapis.forEach(l => { const lebar = l.W / l.H * l.tinggi / 100 * o.vh; l.geser = Math.min(Math.max(260, lebar - o.vw), jarak * 1.05) * l.dalam; l.e.style.width = o.vw + l.geser + 60 + 'px'; });
  }
  addEventListener('resize', () => semua.forEach(o => o.tampak && ukur(o)));

  // ---------- Kembang api dan kelopak ----------
  const API = [['#ffd24a', '#fff3b0'], ['#ff6f91', '#ffd0dc'], ['#5fe0d0', '#d5fff8'], ['#7fb2ff', '#e0ecff'], ['#ff9a4a', '#ffe0b8']], KELOPAK = ['#ff8fb0', '#ffd24a', '#ffffff', '#5fc9b0', '#ff7a5f'];
  const ledak = (o, x, y, z = 1) => { const [a, b] = API[Math.floor(Math.random() * 5)], n = 60, cincin = Math.random() < .35; for (let i = 0; i < n; i++) { const t = i / n * Math.PI * 2, v = (cincin ? 330 : 90 + Math.random() * 310) * z; o.butir.push({ x, y, vx: Math.cos(t) * v, vy: Math.sin(t) * v, u: 1, k: i % 4 ? a : b, d: .62 + Math.random() * .3 }); } };
  const roket = (o, x, y) => o.butir.push({ x, y: o.vh * .82, vx: 0, vy: -(o.vh * .82 - y) / .75, roket: y, u: 1, k: '#ffe9b0', d: .2 });
  const tabur = (o, x, y) => { for (let i = 0; i < 30; i++) { const t = Math.random() * Math.PI * 2, v = 90 + Math.random() * 260; o.butir.push({ x, y, vx: Math.cos(t) * v, vy: Math.sin(t) * v - 160, u: 1, k: KELOPAK[i % 5], d: .45, r: Math.random() * 6, kertas: 5 + Math.random() * 6 }); } };
  function percik(o, dt, kini) {
    if (o.malam && kini > o.nanti) { if (o.nanti) roket(o, o.vw * (Math.random() < .5 ? .04 + Math.random() * .24 : .72 + Math.random() * .24), o.vh * (.12 + Math.random() * .3)); o.nanti = kini + 900 + Math.random() * 1300; }
    if (!o.butir.length) return; const c = o.cat.getContext('2d'); c.globalAlpha = 1; c.clearRect(0, 0, o.vw, o.vh); c.lineWidth = 3.4; c.lineCap = 'round';
    o.butir = o.butir.filter(b => {
      const px = b.x, py = b.y; b.x += b.vx * dt; b.y += b.vy * dt;
      if (b.roket) { if (b.y <= b.roket) { ledak(o, b.x, b.roket, Math.min(1, o.vw / 900 + .35)); return false; } }
      else { b.vx *= 1 - 1.5 * dt; b.vy = b.vy * (1 - 1.5 * dt) + (b.kertas ? 420 : 95) * dt; b.u -= b.d * dt; if (b.u <= 0) return false; }
      c.globalAlpha = Math.min(1, b.u * 1.6);
      if (b.kertas) { b.r += dt * 7; c.fillStyle = b.k; c.save(); c.translate(b.x, b.y); c.rotate(b.r); c.scale(1, Math.cos(b.r * 1.7)); c.fillRect(-b.kertas / 2, -b.kertas / 2, b.kertas, b.kertas * 1.4); c.restore(); }
      else { c.strokeStyle = b.k; c.beginPath(); c.moveTo(px - b.vx * .035, py - b.vy * .035); c.lineTo(b.x, b.y); c.stroke(); }
      return true;
    });
    if (!o.butir.length) c.clearRect(0, 0, o.vw, o.vh);
  }
  // Mengetuk langit menyalakan kembang api atau menabur kertas warna
  addEventListener('click', e => { const b = e.target.closest && e.target.closest('.babak'); if (!b || diam() || e.target.closest('button,a')) return; const o = semua.find(q => b.contains(q.w)); if (!o) return; const r = o.cat.getBoundingClientRect(); (o.malam ? ledak : tabur)(o, e.clientX - r.left, e.clientY - r.top); });

  // ---------- Gerak mengikuti gulir dan kursor ----------
  let jalan = 0, lalu = 0, tetikus = 0, gulir = scrollY, ayun = 0, laju = 0, ayunTerakhir = 0; const lembut = v => v * v * (3 - 2 * v);
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') tetikus = e.clientX / innerWidth - .5; }, { passive: true });
  function atur(o) {
    const r = o.w.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - o.vh))); o.mx += (tetikus - o.mx) * .08;
    if (Math.abs(p - o.p) < .0004 && Math.abs(o.mx - o.mxl) < .002) return; o.p = p; o.mxl = o.mx; const q = lembut(p);
    o.lapis.forEach(l => { l.e.style.transform = `translate3d(${(-p * l.geser - 30 - o.mx * 50 * l.dalam).toFixed(1)}px,0,0)`; });
    // Siang ke jingga lewat langit merah muda, supaya warnanya tidak kusam di tengah jalan
    o.langit2.style.opacity = o.tengah ? Math.max(0, q * 2 - 1) : q; if (o.tengah) o.tengah.style.opacity = Math.min(1, q * 2.4);
    o.surya.style.transform = o.malam ? `translate3d(0,${((1 - q) * 34).toFixed(2)}vh,0)` : `translate3d(${(-q * 14).toFixed(2)}vw,${(q * 46).toFixed(2)}vh,0)`; if (o.senja) o.senja.style.opacity = Math.max(0, q * 1.5 - .5);
  }
  function langkah(kini) {
    const dt = Math.min(.04, (kini - lalu) / 1000 || .016); lalu = kini; const ada = semua.filter(o => o.tampak && o.w.clientHeight);
    ada.forEach(o => { atur(o); if (!diam()) percik(o, dt, kini); });
    // Kartu yang tergantung ikut berayun saat halaman digulir
    const v = scrollY - gulir; gulir = scrollY; if (!diam()) { laju += (Math.max(-60, Math.min(60, v)) * 5 - ayun * 70) * dt - laju * 3.2 * dt; ayun += laju * dt; if (Math.abs(ayun) < .02 && Math.abs(laju) < .05) ayun = laju = 0; }
    if (Math.abs(ayun - ayunTerakhir) > .015 || (!ayun && ayunTerakhir)) { ayunTerakhir = ayun; ada.forEach(o => o.w.parentNode.style.setProperty('--ayun', Math.max(-7, Math.min(7, ayun)).toFixed(2) + 'deg')); }
    jalan = ada.length ? requestAnimationFrame(langkah) : 0;
  }
  function mulai() { if (!jalan && semua.some(o => o.tampak)) { lalu = performance.now(); gulir = scrollY; jalan = requestAnimationFrame(langkah); } }

  // ---------- Tali lampu tempat kartu digantung ----------
  const WARNA = ['#ffd24a', '#ff7a6b', '#6fe0c0', '#ffb0d0', '#8cc4ff'];
  JP.gantung = babak => {
    const NS = 'http://www.w3.org/2000/svg', g = document.createElementNS(NS, 'svg'); g.setAttribute('class', 'tali'); g.setAttribute('aria-hidden', 'true'); babak.append(g);
    const kartu = [...babak.querySelectorAll('.gantung')]; kartu.forEach((k, i) => k.style.setProperty('--miring', [-1.6, 1.2, -.7, 1.8, -1.3, .8][i % 6] + 'deg')); let lama = '';
    const hitung = () => {
      const W = babak.clientWidth; if (!W) return; const baris = new Map(); kartu.forEach(k => { const y = k.offsetTop; baris.set(y, [...(baris.get(y) || []), k]); });
      const kunci = W + ':' + [...baris].map(([y, l]) => y + '/' + l.length); if (kunci === lama) return; lama = kunci;
      const A = Math.min(46, 14 + W * .02); let isi = '';
      baris.forEach((l, y) => {
        const y0 = y - 24, di = x => 4 * A * (x / W) * (1 - x / W); l.forEach(k => k.style.setProperty('--turun', di(k.offsetLeft + k.offsetWidth / 2).toFixed(1) + 'px'));
        isi += `<path d="M0 ${y0}Q${W / 2} ${y0 + 2 * A} ${W} ${y0}" fill="none" stroke="#3a2430" stroke-width="5"/>`; const n = Math.round(W / 58);
        for (let i = 0; i < n; i++) { const x = (i + .5) * W / n, b = y0 + di(x), k = WARNA[i % 5]; isi += `<g class="lampu l${i % 3}"><circle cx="${x}" cy="${b + 17}" r="19" fill="${k}" opacity=".28"/><rect x="${x - 4}" y="${b}" width="8" height="9" fill="#3a2430"/><path d="M${x} ${b + 28}q-9-6-7-14 2-6 7-6t7 6q2 8-7 14z" fill="${k}"/><circle cx="${x - 2}" cy="${b + 14}" r="2.4" fill="#fff"/></g>`; }
      });
      g.setAttribute('height', babak.clientHeight); g.innerHTML = isi;
    };
    new ResizeObserver(hitung).observe(babak);
  };
})();

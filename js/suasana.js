// LATAR ANIMASI tiap bagian di halaman depan. Semua hiasannya memakai stiker yang sudah ada dan bergerak lewat CSS.
// Isi satu benda: [stiker atau file, gerak, tinggi dalam %, ukuran px, lama gerak dalam detik, mulai dalam detik]
// Gerak: 'kanan' dan 'kiri' menyeberangi layar, 'jalan' menyusuri tanah, 'apung', 'jatuh', 'pantul'. Untuk tiga terakhir angka mulai berarti posisi kiri dalam %.
(function () {
  const svg = (w, h, isi) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'>${isi}</svg>`)}")`;
  const awan = (x, y, s, k = '#fff') => `<g fill='${k}' transform='translate(${x} ${y}) scale(${s})'><rect x='-70' y='-8' width='140' height='26' rx='13'/><circle cx='-28' cy='-10' r='24'/><circle cx='10' cy='-20' r='32'/><circle cx='42' cy='-6' r='20'/></g>`;
  const bintang = k => `<path fill='${k}' d='M0-14l4 10 10 4-10 4-4 10-4-10-10-4 10-4z'/>`;
  const jendela = (x, y, w, h, k) => { let s = ''; for (let b = y + 14; b < y + h - 12; b += 24) for (let a = x + 10; a < x + w - 10; a += 20) if ((a * 7 + b * 3) % 5 > 1) s += `<rect x='${a}' y='${b}' width='9' height='13' fill='${k}'/>`; return s; };
  const gedung = (daftar, k, lampu) => daftar.map(([x, w, h]) => `<rect x='${x}' y='${200 - h}' width='${w}' height='${h}' fill='${k}'/>${lampu ? jendela(x, 200 - h, w, h, lampu) : ''}`).join('');
  const LATAR = {
    dunia: {
      lapis: [[svg(900, 520, awan(120, 90, 1) + awan(520, 220, 1.3) + awan(780, 60, .8) + awan(260, 400, 1.1) + awan(720, 440, .9)), 900, 70]],
      // Monas, pagoda, menara, dan kota di garis tanah
      tanah: [svg(1200, 200, `<g fill='#86c3dc'>${gedung([[0, 60, 70], [66, 46, 110], [250, 60, 90], [316, 40, 60], [560, 70, 80], [636, 44, 130], [800, 50, 70], [1040, 60, 100], [1106, 90, 64]], '#86c3dc')}<path d='M150 200l18-24h10l4-120q5-20 10 0l4 120h10l18 24zM420 200v-36h-20l24-22h-14l24-24h-12l28-30 28 30h-12l24 24h-14l24 22h-20v36zM720 200q14-60 18-140l4-34 4 34q4 80 18 140h-12q-10-34-20 0zM900 200v-20h14v-60h-20v-12h110v12h-20v60h14v20zM905 100q44-26 88 0z'/></g>`), 200, '#5fae72'],
      benda: [['bikun', 'jalan', 0, 104, 34, 0], ['bajaj', 'jalan', 0, 84, 26, -14], ['busmerah', 'jalan', 0, 100, 40, -25], ['pesawat', 'kanan', 7, 190, 30, -4], ['balon1', 'apung', 24, 110, 7, 91], ['balon2', 'apung', 62, 84, 6, 63], ['sakura', 'jatuh', 0, 30, 13, 22], ['sakura', 'jatuh', 0, 24, 17, 48], ['sakura', 'jatuh', 0, 28, 15, 78], ['lampion', 'apung', 74, 70, 5, 4]],
    },
    kampus: {
      lapis: [[svg(360, 360, `<g fill='none' stroke='#e9b04a' stroke-width='5' stroke-linecap='round' stroke-linejoin='round' opacity='.55'><path d='M40 60l34-16 34 16-34 16zM56 70v18q18 10 36 0V70M220 40h54v42h-54zM220 54h54M150 190l40-40 14 14-40 40-18 4zM290 200l8 18 20 2-15 13 5 20-18-11-18 11 5-20-15-13 20-2zM50 270q0-22 22-22t22 22M50 270h44M190 300q14-14 28 0t28 0'/></g>`), 360, 60]],
      tanah: [svg(1000, 200, `<g fill='#8fcf8a'><circle cx='60' cy='150' r='56'/><circle cx='120' cy='130' r='66'/><circle cx='620' cy='150' r='60'/><circle cx='690' cy='134' r='52'/><circle cx='940' cy='150' r='58'/></g><path d='M260 200v-70h-16l70-44h-24l60-36 60 36h-24l70 44h-16v70z' fill='#e0a27a'/>${jendela(270, 130, 170, 70, '#fff3c9')}<path d='M760 200v-90h-20l70-60 70 60h-20v90z' fill='#e8b98a'/>${jendela(766, 110, 90, 90, '#fff3c9')}`), 200, '#5fae5a'],
      benda: [['mhs-kuning', 'jalan', 0, 96, 38, 0], ['mhs-cokelat2', 'jalan', 0, 96, 38, -4], ['mhs-biru2', 'jalan', 0, 96, 34, -16], ['mhs-hijau2', 'jalan', 0, 96, 36, -27], ['sepeda', 'jalan', 0, 90, 20, -9], ['pesawatkertas', 'kanan', 12, 78, 15, -2], ['pesawatkertas', 'kiri', 48, 58, 19, -8], ['pesawatkertas', 'kanan', 72, 66, 17, -12], ['topitoga', 'apung', 5, 92, 6, 92], ['tumpukbuku', 'apung', 45, 84, 7, 95]],
    },
    pahlawan: {
      sorot: true,
      lapis: [[svg(600, 600, [[50, 80], [210, 40], [380, 130], [540, 60], [120, 260], [300, 320], [480, 280], [60, 460], [240, 520], [420, 460], [560, 540]].map(([x, y], i) => `<g transform='translate(${x} ${y}) scale(${i % 3 ? .55 : 1})'>${bintang(i % 2 ? '#ffe58a' : '#fff')}</g>`).join('')), 600, 80]],
      tanah: [svg(1000, 200, gedung([[0, 80, 120], [84, 60, 180], [148, 90, 90], [242, 50, 150], [296, 100, 110], [400, 64, 190], [468, 84, 130], [556, 60, 80], [620, 90, 160], [714, 56, 100], [774, 90, 184], [868, 60, 120], [932, 68, 150]], '#171033', '#ffd24a')), 200, '#0d0820'],
      benda: [['petir', 'terbang', 16, 120, 17, 0], ['samudra', 'terbang', 58, 100, 21, -9], ['ufo', 'kiri', 6, 116, 23, -6], ['meteor', 'meteor', 0, 80, 9, 70], ['meteor', 'meteor', 0, 56, 12, 30], ['bayang', 'apung', 40, 100, 6, 94], ['robotjahat', 'jalan', 0, 130, 46, -10]],
    },
    mainan: {
      lapis: [[svg(320, 320, `<g opacity='.8'><path d='M80 40q34 0 34 32-4 26-24 40H70Q50 98 46 72q0-32 34-32z' fill='#fff'/><path d='M70 40q-10 40-2 72h24q8-32-2-72z' fill='#ff9fb0'/><rect x='70' y='118' width='20' height='14' rx='3' fill='#fff'/><g transform='translate(240 70) scale(1.6)'>${bintang('#fff')}</g><g transform='translate(90 240) scale(1.4)'>${bintang('#fff3a0')}</g><path d='M240 190l26 34-26 40-26-40z' fill='#fff'/><path d='M240 264q14 16 0 30' stroke='#fff' stroke-width='5' fill='none'/></g>`), 320, 50]],
      tanah: [svg(400, 60, `<rect width='400' height='60' fill='#d99a5c'/><path d='M0 4h400M0 32h400M120 4v28M300 32v28' stroke='#a8683a' stroke-width='4'/>`), 60, '#d99a5c'],
      benda: [['kereta', 'jalan', 0, 330, 30, 0], ['mobilan', 'jalan', 0, 80, 18, -11], ['bola1', 'pantul', 0, 60, 1.5, 88], ['bola2', 'pantul', 0, 44, 1.2, 60], ['robotkaleng', 'apung', 12, 110, 5, 92], ['kelinciastro', 'kanan', 38, 100, 26, -8], ['gasing', 'putar', 70, 74, 4, 95], ['roket', 'kiri', 60, 90, 20, -3]],
    },
  };
  // Benda khusus latar yang tidak ada di menu stiker
  const G = `stroke='#2b2028' stroke-width='5' stroke-linejoin='round'`, balon = (a, b) => [140, 190, `<g ${G}><path d='M70 6q60 2 60 60-6 40-42 74H52Q16 106 10 66 10 8 70 6z' fill='${a}'/><path d='M70 6q-34 60-12 134h24Q104 66 70 6z' fill='${b}'/><path d='M54 140l2 18M86 140l-2 18' fill='none'/><rect x='48' y='156' width='44' height='28' rx='6' fill='#c98a4a'/></g>`];
  const bola = (a, b) => [100, 100, `<g ${G}><circle cx='50' cy='50' r='44' fill='${a}'/><path d='M50 6q-40 44 0 88 40-44 0-88z' fill='${b}'/></g>`];
  const gerbong = (x, k) => `<rect x='${x}' y='60' width='84' height='46' rx='6' fill='${k}'/><circle cx='${x + 20}' cy='112' r='14' fill='#ffd24a'/><circle cx='${x + 64}' cy='112' r='14' fill='#ffd24a'/><path d='M${x + 84} 92h16'/>`;
  const KHUSUS = {
    balon1: balon('#ff6a6a', '#fff3d0'), balon2: balon('#ffc62e', '#49b0d8'), bola1: bola('#ff5f5f', '#fff'), bola2: bola('#3b8fd6', '#ffd24a'),
    pesawat: [420, 110, `<g ${G}><path d='M4 34h150l14 22-14 22H4l14-22z' fill='#ffd24a'/><path d='M168 56h60' fill='none'/><path d='M228 52l-6-30h20l14 22h108q36 4 40 20-8 16-44 18H258q-26-4-30-30z' fill='#fff'/><path d='M300 62h48l-40 42h-24z' fill='#e0433f'/><path d='M300 46l-14-28h18l28 28z' fill='#e0433f'/><circle cx='372' cy='58' r='7' fill='#8fd8f0'/></g><text x='86' y='67' font-family='Arial' font-weight='900' font-size='27' text-anchor='middle' fill='#8e1431'>CEKREK!</text>`],
    kereta: [420, 130, `<g ${G}>${gerbong(6, '#ff7f9f')}${gerbong(106, '#49b0d8')}${gerbong(206, '#7ed08a')}<path d='M306 30h50v30h44q14 4 14 24v22H306z' fill='#e8403f'/><rect x='316' y='40' width='28' height='22' fill='#cdeffa'/><path d='M376 60V34h-8l6-14h22l6 14h-8v26z' fill='#2f3a5c'/><circle cx='330' cy='110' r='17' fill='#ffd24a'/><circle cx='386' cy='112' r='14' fill='#ffd24a'/><circle cx='48' cy='44' r='17' fill='#e8b277'/><path d='M34 32l-4-12 14 6M62 32l4-12-14 6' fill='#e8b277'/><circle cx='42' cy='44' r='2'/><circle cx='54' cy='44' r='2'/><path d='M130 58l18-34 18 34z' fill='#ffd24a'/><circle cx='248' cy='44' r='17' fill='#ff9d5c'/></g>`],
  };
  const url = n => { const k = KHUSUS[n]; return k ? svg(...k).slice(5, -2) : JP.stickerURL(n); };
  const buat = (tag, kelas, gaya) => { const e = document.createElement(tag); e.className = kelas; Object.entries(gaya || {}).forEach(([k, v]) => e.style.setProperty(k, v)); return e; };

  // Animasi hanya jalan saat bagiannya terlihat, supaya HP tidak cepat panas
  const lihat = new IntersectionObserver(l => l.forEach(x => x.target.classList.toggle('tampak', x.isIntersecting)), { rootMargin: '80px' });
  JP.suasana = nama => {
    const s = LATAR[nama], w = buat('div', 'suasana'); w.setAttribute('aria-hidden', 'true'); if (s.sorot) w.append(buat('i', 'sorot'));
    s.lapis.forEach(([gambar, lebar, lama]) => w.append(buat('i', 'melayang', { 'background-image': gambar, '--l': lebar + 'px', '--d': lama + 's' })));
    const [gambar, tinggi, warna] = s.tanah; w.append(buat('i', 'cakrawala', { 'background-image': gambar, height: tinggi + 'px' }), buat('i', 'tanah', { background: warna }));
    s.benda.forEach(([id, gerak, y, u, d, m]) => {
      const e = buat('span', 'benda-latar g-' + gerak, { '--y': y + '%', '--u': u + 'px', '--d': d + 's', '--x': m + '%', '--m': (m < 0 ? m : 0) + 's', '--n': -(m * 7 % d) + 's' }), im = buat('img', ''); im.src = url(id); im.alt = ''; im.draggable = false; e.append(im); w.append(e);
      // Bisa diketuk: bendanya melompat dan berputar
      im.addEventListener('pointerdown', () => im.animate([{ transform: 'none' }, { transform: 'translateY(-46px) rotate(200deg) scale(1.25)' }, { transform: 'rotate(360deg)' }], { duration: 640, easing: 'cubic-bezier(.3,.8,.4,1)' }));
    });
    lihat.observe(w); return w;
  };
})();

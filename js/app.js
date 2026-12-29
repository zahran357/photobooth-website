// ALUR WEBSITE: beranda, foto, hias, hasil.
(function () {
  const $ = id => document.getElementById(id);
  const el = (tag, attr = {}, ...isi) => {
    const e = document.createElement(tag);
    for (const k in attr) k.startsWith('on') ? e.addEventListener(k.slice(2), attr[k]) : k === 'class' ? (e.className = attr[k]) : e.setAttribute(k, attr[k]);
    e.append(...isi); return e;
  };
  const tekan = (wadah, tombol) => [...wadah.querySelectorAll('[aria-pressed]')].forEach(b => b.setAttribute('aria-pressed', b === tombol));
  const tidur = ms => new Promise(r => setTimeout(r, ms));

  let tpl = null, st = null, foto = [];   // foto disimpan terpisah supaya tetap ada saat ganti template
  let layar = 'beranda', kartuSemua = [];
  const hidup = JP.hidup;

  // ---------- Tema dan nama ----------
  const tema = JP.themes[JP.config.tema] || JP.themes.studio;
  ['latar', 'permukaan', 'tinta', 'redup', 'utama', 'utamaTinta', 'kedua', 'rekam', 'garis'].forEach(k => document.documentElement.style.setProperty('--' + k, tema[k]));
  document.title = JP.config.nama;
  document.head.append(el('meta', { name: 'theme-color', content: tema.latar }));
  document.querySelectorAll('[data-nama]').forEach(e => e.textContent = JP.config.nama);
  $('aba').lastElementChild.textContent = JP.config.seruan;
  // Tulisan nama di halaman depan digambar per huruf supaya bisa melompat. Titik huruf i diganti bintang kilat
  function merek() {
    const nama = JP.config.nama, q = el('canvas').getContext('2d'), U = 200; q.font = `${U}px "Bagel Fat One"`;
    const MIRING = [-5, 3, -3, 4, -4, 5, -2, 4], NAIK = [0, 8, -6, 6, -8, 4, -4, 6]; let x = 24, bawah = '', atas = '';
    [...nama].forEach((h, i) => {
      const w = q.measureText(h).width, y = 196 + NAIK[i % 8], g = `transform="rotate(${MIRING[i % 8]} ${x + w / 2} ${y - 70})"`, aman = h.replace(/[<&]/g, ''), teks = k => `<text x="${x}" y="${y}" ${k}>${aman}</text>`;
      const m = q.measureText('i'), bx = x + w / 2, by = y - m.actualBoundingBoxAscent + 14, bintang = k => h === 'i' ? `<path transform="translate(${bx} ${by})" d="M0-44 11-17 38-28 26-3 48 12 20 17 16 44-3 24-28 38-24 12-50 2-25-10-32-36-9-20z" ${k}/>` : '';
      bawah += `<g ${g}><g class="huruf" data-i="${i}">${[22, 15, 8, 0].map(d => `<g transform="translate(0 ${d})">${teks('')}${bintang('')}</g>`).join('')}</g></g>`;
      atas += `<g ${g}><g class="huruf" data-i="${i}">${teks('fill="url(#emas)"')}<g clip-path="url(#kilap)">${teks('fill="#fff7cf"')}</g>${bintang('fill="#fff" stroke="#e02a4c" stroke-width="7"')}</g></g>`;
      x += w + 7;
    });
    const e = $('merek'); e.setAttribute('aria-label', nama);
    e.innerHTML = `<img src="img/logo.svg" width="256" height="300" alt=""><svg viewBox="0 0 ${Math.ceil(x + 18)} 292" aria-hidden="true" font-family="Bagel Fat One" font-size="${U}"><defs><linearGradient id="emas" gradientUnits="userSpaceOnUse" x1="0" y1="50" x2="0" y2="225"><stop offset=".3" stop-color="#ffe066"/><stop offset=".62" stop-color="#ffc62e"/><stop offset="1" stop-color="#f08a1c"/></linearGradient><clipPath id="kilap"><rect y="0" width="${x}" height="92"/></clipPath></defs><g fill="#33262b" stroke="#33262b" stroke-width="30" stroke-linejoin="round">${bawah}</g>${atas}</svg>`;
    const lompat = (i, jeda = 0) => hidup.diam() || e.querySelectorAll(`[data-i="${i}"]`).forEach(g => g.animate([{ transform: 'none' }, { transform: 'translateY(8px) scale(1.06,.9)' }, { transform: 'translateY(-30px) scale(.96,1.06)' }, { transform: 'none' }], { duration: 520, delay: jeda, easing: 'ease-out' }));
    e.addEventListener('pointerover', v => { const g = v.target.closest('.huruf'); if (g) lompat(g.dataset.i); });
    const logo = e.firstElementChild, semua = () => { [...nama].forEach((_, i) => lompat(i, i * 70)); if (!hidup.diam()) logo.animate([{ rotate: '0deg' }, { rotate: '-14deg', scale: 1.08 }, { rotate: '10deg' }, { rotate: '0deg' }], { duration: 620 }); };
    logo.addEventListener('click', semua); logo.addEventListener('pointerenter', semua); setTimeout(semua, 500);
  }

  // ---------- Pindah layar. Tombol kembali di HP ikut jalan ----------
  const URUT = ['beranda', 'foto', 'hias', 'hasil'];
  let gulirBeranda = 0;
  function tampil(nama) {
    if (layar === 'beranda') gulirBeranda = scrollY;
    if (layar === 'foto' && nama !== 'foto') tutupKamera();
    const arah = Math.sign(URUT.indexOf(nama) - URUT.indexOf(layar));
    layar = nama; URUT.forEach(n => $(n).hidden = n !== nama);
    if (!hidup.diam()) $(nama).animate([{ opacity: 0, translate: `${arah * 36}px 0` }, { opacity: 1, translate: '0 0' }], { duration: 240, easing: 'ease-out' });
    scrollTo(0, nama === 'beranda' ? gulirBeranda : 0);
    const h = $(nama).querySelector('h2'); if (h) h.focus({ preventScroll: true });
    if (nama === 'foto') masukFoto(); if (nama === 'hias') masukHias(); if (nama === 'hasil') masukHasil();
  }
  const maju = nama => { history.pushState({ nama, d: URUT.indexOf(nama) }, ''); tampil(nama); };
  history.replaceState({ nama: 'beranda', d: 0 }, '');
  addEventListener('popstate', e => {
    const n = (e.state && e.state.nama) || 'beranda';
    const penuh = tpl && terisi();
    if (n !== 'beranda' && !tpl || (n === 'hias' || n === 'hasil') && !penuh) { history.replaceState({ nama: 'beranda', d: 0 }, ''); return tampil('beranda'); }
    tampil(n);
  });
  // Penanda langkah di atas tiap layar: Foto, Hias, Simpan
  ['foto', 'hias', 'hasil'].forEach((n, i) => $(n).querySelector('.bar').append(el('ol', { class: 'langkah' }, ...['Foto', 'Hias', 'Simpan'].map((t, j) => el('li', { class: j < i ? 'sudah' : j === i ? 'kini' : '', ...(j === i ? { 'aria-current': 'step' } : {}) }, el('b', {}, String(j + 1)), t)))));
  document.querySelectorAll('[data-kembali]').forEach(b => b.addEventListener('click', () => history.back()));

  // ---------- Beranda ----------
  const NS = 'http://www.w3.org/2000/svg';
  // Tombol jumlah foto di layar kamera dan tab Template
  function tombolJumlah(wadah, pilihan, n, ganti) {
    const g = el('div', { class: 'pil', role: 'group', 'aria-label': 'Jumlah foto' }, ...pilihan.map(i => el('button', { 'aria-pressed': i === n, 'aria-label': `${i} foto`, onclick: e => { if (e.currentTarget.getAttribute('aria-pressed') === 'true') return; tekan(g, e.currentTarget); ganti(i); } }, String(i))));
    wadah.replaceChildren(el('span', {}, 'Jumlah foto'), g); return wadah;
  }
  function galeri() {
    const contoh = JP.samples();
    const kartu = JP.templates.map((t, n) => {
      const L = JP.tata(t), s = JP.newState(t); s.photos = L.slots.map((_, i) => ({ ...contoh[(i + n) % contoh.length] }));
      const c = JP.render(t, s, 680 / L.h);
      const e = el('button', { class: 'kartu ' + (t.grup === 'genz' ? 'tempel' : 'gantung'), style: `--r:${L.w / L.h}` }, el('span', { class: 'muka' }, c), ...(t.cap ? [el('em', { class: 'cap' }, t.cap)] : []), el('strong', {}, t.nama));
      const segarkan = hidup.kartu(e, c, t, s, L, () => pilih(t));
      return { t, e, c, s, segarkan };
    });
    // Salinan kecil untuk undian, supaya tidak ikut berubah saat kartu disentuh kursor
    kartuSemua = kartu.map(k => ({ t: k.t, c: hidup.salin(k.c, 520) }));
    const bagian = ([judul, latar, grup, catatan], n) => {
      const b = el('section', { class: 'babak b-' + latar, id: 'b-' + latar }, latar === 'genz' ? JP.pesta() : JP.suasana(latar), ...(n ? [el('i', { class: 'rol' })] : []), latar === 'genz' ? JP.judulTempel(judul) : el('h2', {}, judul),
        ...(n ? [el('p', {}, catatan)] : [$('bebasJumlah'), pasang]), ...kartu.filter(k => k.t.grup === grup).map(k => k.e)); return b;
    };
    // Kartu pertama: pengunjung memasang wajahnya, lalu semua template ikut berganti
    const pasang = el('button', { class: 'pasang tempel', onclick: bukaWajah }, el('span', { class: 'bingkaiKosong' }, ikonKamera()), el('strong', {}, 'Pasang wajahmu'), el('small', {}, 'Foto sekali, langsung tampil di semua template'));
    const babak = [
      ['Gen Z banget', 'genz', 'genz'],
      ['Keliling dunia', 'dunia', undefined, 'Paspor gak perlu, tinggal pose. Langitnya berubah kalau kamu gulir terus.'],
      ['Anak kampus', 'kampus', 'kampus', 'Kampusmu belum ada? Pakai Kartu Mahasiswa, lalu ganti tulisannya saat menghias. Lambangnya buatan Jepretin, dan bisa kamu ganti dengan file logo asli kampusmu.'],
    ].map(bagian);
    $('galeri').replaceChildren(...babak, dok(babak)); babak.slice(1).forEach(JP.gantung);
    // Tiga foto pengunjung dipasang bergantian, kartunya berbalik satu per satu
    pasangWajah = async daftar => {
      const f = daftar || contoh, kotak = pasang.firstChild; kotak.replaceChildren(daftar ? el('img', { src: daftar[0].mini, alt: '' }) : ikonKamera()); pasang.children[1].textContent = daftar ? 'Ganti wajahnya' : 'Pasang wajahmu'; pasang.children[2].textContent = daftar ? 'Pilih satu template untuk mulai menghias' : 'Foto sekali, langsung tampil di semua template';
      if (layar === 'beranda') babak[0].scrollIntoView({ behavior: hidup.diam() ? 'auto' : 'smooth' }); if (daftar && !hidup.diam()) await tidur(350);
      for (const [n, k] of kartu.entries()) {
        k.s.photos = JP.tata(k.t).slots.map((_, i) => ({ ...f[(i + n) % f.length] })); const m = k.e.querySelector('.muka');
        if (!hidup.diam()) { m.animate([{ transform: 'perspective(800px) rotateY(0)' }, { transform: 'perspective(800px) rotateY(90deg)' }, { transform: 'perspective(800px) rotateY(0)' }], { duration: 420, easing: 'ease-in-out' }); if (n < 9) hidup.suara.bip(440 + n * 55, .07); await tidur(n < 9 ? 110 : 30); }
        setTimeout(() => { k.segarkan(); kartuSemua[n].c = hidup.salin(k.c, 520); }, 90);
      }
    };
  }
  // Menu kecil yang menempel di bawah layar selama daftar template digulir
  function dok(babak) {
    const nama = ['Gen Z', 'Dunia', 'Kampus'], tombol = babak.map((b, i) => el('button', { onclick: () => b.scrollIntoView({ behavior: hidup.diam() ? 'auto' : 'smooth' }) }, nama[i]));
    const nav = el('nav', { id: 'dok', 'aria-label': 'Kategori template' }, ...tombol, el('button', { class: 'gacha', onclick: () => $('acak').click() }, 'Gacha')), tengah = new Set();
    // Menunya baru muncul setelah salah satu bagian sampai di tengah layar
    const lihat = new IntersectionObserver(l => { l.forEach(x => { tengah[x.isIntersecting ? 'add' : 'delete'](x.target); if (x.isIntersecting) tombol.forEach((t, i) => t.setAttribute('aria-current', babak[i] === x.target)); }); nav.toggleAttribute('data-ada', tengah.size > 0); }, { rootMargin: '-50% 0px -49% 0px' }); babak.forEach(b => lihat.observe(b));
    return nav;
  }
  // ---------- Wajah pengunjung di semua template ----------
  let wajah = null, pasangWajah = () => {};
  const ikonKamera = () => { const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 100 80'); s.innerHTML = '<path d="M8 20h20l8-13h28l8 13h20q5 0 5 5v44q0 5-5 5H8q-5 0-5-5V25q0-5 5-5z" fill="#ffc62e" stroke="#33262b" stroke-width="6" stroke-linejoin="round"/><circle cx="50" cy="45" r="17" fill="#fff" stroke="#33262b" stroke-width="6"/><circle cx="50" cy="45" r="7" fill="#e02a4c"/>'; return s; };
  function bukaWajah() {
    hidup.suara.siap(); JP.wajah({
      selesai: (daftar, py) => { wajah = daftar.map(c => buatFoto(c, 0, 0, c.width, c.height, py)); pasangWajah(wajah); },
      kembalikan: wajah && (() => { wajah = null; pasangWajah(null); }),
    });
  }
  $('cobaWajah').addEventListener('click', bukaWajah);
  // Membagikan link website, atau menyalinnya kalau browser tidak punya menu bagikan
  document.querySelectorAll('.ajakTeman').forEach(b => b.addEventListener('click', async () => {
    const link = location.href.split(/[?#]/)[0], asli = b.dataset.asli = b.dataset.asli || b.textContent, bilang = t => { b.textContent = t; setTimeout(() => { b.textContent = asli; }, 2200); };
    try { if (navigator.share) await navigator.share({ title: JP.config.nama, text: 'Cobain photobooth ini, gratis dan langsung dari browser!', url: link }); else { await navigator.clipboard.writeText(link); bilang('Link disalin!'); } } catch (e) { if (e.name !== 'AbortError') bilang(link.replace(/^https?:\/\//, '')); }
  }));
  // Tombol kritik dan saran, hanya muncul kalau kunci formnya sudah diisi di js/config.js
  if (JP.saran.aktif()) {
    const tuju = $('saranRumah'), t = tuju.querySelector('.bukaSaran'); tuju.hidden = $('keSaran').hidden = false; t.addEventListener('click', () => JP.saran.buka());
    // Pintasan dari atas: gulir ke bagian saran, lalu tombolnya membal. Tinggi halaman bisa berubah saat digulir, jadi posisinya dicek lagi
    $('keSaran').addEventListener('click', async () => {
      const diam = hidup.diam(), pas = () => { const r = tuju.getBoundingClientRect(); return r.top >= -4 && r.bottom <= innerHeight + 4; };
      for (let i = 0; i < 4 && !pas(); i++) { tuju.scrollIntoView({ behavior: diam || i > 1 ? 'auto' : 'smooth', block: 'center' }); let y = -1; for (let n = 0; n < 40; n++) { await tidur(90); if (scrollY === y) break; y = scrollY; } }
      if (layar !== 'beranda') return; t.focus({ preventScroll: true }); if (diam) return;
      t.classList.remove('muncul'); void t.offsetWidth; t.classList.add('muncul'); const r = t.getBoundingClientRect(); hidup.hambur(['krom', 'gummy', 'bungasenyum'], r.left + r.width / 2, r.top); hidup.suara.siap(); hidup.suara.bip(880, .12);
    });
    $('nilaiHasil').hidden = false; $('nilaiHasil').append(JP.saran.barisNilai(n => JP.saran.buka(n, tpl ? `${tpl.nama}, ${slots().length} foto` : '')));
  }
  function beranda() {
    new IntersectionObserver(l => $('tiker').classList.toggle('diam', !l[l.length - 1].isIntersecting)).observe($('tiker'));
    JP.mood($('mood'));
    const n = JP.templates.length; $('tiker').firstElementChild.innerHTML = [...Array(4)].map(() => [`${n} template`, 'gratis selamanya', 'tanpa login', 'fotomu gak ke mana-mana', '18 efek muka interaktif', 'jumlah foto bebas', 'bikin stiker sendiri'].map((t, i) => `<b>${t}</b><img src="${JP.stickerURL(['krom', 'boba', 'gummy', 'cd', 'bungasenyum', 'digicam'][i])}" alt="">`).join('')).join('');
    galeri();
    hidup.teman(document.querySelector('.kepala'));
    if (dalamApp) $('bebasJumlah').before(el('p', { class: 'info' }, `Kamu membuka ini dari dalam aplikasi. Supaya kamera dan download lancar, buka menu titik tiga lalu pilih buka di ${IOS ? 'Safari' : 'Chrome'}.`));
  }
  // Bilik Rexy di bagian atas. Model 3D dimuat belakangan supaya daftar template muncul lebih dulu
  function bilik() {
    const ruang = el('img', { src: 'img/ruang.svg' });
    // Foto Rexy di strip memakai latar ruangan yang sama dengan di bilik
    const potretRuang = p => { const c = rexy.potret(p, 600, 560, null), k = el('canvas', { width: 600, height: 560 }), x = k.getContext('2d'); if (ruang.naturalWidth) x.drawImage(ruang, 285, 95, 330, 308, 0, 0, 600, 560); x.drawImage(c, 0, 0); return k; };
    const lampu = [...$('aba').children], nyalakan = n => lampu.forEach((e, i) => e.classList.toggle('nyala', i === n));
    const cv = $('rexy'), kata = $('kataRexy'); let jam = 0, rexy = null, sibuk = false;
    const bilang = t => { kata.textContent = t; kata.classList.add('nyala'); clearTimeout(jam); jam = setTimeout(() => kata.classList.remove('nyala'), 2300); };
    const strip = JP.templates.filter(t => t.layout === 'strip3'); let giliran = 0;
    // Tiga foto Rexy dicetak memakai template sungguhan. Ketuk stripnya untuk memakai template itu
    function cetak(foto) {
      const t = strip[giliran++ % strip.length], s = JP.newState(t); s.photos = foto.map(src => ({ src, px: .5, py: .3 }));
      const c = JP.render(t, s, 900 / JP.tata(t).h), e = el('button', { title: 'Pakai template ' + t.nama, 'aria-label': 'Pakai template ' + t.nama, onclick: () => pilih(t) }, c), lama = $('cetakan').lastElementChild;
      if (lama && !hidup.diam()) lama.animate([{ transform: 'none' }, { transform: 'translateY(130%) rotate(9deg)' }], { duration: 480, easing: 'cubic-bezier(.5,0,.9,.4)', fill: 'forwards' }).finished.then(() => lama.remove()); else if (lama) lama.remove();
      $('cetakan').append(e); if (!hidup.diam()) c.animate([{ transform: 'translateY(-101%)' }, { transform: 'none' }], { duration: 1900, delay: lama ? 300 : 0, easing: 'steps(18)', fill: 'backwards' });
    }
    const s = el('script', { src: 'js/three.min.js' });
    s.onload = () => {
      try { rexy = JP.pasangRexy(cv, { kata: bilang }); } catch (_) { return cadangan(); }
      $('bilik').classList.add('buka'); $('fotoRexy').hidden = false; ruang.decode().catch(() => {}).then(() => cetak(['lompat', 'cekrek', 'joget'].map(potretRuang)));
      setTimeout(() => { if (layar === 'beranda') rexy.ekspresi('lompat', 1500); }, 900);
      $('acak').addEventListener('pointerenter', () => rexy.ekspresi('semangat', 1500));
    };
    const cadangan = () => { cv.replaceWith(el('img', { id: 'rexy', src: 'img/rexy-lompat.png', alt: 'Rexybraw' })); $('bilik').classList.add('buka'); };
    s.onerror = cadangan; document.head.append(s);
    $('aba').addEventListener('click', () => rexy ? $('fotoRexy').click() : hitungan());
    // Sekali saat halaman dibuka, hitungannya menyala sendiri
    const hitungan = async () => { if (hidup.diam()) return; for (const n of [0, 1, 2, 3]) { if (sibuk) return; nyalakan(n); await tidur(n < 3 ? 420 : 700); } if (!sibuk) nyalakan(-1); };
    setTimeout(hitungan, 900);
    $('fotoRexy').addEventListener('click', async () => {
      if (sibuk) return; sibuk = true; const b = $('fotoRexy'); b.disabled = true; hidup.suara.siap(); rexy.kunci(true);
      if ($('bilik').getBoundingClientRect().bottom > innerHeight) $('bilik').scrollIntoView({ block: 'center', behavior: hidup.diam() ? 'auto' : 'smooth' });
      const pose = ['cekrek', 'joget', 'marah', 'nyaman', 'takut', 'semangat', 'geli'].sort(() => Math.random() - .5).slice(0, 3), hasil = [];
      for (const p of pose) {
        rexy.ekspresi(p, 0, false); for (const n of [3, 2, 1]) { bilang(n + '...'); nyalakan(3 - n); hidup.suara.bip(n === 1 ? 990 : 660); await tidur(330); }
        nyalakan(3); const k = $('kilatRexy'); k.classList.remove('nyala'); void k.offsetWidth; k.classList.add('nyala'); hidup.suara.jepret(); hasil.push(potretRuang(p)); await tidur(350);
      }
      cetak(hasil); rexy.ekspresi('lompat', 1700, false); bilang('Sekarang giliranmu!'); nyalakan(-1); rexy.kunci(false); await tidur(2300); sibuk = false; b.disabled = false;
    });
  }
  $('acak').addEventListener('click', () => { const l = kartuSemua.filter(k => k.t !== tpl), k = l[Math.floor(Math.random() * l.length)]; if (k && !$('undian')) hidup.undian(kartuSemua, k, pilih); });
  function pilih(t) {
    // Memilih template lain dari halaman depan berarti mulai foto dari awal. Template yang sama melanjutkan fotonya
    if (!tpl || idAsal(tpl) !== idAsal(t)) {
      if (tpl) logoKu[idAsal(tpl)] = st.logo; tpl = t; st = { ...JP.newState(t), logo: logoKu[idAsal(t)] || null };
      foto = []; aktif = fotoAktif = 0; pilihan = null;
    }
    if (wajah && !foto.some(Boolean)) foto = wajah.map(f => ({ ...f }));
    hidup.suara.siap(); JP.statistik.langkah('coba'); JP.statistik.template('buka', tpl);
    maju('foto');
  }

  // ---------- Kamera ----------
  let aliran = null, minta = 0, depan = true, belakang = false, cermin = true, detik = 3, aktif = 0, jalan = 0;
  const video = $('video'), slots = () => JP.tata(tpl).slots;
  const terisi = () => slots().every((_, i) => foto[i]);
  const kosong = () => slots().findIndex((_, i) => !foto[i]);
  const ua = navigator.userAgent, IOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const dalamApp = /Instagram|FBAN|FBAV|FB_IAB|TikTok|musical_ly|trill|BytedanceWebview|Line\/|Twitter|; wv\)/i.test(ua);

  function tutupKamera() { minta++; jalan++; if (aliran) aliran.getTracks().forEach(t => t.stop()); aliran = null; video.srcObject = null; $('hitung').textContent = ''; }
  async function bukaKamera() {
    tutupKamera(); const no = minta; pesan(null); gambarFoto();
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return pesan(dalamApp ? 'app' : 'tidakada');
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: depan ? 'user' : 'environment', width: { ideal: 1920 }, height: { ideal: 1080 } } });
      if (no !== minta) return s.getTracks().forEach(t => t.stop());
      aliran = s; video.srcObject = s;
      const arah = s.getVideoTracks()[0].getSettings().facingMode; if (arah) depan = arah !== 'environment';
      // Laptop tidak menyebut arah kameranya, jadi webcam dianggap kamera depan
      belakang = arah ? arah === 'environment' : !depan && /Android|Mobi/.test(ua); aturCermin(pilihanBalik(belakang));
      s.getVideoTracks()[0].addEventListener('ended', () => { if (aliran === s) pesan('putus'); });
      await video.play().catch(() => {}); gambarFoto(); nyalakanEfek();
    } catch (e) {
      if (no !== minta) return;
      pesan(dalamApp ? 'app' : e.name === 'NotAllowedError' || e.name === 'SecurityError' ? 'ditolak' : e.name === 'NotFoundError' || e.name === 'OverconstrainedError' ? 'tidakada' : 'dipakai');
    }
  }
  const PESAN = {
    app: ['Buka di browser biasa dulu', ['Ketuk menu titik tiga di pojok layar.', `Pilih "Buka di browser" atau "Open in ${IOS ? 'Safari' : 'Chrome'}".`, 'Pilih template lagi, lalu izinkan kamera.'], 'Browser di dalam aplikasi seperti Instagram sering memblokir kamera.'],
    ditolak: ['Kamera belum diizinkan', IOS ? ['Ketuk ikon di sebelah alamat website.', 'Buka pengaturan situs web, lalu ubah Kamera jadi Izinkan.', 'Kembali ke sini dan ketuk Coba lagi.'] : ['Klik ikon di sebelah kiri alamat website.', 'Buka Izin, lalu nyalakan Kamera.', 'Kembali ke sini dan klik Coba lagi.'], 'Bisa juga tanpa kamera, cukup upload foto dari galeri.'],
    tidakada: ['Kamera tidak ditemukan', [], 'Pastikan alamat website diawali https, atau upload foto dari galeri.'],
    dipakai: ['Kamera tidak bisa dibuka', ['Tutup aplikasi lain yang memakai kamera, misalnya panggilan video.', 'Ketuk Coba lagi.'], 'Bisa juga tanpa kamera, cukup upload foto dari galeri.'],
    putus: ['Kamera berhenti', [], 'Ketuk Coba lagi untuk menyalakannya. Foto yang sudah diambil tetap ada.'],
  };
  function pesan(jenis) {
    const p = $('pesan'), ada = !!jenis; p.hidden = !ada; $('bidik').classList.toggle('adaPesan', ada); $('aturKamera').hidden = ada;
    if (ada) {
      if (aliran) tutupKamera();
      const [judul, langkah, ket] = PESAN[jenis];
      p.replaceChildren(el('h3', {}, judul), ...(langkah.length ? [el('ol', {}, ...langkah.map(l => el('li', {}, l)))] : []), el('p', {}, ket), el('button', { class: 'halus', onclick: bukaKamera }, 'Coba lagi'));
    }
    if (tpl) gambarFoto();
  }
  // Pratinjau langsung: template di layar lebar dengan kamera menyala di kotak yang sedang dipilih
  // Gambar kecil sebuah foto lengkap dengan efeknya. Hanya dibuat ulang kalau efeknya berubah
  const efKecil = (f, u = 480) => { if (f.ef) return JP.efek.terapkan(f.src, f.ef, u); const k = Math.min(1, u / Math.max(f.src.width, f.src.height)), c = el('canvas', { width: Math.max(1, Math.round(f.src.width * k)), height: Math.max(1, Math.round(f.src.height * k)) }), x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(f.src, 0, 0, c.width, c.height); return c; };
  const miniFoto = f => { const n = JP.efek.kunci(f.ef); if ((f.miniEf || '') !== n) { f.mini = efKecil(f, 700).toDataURL('image/jpeg', .85); f.miniEf = n; } return f.mini; };
  const efMuka = id => !!id && !!JP.efek.DAFTAR[id].muka;
  const efekBaru = (id, f) => id ? { id, k: JP.efek.DAFTAR[id].k, x: .5, y: JP.efek.DAFTAR[id].titik && f && f.py0 < .5 ? .42 : .5, t: 1.7, ...(efMuka(id) ? { s: JP.muka.akhir(), m: f && JP.muka.ada(f.src) ? 1 : 0 } : {}) } : null;
  // Efek muka di foto yang sudah jadi: mukanya dicari dulu, sekali per foto. Hasilnya true kalau ada foto yang perlu digambar ulang
  const bacaMuka = async daftar => { let ada = false; for (const f of daftar) if (f && f.ef && efMuka(f.ef.id) && !JP.muka.ada(f.src)) { await JP.muka.foto(f.src); if (f.ef && efMuka(f.ef.id)) { f.ef = { ...f.ef, m: 1 }; ada = true; } } return ada; };

  // ---------- Efek langsung di kamera ----------
  let efekKamera = null, efekJalan = 0, efekLalu = 0, bebanEfek = 20;
  const kvEfek = $('efekLangsung'), waktuEfek = () => hidup.diam() ? 1.7 : +(performance.now() / 1000 % 600).toFixed(2);
  function putarEfek(kini) {
    efekJalan = 0; const hidupkan = !!efekKamera && layar === 'foto' && !!aliran; if (!hidupkan) { kvEfek.hidden = true; return; }
    efekJalan = requestAnimationFrame(putarEfek); if (kini - efekLalu < 30 || !video.videoWidth || document.hidden) return; efekLalu = kini;
    // HP yang lambat memakai gambar kamera yang lebih kecil supaya tetap lancar. Foto akhirnya tetap ukuran penuh
    const t0 = performance.now(), t = waktuEfek(), mk = efMuka(efekKamera.id); let g = null, M = [];
    if (mk && foto[aktif] && !$('foto').dataset.sibuk) $('ketEfek').hidden = true; else if (mk) try { M = JP.muka.lacak(video, cermin); efekKamera.r = video.videoHeight / video.videoWidth; efekKamera.s.tahan = !!$('foto').dataset.sibuk; if (JP.muka.siap()) JP.muka.langkah(efekKamera, M, kini, n => hidup.suara.bip(n, .05)); ajakMuka(M, kini); } catch (e) { console.error(e); }
    try { g = JP.efek.gambar(video, efekKamera.id, { ...efekKamera, t, balik: cermin, maks: bebanEfek > 42 ? 640 : 960, muka: M }); } catch (e) { console.error(e); }
    if (!g) { kvEfek.hidden = true; return; } if (kvEfek.width !== g.width || kvEfek.height !== g.height) { kvEfek.width = g.width; kvEfek.height = g.height; }
    const x = kvEfek.getContext('2d'); x.drawImage(g, 0, 0); if (mk) try { JP.muka.lukis(x, kvEfek.width, kvEfek.height, { ...efekKamera, t }, M); } catch (e) { console.error(e); } kvEfek.hidden = false; bebanEfek += (Math.min(200, performance.now() - t0) - bebanEfek) * .06;
  }
  const nyalakanEfek = () => { if (!efekJalan && efekKamera) efekJalan = requestAnimationFrame(putarEfek); };
  // Ajakan di kamera, misalnya "Buka mulut". Tampil sebentar setelah mukanya kelihatan
  let mulaiAjak = 0, tanpaMuka = 0, gagalMuka = false;
  function ajakMuka(M, kini) {
    const d = JP.efek.DAFTAR[efekKamera.id], e = $('ketEfek'), kurang = M.length < (d.butuh || 1); if (!kurang) tanpaMuka = kini; else if (!tanpaMuka) tanpaMuka = kini; if (!kurang && !mulaiAjak) mulaiAjak = kini;
    const teks = gagalMuka ? 'Efek mukanya gagal dimuat. Cek internetmu, lalu pilih lagi.' : !JP.muka.siap() ? 'Nyiapin efek muka, tunggu bentar...' : kurang && kini - tanpaMuka > 900 ? d.butuh && M.length ? 'Ajak satu temen lagi ke kamera!' : d.butuh ? 'Efek ini buat berdua, ajak temenmu!' : 'Arahin mukamu ke kamera' : mulaiAjak && kini - mulaiAjak < 5200 ? d.ajak : '';
    if (e.hidden !== !teks) e.hidden = !teks; if (teks && e.textContent !== teks) e.textContent = teks;
  }
  function siapkanMuka() {
    const f = efekKamera; mulaiAjak = tanpaMuka = 0; gagalMuka = false; f.s = JP.muka.mulai(f); JP.muka.lupa(); if (JP.muka.siap()) return;
    // Ditunggu sebentar supaya berkasnya tidak diunduh kalau efeknya cuma terlewat saat digeser
    setTimeout(() => { if (efekKamera && efMuka(efekKamera.id)) JP.muka.muat().then(() => { if (efekKamera && efMuka(efekKamera.id)) efekKamera.s = JP.muka.mulai(efekKamera); }, e => { console.error(e); gagalMuka = true; }); }, 300);
  }
  const TITIK = $('ketEfek').textContent;
  function pilihEfek(id) {
    efekKamera = efekBaru(id); if (efMuka(id)) siapkanMuka(); const f = foto[aktif]; if (f) { f.ef = efekBaru(id, f); bacaMuka([f]).then(ada => { if (ada && layar === 'foto' && !$('foto').dataset.sibuk) gambarFoto(); }, e => console.error(e)); } hidup.suara.siap(); hidup.suara.bip(id ? 880 : 520, .06);
    $('barisEfek').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === id)); $('namaEfek').textContent = id ? JP.efek.DAFTAR[id].nama : 'Efek lucu'; $('bukaEfek').classList.toggle('nyala', !!id);
    const e = $('ketEfek'), titik = !!id && JP.efek.DAFTAR[id].titik; $('bidik').classList.toggle('bisaGeser', titik); clearTimeout(e.jam); e.hidden = true; if (titik) e.textContent = TITIK;
    // Petunjuknya muncul setelah deretannya berhenti digeser, cukup dua kali
    if (titik && (e.kali || 0) < 2) e.jam = setTimeout(() => { e.kali = (e.kali || 0) + 1; e.hidden = false; e.jam = setTimeout(() => { e.hidden = true; }, 2800); }, 700);
    nyalakanEfek(); clearTimeout(jamFoto); if (f) jamFoto = setTimeout(() => { if (layar === 'foto' && !$('foto').dataset.sibuk) gambarFoto(); }, 130);
  }
  // Deretan efek: yang berada di tengah langsung dipakai, jadi cukup digeser seperti di media sosial
  let jamFoto = 0, tujuanEfek = null, jamTujuan = 0; const efekKini = () => efekKamera ? efekKamera.id : '';
  const pusatkanEfek = (id, halus) => {
    const b = $('barisEfek'), t = [...b.children].find(x => x.dataset.id === id); if (!t || !b.clientWidth) return; const x = t.offsetLeft + t.offsetWidth / 2 - b.clientWidth / 2;
    tujuanEfek = id; clearTimeout(jamTujuan); jamTujuan = setTimeout(() => { tujuanEfek = null; }, halus ? 700 : 150); b.scrollTo({ left: x, behavior: halus && !hidup.diam() ? 'smooth' : 'instant' });
  };
  const tengahEfek = () => { const b = $('barisEfek'), m = b.scrollLeft + b.clientWidth / 2; return [...b.children].reduce((a, t) => { const d = Math.abs(t.offsetLeft + t.offsetWidth / 2 - m); return d < a.d ? { d, id: t.dataset.id } : a; }, { d: 1e9, id: '' }).id; };
  $('barisEfek').addEventListener('scroll', () => { if (tujuanEfek !== null || $('foto').dataset.sibuk || !$('barisEfek').clientWidth) return; const id = tengahEfek(); if (id !== efekKini()) pilihEfek(id); });
  $('barisEfek').addEventListener('pointerdown', () => { tujuanEfek = null; });
  new ResizeObserver(() => pusatkanEfek(efekKini())).observe($('barisEfek'));
  // Gambar kecil efek dibuat satu per satu supaya layarnya tidak tersendat
  function isiEfek(tempat, sumber, lanjut) { const daftar = [...tempat]; const f = () => { const c = daftar.shift(); if (!c || !lanjut()) return; const id = c.dataset.id, s = efMuka(id) ? JP.muka.kartun(id) : sumber(), g = id && JP.efek.terapkan(s, { ...efekBaru(id), ...(s.ef || {}), id, k: JP.efek.DAFTAR[id].k }) || s, m = Math.min(g.width, g.height); c.getContext('2d').drawImage(g, (g.width - m) / 2, (g.height - m) * .35, m, m, 0, 0, c.width, c.height); requestAnimationFrame(f); }; f(); }
  $('bukaEfek').addEventListener('click', () => {
    const b = $('barisEfek'), buka = b.hidden; b.hidden = !buka; $('bukaEfek').setAttribute('aria-expanded', buka); $('bukaEfek').classList.add('pernah'); if (!buka || b.children.length) return;
    b.append(...['', ...Object.keys(JP.efek.DAFTAR)].map(id => { const c = el('canvas', { width: 112, height: 112 }); c.dataset.id = id; const t = el('button', { 'aria-pressed': (efekKamera ? efekKamera.id : '') === id, onclick: () => { pilihEfek(id); pusatkanEfek(id, true); } }, c, id ? JP.efek.DAFTAR[id].nama : 'Normal'); t.dataset.id = id; return t; }));
    pusatkanEfek(efekKini()); const s = JP.samples()[0].src, k = el('canvas', { width: 224, height: 224 }); k.getContext('2d').drawImage(s, 0, 0, 224, 224); isiEfek(b.querySelectorAll('canvas'), () => k, () => true);
  });
  // Di laptop, deretan yang lebih panjang dari layarnya bisa ditarik dengan mouse atau digulir dengan roda mouse
  { const cari = e => { const b = e.target.closest && e.target.closest('#barisEfek, .gulir, .hurufs, .sasaran'); return b && b.scrollWidth > b.clientWidth + 2 ? b : null; }; let t = null, baru = false;
    addEventListener('pointerdown', e => { baru = false; if (e.pointerType !== 'mouse' || e.button) return; const b = cari(e); if (b) t = { b, x: e.clientX, awal: b.scrollLeft, jejak: [], jalan: false }; });
    addEventListener('pointermove', e => {
      if (!t) return; if (!(e.buttons & 1)) return lepas(); if (!t.jalan && Math.abs(e.clientX - t.x) < 5) return; if (!t.jalan) { t.jalan = true; t.b.classList.add('ditarik'); }
      t.b.scrollLeft = t.awal - (e.clientX - t.x); t.jejak.push([e.clientX, e.timeStamp]); t.jejak = t.jejak.filter(j => e.timeStamp - j[1] < 90);
    });
    const lepas = () => { if (!t) return; const { b, jejak: j, jalan } = t; t = null; if (!jalan) return; baru = true; setTimeout(() => { baru = false; }, 60);
      const a = j[0], z = j[j.length - 1], v = j.length > 1 ? (a[0] - z[0]) / Math.max(1, z[1] - a[1]) : 0; b.scrollBy({ left: v * 130, behavior: hidup.diam() ? 'instant' : 'smooth' }); setTimeout(() => b.classList.remove('ditarik'), 320); };
    addEventListener('pointerup', lepas); addEventListener('pointercancel', lepas); addEventListener('dragstart', e => { if (t) e.preventDefault(); });
    addEventListener('click', e => { if (baru) { baru = false; e.preventDefault(); e.stopPropagation(); } }, true);
    addEventListener('wheel', e => { const b = cari(e); if (!b || Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.ctrlKey) return; e.preventDefault(); if (b.id === 'barisEfek') { const l = [...b.children], i = l.findIndex(x => x.dataset.id === efekKini()), kini = performance.now(); if (kini - (b.roda || 0) < 110) return; b.roda = kini; const n = l[Math.min(l.length - 1, Math.max(0, i + Math.sign(e.deltaY)))].dataset.id; if (n !== efekKini()) pilihEfek(n); pusatkanEfek(n, true); } else b.scrollLeft += e.deltaY * (e.deltaMode ? 30 : 1); }, { passive: false }); }
  // Menyentuh layar kamera mengacak ulang ramalan, atau mengganti pertanyaannya
  $('bidik').addEventListener('click', e => { if (!efekKamera || foto[aktif] || $('foto').dataset.sibuk || e.target.closest('button, #barisEfek, #pesan')) return; const d = JP.efek.DAFTAR[efekKamera.id]; if (d.acak || d.tanya) { efekKamera.s = JP.muka.mulai(efekKamera); hidup.suara.siap(); hidup.suara.bip(760, .06); } });
  // Menyentuh layar kamera memindahkan pusat efek, misalnya tepat ke wajah
  { let tarik = false; const pindah = e => {
      const r = $('bidik').getBoundingClientRect(), f = foto[aktif], W = f ? f.src.width : video.videoWidth, H = f ? f.src.height : video.videoHeight; if (!W) return; const k = Math.max(r.width / W, r.height / H), jepit = v => Math.min(1, Math.max(0, v));
      const x = jepit(.5 + (e.clientX - r.left - r.width / 2) / k / W), y = jepit(.5 + (e.clientY - r.top - r.height / 2) / k / H); efekKamera = { ...efekKamera, x, y }; if (f && f.ef) { f.ef = { ...f.ef, x, y }; $('tinjau').src = miniFoto(f); }
    };
    $('bidik').addEventListener('pointerdown', e => { if (!efekKamera || !JP.efek.DAFTAR[efekKamera.id].titik || $('foto').dataset.sibuk || e.target.closest('button, #barisEfek, #pesan')) return; e.preventDefault(); tarik = true; $('bidik').setPointerCapture(e.pointerId); $('ketEfek').hidden = true; pindah(e); });
    $('bidik').addEventListener('pointermove', e => { if (tarik) pindah(e); }); ['pointerup', 'pointercancel'].forEach(n => $('bidik').addEventListener(n, () => { if (tarik) { tarik = false; gambarFoto(); } })); }

  const lebar = matchMedia('(min-width:900px)'), kaca = document.createElement('canvas'); let putaran = 0;
  function langsung() {
    clearTimeout(putaran); if (layar !== 'foto' || !tpl) return;
    if (lebar.matches && !document.hidden) {
      const L = JP.tata(tpl), c = $('langsung'), w = c.parentNode.clientWidth, h = c.parentNode.clientHeight, k = Math.min(w / L.w, h / L.h), d = Math.min(devicePixelRatio || 1, 1.5), W = Math.round(L.w * k * d), T = Math.round(L.h * k * d);
      if (W > 0 && T > 0) {
        if (c.width !== W || c.height !== T) { c.width = W; c.height = T; c.style.width = L.w * k + 'px'; c.style.height = L.h * k + 'px'; }
        const photos = slots().map((_, i) => foto[i]), sibuk = $('foto').dataset.sibuk === '1';
        if (video.videoWidth && aliran && (sibuk || !foto[aktif])) {
          kaca.width = 360; kaca.height = Math.round(360 * video.videoHeight / video.videoWidth); const x = kaca.getContext('2d');
          const e = efekKamera && !kvEfek.hidden; if (cermin && !e) x.setTransform(-1, 0, 0, 1, 360, 0); x.drawImage(e ? kvEfek : video, 0, 0, 360, kaca.height); photos[aktif] = { src: kaca, px: .5, py: .5 };
        }
        JP.drawBase(c.getContext('2d'), tpl, { ...st, filter: 'asli', filterFoto: [], photos }, k * d);
      }
    }
    putaran = setTimeout(langsung, 110);
  }
  $('langsung').addEventListener('click', ev => {
    if ($('foto').dataset.sibuk) return; const r = ev.currentTarget.getBoundingClientRect(), k = r.width / JP.tata(tpl).w, x = (ev.clientX - r.left) / k, y = (ev.clientY - r.top) / k;
    const i = slots().findIndex(([a, b, w, h]) => x > a && x < a + w && y > b && y < b + h); if (i >= 0) { aktif = i; gambarFoto(); }
  });
  // Foto yang baru diambil mengecil dan terbang ke kotaknya
  function terbang(i) {
    if (hidup.diam()) return; const a = $('bidik').getBoundingClientRect(), b = $('slot').children[i].getBoundingClientRect(), e = el('img', { src: miniFoto(foto[i]), alt: '', class: 'terbang' });
    Object.assign(e.style, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px' }); document.body.append(e);
    e.animate([{ transform: 'none' }, { transform: `translate(${b.left - a.left}px,${b.top - a.top}px) scale(${b.width / a.width},${b.height / a.height})` }], { duration: 520, delay: 160, easing: 'cubic-bezier(.5,0,.2,1)', fill: 'both' }).finished.then(() => {
      e.remove(); const s = $('slot').children[i]; if (s) s.animate([{ scale: 1.18 }, { scale: 1 }], { duration: 200, easing: 'ease-out' });
    });
  }
  $('suara').addEventListener('click', e => { const n = hidup.suara.nyala = !hidup.suara.nyala; e.currentTarget.setAttribute('aria-pressed', n); e.currentTarget.textContent = n ? 'Suara nyala' : 'Suara mati'; hidup.suara.siap(); hidup.suara.bip(); });
  function masukFoto() {
    $('fotoJudul').textContent = tpl.nama; aktif = Math.max(0, kosong());
    // Foto yang sudah diambil tetap disimpan walau jumlahnya dikurangi
    tombolJumlah($('jumlahFoto'), JP.JUMLAH, slots().length, n => { pakai(JP.varian(tpl, n)); aktif = Math.max(0, kosong()); gambarFoto(); });
    $('bukaEfek').hidden = !JP.efek.ada(); bukaKamera(); langsung();
  }
  function gambarFoto() {
    const s = slots(), n = s.length, sibuk = $('foto').dataset.sibuk === '1', ada = foto[aktif], kam = !!aliran;
    if (aktif >= n) aktif = 0;
    $('bidik').style.setProperty('--rasio', s[aktif][2] / s[aktif][3]);
    $('slot').replaceChildren(...s.map((_, i) => {
      const b = el('button', { 'aria-pressed': i === aktif, 'aria-label': `Foto ${i + 1}${foto[i] ? ', sudah terisi' : ', kosong'}`, onclick: () => { aktif = i; gambarFoto(); } }, foto[i] ? '' : String(i + 1));
      if (foto[i]) b.style.backgroundImage = `url(${miniFoto(foto[i])})`; b.disabled = sibuk; return b;
    }));
    $('jumlahFoto').querySelectorAll('button').forEach(b => { b.disabled = sibuk; });
    $('tinjau').hidden = !ada || sibuk; if (ada) $('tinjau').src = miniFoto(foto[aktif]);
    $('lanjut').disabled = !terisi() || sibuk; $('unggah').disabled = $('balik').disabled = $('cermin').disabled = sibuk;
    $('jepret').disabled = !kam; $('jepret').textContent = sibuk ? 'Berhenti' : ada ? 'Ulangi foto ini' : 'Mulai foto';
    $('unggah').textContent = ada ? 'Ganti dari galeri' : 'Upload foto';
    const sisa = s.filter((_, i) => !foto[i]).length;
    // Setelah semua foto terisi, tombol Lanjut hias jadi tombol utama dan tombol lain mengecil perannya
    const siap = terisi() && !sibuk, baru = siap && $('keHias').hidden; $('keHias').hidden = !siap; $('foto').classList.toggle('siap', siap);
    $('jepret').className = siap ? 'halus' : 'rekam'; if (baru) { hidup.suara.bip(660, .1); setTimeout(() => hidup.suara.bip(990, .16), 120); }
    $('petunjuk').textContent = sibuk ? `Foto ${aktif + 1} dari ${n}` : terisi() ? 'Fotonya sudah lengkap! Kurang puas? Ketuk fotonya untuk mengulang.' : sisa === n ? `Siapkan ${n} gaya untuk ${n} foto.` : `Kurang ${sisa} foto lagi.`;
  }
  [3, 5, 10].forEach(d => $('detik').append(el('button', { 'aria-pressed': d === detik, onclick: e => { detik = d; tekan($('detik'), e.currentTarget); } }, d + ' detik')));
  $('balik').addEventListener('click', () => { depan = !depan; bukaKamera(); });

  function buatFoto(sumber, sx, sy, sw, sh, py = .5) {
    const k = Math.min(1, 1920 / Math.max(sw, sh)), c = document.createElement('canvas');
    c.width = Math.round(sw * k); c.height = Math.round(sh * k); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high';
    x.drawImage(sumber, sx, sy, sw, sh, 0, 0, c.width, c.height);
    const m = document.createElement('canvas'), q = Math.min(1, 700 / Math.max(c.width, c.height)); m.width = Math.max(1, c.width * q); m.height = Math.max(1, c.height * q); m.getContext('2d').drawImage(c, 0, 0, m.width, m.height);
    return { src: c, mini: m.toDataURL('image/jpeg', .85), px: .5, py, py0: py };
  }
  const balikan = (sumber, w, h) => { const c = el('canvas', { width: w, height: h }), x = c.getContext('2d'); x.setTransform(-1, 0, 0, 1, w, 0); x.drawImage(sumber, 0, 0, w, h); return c; };
  // Kamera depan dan webcam dibalik supaya tangan kanan orangnya muncul di sisi kanan layar. Kamera belakang tidak dibalik.
  // Tombol Balik arah membalik tampilan kamera dan foto yang sudah diambil sekaligus, lalu pilihannya diingat di perangkat ini.
  const kunciBalik = belakang => belakang ? 'jepretin-balik-belakang' : 'jepretin-balik-depan';
  const pilihanBalik = belakang => { try { const v = localStorage.getItem(kunciBalik(belakang)); if (v) return v === '1'; } catch (_) { /* penyimpanan diblokir */ } return !belakang; };
  JP.balikDepan = () => pilihanBalik(false);
  function aturCermin(v) { cermin = v; video.classList.toggle('cermin', v); }
  $('cermin').addEventListener('click', () => {
    aturCermin(!cermin); try { localStorage.setItem(kunciBalik(belakang), cermin ? '1' : '0'); } catch (_) { /* penyimpanan diblokir */ }
    foto.forEach((f, i) => { if (f && f.kamera === (belakang ? 'belakang' : 'depan')) foto[i] = { ...buatFoto(balikan(f.src, f.src.width, f.src.height), 0, 0, f.src.width, f.src.height, f.py0), ...JP.sunting(f), px: 1 - f.px, q: (4 - (f.q || 0)) % 4, m: -(f.m || 0), ef: f.ef ? JP.muka.balikEfek({ ...f.ef, x: 1 - f.ef.x }) : null, kamera: f.kamera }, JP.muka.ada(f.src) && JP.muka.taruh(foto[i].src, JP.muka.balikan(JP.muka.dari(f.src))); }); JP.muka.lupa();
    gambarFoto();
  });
  const simpan = (i, ...a) => { foto[i] = buatFoto(...a); };
  async function jepret() {
    if ($('foto').dataset.sibuk) { jalan++; return; }
    const no = ++jalan, antre = foto[aktif] ? [aktif] : [...slots().keys()].filter(i => !foto[i]);
    // Mulai dari kotak yang dipilih, lalu lanjut ke kotak kosong lainnya
    if (antre.includes(aktif)) antre.unshift(...antre.splice(antre.indexOf(aktif), 1));
    $('foto').dataset.sibuk = '1'; hidup.suara.siap(); const ide = hidup.gaya();
    for (const i of antre) {
      aktif = i; gambarFoto(); $('gaya').textContent = ide[i % ide.length] + '!'; $('gaya').hidden = false;
      // Undian dan pertanyaan baru untuk tiap foto. Hasilnya keluar sesaat sebelum jepret
      if (efekKamera && (JP.efek.DAFTAR[efekKamera.id].acak || JP.efek.DAFTAR[efekKamera.id].tanya)) efekKamera.s = JP.muka.mulai(efekKamera, detik * 1000 - 700);
      for (let d = detik; d > 0 && no === jalan; d--) { $('hitung').textContent = d; hidup.suara.bip(d === 1 ? 990 : 660); if (!hidup.diam()) $('hitung').animate([{ scale: 1.5, opacity: 0 }, { scale: 1, opacity: 1, offset: .25 }, { scale: 1, opacity: 1, offset: .8 }, { scale: .8, opacity: 0 }], { duration: 1000 }); await tidur(1000); }
      $('hitung').textContent = ''; if (no !== jalan) break;
      const W = video.videoWidth, H = video.videoHeight; if (!W) break;
      // Seluruh gambar kamera disimpan supaya tetap pas saat susunannya diganti. Hasilnya selalu sama dengan yang terlihat di layar kamera
      simpan(i, cermin ? balikan(video, W, H) : video, 0, 0, W, H); foto[i].kamera = belakang ? 'belakang' : 'depan'; foto[i].ef = efekKamera && { ...efekKamera, t: waktuEfek() };
      if (efekKamera && efMuka(efekKamera.id)) {
        const { n, tukar } = efekKamera.s; foto[i].ef.s = { n, u: 1, ...(tukar ? { tukar } : {}) }; foto[i].ef.m = 0;
        if (JP.muka.siap()) try { JP.muka.taruh(foto[i].src, JP.muka.lacak(video, cermin, true)); foto[i].ef.m = 1; } catch (e) { console.error(e); } else bacaMuka([foto[i]]).then(ada => { if (ada && layar === 'foto') gambarFoto(); }, e => console.error(e));
      }
      $('kilat').classList.remove('nyala'); void $('kilat').offsetWidth; $('kilat').classList.add('nyala'); hidup.suara.jepret(); $('gaya').hidden = true; gambarFoto(); terbang(i); await tidur(700);
    }
    $('gaya').hidden = true; delete $('foto').dataset.sibuk; if (layar === 'foto') gambarFoto();
  }
  $('jepret').addEventListener('click', jepret);
  $('unggah').addEventListener('click', () => $('berkas').click());
  $('berkas').addEventListener('change', async e => {
    const f = [...e.target.files]; e.target.value = ''; if (!f.length) return;
    const n = slots().length, tuju = foto[aktif] ? [aktif] : [aktif, ...[...Array(n).keys()].filter(i => i !== aktif && !foto[i])]; let gagal = 0, j = 0;
    for (const b of f) {
      if (j >= tuju.length) break; const url = URL.createObjectURL(b);
      try {
        const im = new Image(); await new Promise((ok, no) => { im.onload = ok; im.onerror = no; im.src = url; });
        simpan(tuju[j], im, 0, 0, im.naturalWidth, im.naturalHeight, .35); if (efekKamera) foto[tuju[j]].ef = efekBaru(efekKamera.id, foto[tuju[j]]); j++;
      } catch (_) { gagal++; } finally { URL.revokeObjectURL(url); }
    }
    if (kosong() >= 0) aktif = kosong(); gambarFoto(); bacaMuka(foto).then(ada => { if (ada && layar === 'foto' && !$('foto').dataset.sibuk) gambarFoto(); }, e => console.error(e));
    if (gagal) $('petunjuk').textContent = `${gagal} file tidak bisa dibuka. Coba foto JPG atau PNG.`;
  });
  document.addEventListener('visibilitychange', () => { if (layar === 'foto') { if (document.hidden) jalan++; else if (!aliran && $('pesan').hidden) bukaKamera(); else if (aliran) video.play().catch(() => {}); } });
  [$('lanjut'), $('keHias')].forEach(b => b.addEventListener('click', () => maju('hias')));

  // ---------- Hias ----------
  const kv = $('kanvas'), ctx = kv.getContext('2d'), dasar = document.createElement('canvas');
  let skala = 1, dpr = 1, pilihan = null, tab = 'Foto', fotoAktif = 0, segarFoto = () => {}, sasaran = -1, antri = 0, dasarBasi = true, teksBaru = { font: 'poster', warna: '#ffffff' };

  function ukur() {
    const L = JP.tata(tpl), p = $('panggung'), w = p.clientWidth - 52, h = p.clientHeight - 24;
    // Strip itu tinggi sekali, jadi di layar kecil dibuat lebih lebar dan bisa digulir
    const muat = Math.min(w, h * L.w / L.h), cssW = Math.max(120, L.h / L.w > 2 ? Math.max(muat, Math.min(w * .72, 300)) : muat);
    skala = cssW / L.w; dpr = Math.min(devicePixelRatio || 1, 2);
    kv.width = dasar.width = Math.round(cssW * dpr); kv.height = dasar.height = Math.round(L.h * skala * dpr);
    [kv, $('kertas')].forEach(e => { e.style.width = cssW + 'px'; e.style.height = L.h * skala + 'px'; });
    gambar(true); lapis();
  }
  function gambar(basi) {
    clearTimeout(tundaCatat); tundaCatat = setTimeout(catat, 380);
    dasarBasi = dasarBasi || basi; if (antri) return;
    antri = requestAnimationFrame(() => {
      antri = 0; if (layar !== 'hias') return; const k = skala * dpr;
      if (dasarBasi) { JP.drawBase(dasar.getContext('2d'), tpl, st, k); dasarBasi = false; }
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(dasar, 0, 0); JP.drawItems(ctx, st.items, k);
    });
  }
  // Riwayat untuk tombol Urungkan. Dicatat sesaat setelah perubahan berhenti
  let riwayat = [], tundaCatat = 0;
  const potret = () => JSON.stringify({ t: tpl.id, n: slots().length, geser: foto.map(f => f ? JP.sunting(f) : 0), st: { ...st, photos: [] } });
  function catat() {
    clearTimeout(tundaCatat); if (!tpl || !riwayat.length) return;
    const p = potret(); if (p !== riwayat[riwayat.length - 1]) { riwayat.push(p); if (riwayat.length > 60) riwayat.shift(); }
    $('urung').disabled = riwayat.length < 2;
  }
  function urungkan() {
    catat(); if (riwayat.length < 2) return; riwayat.pop(); const p = JSON.parse(riwayat[riwayat.length - 1]);
    tpl = JP.varian(JP.templates.find(t => t.id === p.t), p.n); st = { ...p.st, photos: slots().map((_, i) => foto[i]) }; p.geser.forEach((g, i) => { if (g && foto[i]) Object.assign(foto[i], g); });
    pilihan = null; isiTab(); ukur(); $('urung').disabled = riwayat.length < 2;
  }
  $('urung').addEventListener('click', urungkan);
  addEventListener('keydown', e => { if (layar === 'hias' && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !e.target.closest('input, dialog')) { e.preventDefault(); urungkan(); } });

  // Benda baru muncul dengan efek membal
  function membal(it) {
    if (hidup.diam()) return; const s = it.s, t0 = performance.now(); it.s = s * .3;
    const f = t => { if (!st || !st.items.includes(it)) return; const q = Math.min(1, (t - t0) / 260), v = q - 1; it.s = q < 1 ? s * (.3 + .7 * (1 + 2.7 * v * v * v + 1.7 * v * v)) : s; gambar(); q < 1 ? requestAnimationFrame(f) : lapis(); };
    requestAnimationFrame(f);
  }
  // Acak filter, warna, dan stiker. Stiker yang dipasang sendiri tidak diganggu
  const acakDari = l => l[Math.floor(Math.random() * l.length)];
  $('kocok').addEventListener('click', () => {
    catat(); const L = JP.tata(tpl), id = Object.keys(JP.stickers).filter(i => !JP.stickerHidden.includes(i)), w = tpl.warna.filter(p => p.join() !== st.warna.join());
    st.warna = acakDari(w.length ? w : tpl.warna); st.filter = acakDari(Object.keys(JP.filters).filter(f => f !== st.filter)); st.filterFoto = []; st.items = st.items.filter(i => !i.acak); pilihan = null;
    const sudut = slots().flatMap(([x, y, a, b]) => [[x, y], [x + a, y], [x, y + b], [x + a, y + b], [x, y + b / 2], [x + a, y + b / 2]])
      // Jangan menutupi karakter bawaan template
      .filter(([x, y]) => tpl.hiasan.every(h => Math.hypot(h[1] - x, h[2] - y) > h[3] * .5 + L.w * .1)).sort(() => Math.random() - .5).slice(0, 4);
    sudut.forEach(([x, y]) => { const it = { jenis: 'stiker', id: acakDari(id), s: L.w * (.17 + Math.random() * .07), x, y, rot: Math.random() * 30 - 15, acak: 1 }; batas(it); st.items.push(it); membal(it); });
    lapis(); gambar(true); if (tab === 'Filter' || tab === 'Bingkai') isiTab();
  });
  // Logo kampus: pengunjung menaruh file logonya sendiri, lalu lambang buatan Jepretin diganti. Diingat per template.
  const logoKu = {}, sudahTanya = new Set(), idAsal = t => (t.asal || t).id;
  function pasangLogo(id) { logoKu[idAsal(tpl)] = st.logo = id; gambar(true); isiTab(); if (id) hidup.hambur([id], innerWidth / 2, innerHeight * .4); }
  function popLogo() {
    if (document.querySelector('dialog[open]')) return; sudahTanya.add(idAsal(tpl));
    const umum = !!tpl.logoKampus, lama = !umum && 'lambang-' + idAsal(tpl), kabar = el('p', { class: 'kabar', role: 'status' });
    const pakaiBerkas = async f => {
      if (!f) return; kabar.textContent = '';
      try { const id = await JP.stikerku.dariGambar(f, 'Cek logonya dulu', 'Pasang logo'); if (id && d.open) { d.close(); pasangLogo(id); } } catch (x) { kabar.textContent = x.message; }
    };
    const berkas = el('input', { type: 'file', accept: 'image/*', id: 'berkasLogo', onchange: e => { const f = e.target.files[0]; e.target.value = ''; pakaiBerkas(f); } });
    const taruh = el('label', { class: 'taruh' }, berkas, ikon('M12 16V4M7 9l5-5 5 5M4 15v5h16v-5'), el('b', {}, 'Taruh logo di sini'), el('span', {}, 'Ketuk untuk pilih file, PNG paling bagus'));
    ['dragover', 'dragleave', 'drop'].forEach(n => taruh.addEventListener(n, e => { e.preventDefault(); taruh.classList.toggle('dekat', n === 'dragover'); if (n === 'drop') pakaiBerkas(e.dataTransfer.files[0]); }));
    const d = el('dialog', { class: 'bikin popLogo', 'aria-label': 'Pasang logo asli kampusmu' }, el('h3', {}, umum ? 'Pasang logo kampusmu' : `Punya logo asli ${tpl.nama}?`),
      el('p', {}, umum ? 'Taruh file logo kampusmu, nanti langsung terpasang di fotomu.' : 'Lambang di template ini buatan Jepretin. Taruh file logo aslinya, nanti langsung aku ganti.'),
      el('div', { class: 'tukar' }, ...(lama ? [el('figure', {}, el('img', { src: JP.stickerURL(lama), alt: '' }), el('figcaption', {}, 'Buatan Jepretin')), ikon('M4 12h15M13 6l6 6-6 6')] : []), taruh), kabar,
      el('p', { class: 'ket' }, 'Filenya tetap di perangkatmu. Bisa juga dipasang nanti lewat tab Bingkai.'),
      el('div', { class: 'aksi' }, el('button', { class: 'halus', id: 'nantiLogo', onclick: () => d.close() }, st.logo ? 'Batal' : umum ? 'Tanpa logo' : 'Pakai yang ini dulu')));
    const pergi = () => d.close(); addEventListener('popstate', pergi); d.addEventListener('close', () => { removeEventListener('popstate', pergi); d.remove(); });
    document.body.append(d); d.showModal();
  }
  // Memakai template atau jumlah foto lain tanpa menghilangkan hiasan yang sudah dipasang
  function pakai(t) {
    if (t === tpl) return; const a = JP.tata(tpl), b = JP.tata(t), k = b.w / a.w, lama = st, teksLama = tpl.teks, asalLama = tpl.asal || tpl; logoKu[idAsal(tpl)] = st.logo; tpl = t;
    st = { ...JP.newState(t), filter: lama.filter, filterFoto: [...lama.filterFoto], logo: logoKu[idAsal(t)] || null, tanggal: lama.tanggal, items: lama.items.map(i => ({ ...i, x: i.x * k, y: i.y * b.h / a.h, s: i.s * k })), photos: slots().map((_, i) => foto[i]) };
    if (lama.teks !== teksLama) st.teks = lama.teks; if ((t.asal || t) === asalLama) st.warna = lama.warna;
    pilihan = null;
  }
  function gantiTemplate(t) {
    if (t === tpl) return; catat(); pakai(t); ukur(); if (!hidup.diam()) $('kertas').animate([{ scale: .94, opacity: .3 }, { scale: 1, opacity: 1 }], { duration: 220, easing: 'ease-out' });
  }
  function masukHias() {
    JP.statistik.langkah('foto');
    st.photos = slots().map((_, i) => foto[i]); pilihan = null; sasaran = -1; riwayat = [potret()]; $('urung').disabled = true;
    $('laci').dataset.tab = tab; isiTab(); ukur(); if (tpl.grup === 'kampus' && !st.logo && !sudahTanya.has(idAsal(tpl))) popLogo();
  }
  addEventListener('resize', () => { if (layar === 'hias') ukur(); });

  const ikon = d => { const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.innerHTML = `<path d="${d}"/>`; return s; };
  function posisi(e, it) {
    const { w, h } = it.jenis === 'stiker' ? { w: it.s, h: it.s } : JP.textSize(it), W = Math.max(w * skala, 30), H = Math.max(h * skala, 30);
    Object.assign(e.style, { width: W + 'px', height: H + 'px', left: it.x * skala - W / 2 + 'px', top: it.y * skala - H / 2 + 'px', transform: `rotate(${it.rot}deg)` });
  }
  const batas = it => { const L = JP.tata(tpl); it.x = Math.min(L.w, Math.max(0, it.x)); it.y = Math.min(L.h, Math.max(0, it.y)); it.s = Math.min(L.w * 1.2, Math.max(L.w * .05, it.s)); };

  function lapis() {
    const g = $('lapis'); g.replaceChildren();
    // Di tab Foto semua kotak foto bisa langsung disentuh. Kalau bingkainya perlu digulir, hanya foto terpilih yang menahan sentuhan
    if (tab === 'Foto') {
      fotoAktif = Math.min(fotoAktif, slots().length - 1); if (!pilihan) pilihan = { slot: fotoAktif }; const p = $('panggung');
      g.classList.toggle('bebas', p.scrollHeight <= p.clientHeight + 2); slots().forEach((_, i) => g.append(kotakFoto(i)));
    } else if (tab === 'Efek') { const p = $('panggung'); g.classList.toggle('bebas', p.scrollHeight <= p.clientHeight + 2); slots().forEach((_, i) => g.append(kotakEfek(i))); }
    else if (pilihan && pilihan.slot !== undefined) g.append(kotakFoto(pilihan.slot));
    st.items.forEach(it => {
      const nama = it.jenis === 'stiker' ? 'Stiker' : 'Teks ' + it.teks;
      const e = el('div', { class: 'benda' + (pilihan === it ? ' pilih' : ''), tabindex: 0, role: 'group', 'aria-label': nama + '. Panah untuk menggeser, plus dan minus untuk ukuran, Delete untuk menghapus.' });
      const hapus = () => { st.items.splice(st.items.indexOf(it), 1); pilihan = null; lapis(); gambar(); };
      const putar = el('button', { class: 'putar', 'aria-label': 'Tarik untuk memperbesar dan memutar', tabindex: -1 }, ikon('M20 11a8 8 0 1 0-2 6M20 5v6h-6'));
      e.append(el('button', { class: 'hapus', 'aria-label': 'Hapus', onclick: hapus }, ikon('M6 6l12 12M18 6L6 18')), putar);
      posisi(e, it); const ubah = () => { batas(it); posisi(e, it); gambar(); };
      const pilihIni = () => { if (pilihan === it) return; pilihan = it; g.querySelectorAll('.pilih').forEach(x => x.classList.remove('pilih')); if (tab !== 'Foto') g.querySelectorAll('.geserFoto').forEach(x => x.remove()); e.classList.add('pilih'); };
      e.addEventListener('focus', pilihIni);
      e.addEventListener('keydown', ev => {
        if (ev.target !== e) return; const L = JP.tata(tpl).w * .015, k = ev.key;
        if (k === 'Delete' || k === 'Backspace') { ev.preventDefault(); return hapus(); }
        if (k === 'ArrowLeft') it.x -= L; else if (k === 'ArrowRight') it.x += L; else if (k === 'ArrowUp') it.y -= L; else if (k === 'ArrowDown') it.y += L;
        else if (k === '+' || k === '=') it.s *= 1.08; else if (k === '-') it.s /= 1.08; else return;
        ev.preventDefault(); ubah();
      });
      // Satu jari menggeser, dua jari memperbesar dan memutar
      const jari = new Map(); let awal = null;
      const mulai = () => { const p = [...jari.values()]; awal = { x: it.x, y: it.y, s: it.s, rot: it.rot, p: p.map(q => ({ ...q })) }; };
      e.addEventListener('pointerdown', ev => { if (ev.target.closest('button')) return; ev.preventDefault(); e.setPointerCapture(ev.pointerId); pilihIni(); jari.set(ev.pointerId, { x: ev.clientX, y: ev.clientY }); mulai(); });
      e.addEventListener('pointermove', ev => {
        if (!jari.has(ev.pointerId)) return; jari.set(ev.pointerId, { x: ev.clientX, y: ev.clientY }); const p = [...jari.values()], a = awal.p;
        if (p.length === 1) { it.x = awal.x + (p[0].x - a[0].x) / skala; it.y = awal.y + (p[0].y - a[0].y) / skala; }
        else {
          const v = q => ({ d: Math.hypot(q[1].x - q[0].x, q[1].y - q[0].y), r: Math.atan2(q[1].y - q[0].y, q[1].x - q[0].x) }), n = v(p), o = v(a);
          it.s = awal.s * n.d / Math.max(o.d, 1); it.rot = awal.rot + (n.r - o.r) * 180 / Math.PI;
          it.x = awal.x + (p[0].x + p[1].x - a[0].x - a[1].x) / 2 / skala; it.y = awal.y + (p[0].y + p[1].y - a[0].y - a[1].y) / 2 / skala;
        }
        ubah();
      });
      const lepas = ev => { jari.delete(ev.pointerId); if (jari.size) mulai(); };
      e.addEventListener('pointerup', lepas); e.addEventListener('pointercancel', lepas);
      putar.addEventListener('pointerdown', ev => {
        ev.preventDefault(); ev.stopPropagation(); putar.setPointerCapture(ev.pointerId);
        const r = $('kertas').getBoundingClientRect(), cx = r.left + it.x * skala, cy = r.top + it.y * skala, d0 = Math.hypot(ev.clientX - cx, ev.clientY - cy), a0 = Math.atan2(ev.clientY - cy, ev.clientX - cx), s0 = it.s, r0 = it.rot;
        const gerak = m => { it.s = s0 * Math.hypot(m.clientX - cx, m.clientY - cy) / Math.max(d0, 1); it.rot = r0 + (Math.atan2(m.clientY - cy, m.clientX - cx) - a0) * 180 / Math.PI; ubah(); };
        const stop = () => { putar.removeEventListener('pointermove', gerak); };
        putar.addEventListener('pointermove', gerak); putar.addEventListener('pointerup', stop, { once: true }); putar.addEventListener('pointercancel', stop, { once: true });
      });
      g.append(e);
    });
  }
  // Kotak di atas foto: satu jari atau mouse menggeser, cubit dua jari atau scroll untuk zoom, tombol panah serta plus dan minus di keyboard
  function kotakFoto(i) {
    const [x, y, w, h] = slots()[i], ph = foto[i], e = el('div', { class: 'benda geserFoto' + (pilihan && pilihan.slot === i ? ' pilih' : ''), tabindex: 0, role: 'group', 'aria-label': `Foto ${i + 1}. Panah untuk menggeser, plus dan minus untuk zoom.`, style: `left:${x * skala}px;top:${y * skala}px;width:${w * skala}px;height:${h * skala}px` });
    const jari = new Map(); let awal = null; const ubah = () => { gambar(true); segarFoto(); };
    const pilihIni = () => { if (pilihan && pilihan.slot === i) return; pilihan = { slot: i }; fotoAktif = i; $('lapis').querySelectorAll('.pilih').forEach(b => b.classList.remove('pilih')); e.classList.add('pilih'); segarFoto(); };
    const tengah = p => { const r = e.getBoundingClientRect(), n = p.length; return [(p.reduce((a, b) => a + b.x, 0) / n - r.left - r.width / 2) / skala, (p.reduce((a, b) => a + b.y, 0) / n - r.top - r.height / 2) / skala]; };
    const mulai = () => { const p = [...jari.values()]; awal = { s: JP.sunting(ph), z: JP.crop(ph, w, h).z, p }; };
    e.addEventListener('focus', pilihIni);
    e.addEventListener('pointerdown', ev => { if (ev.pointerType === 'mouse') ev.preventDefault(); e.setPointerCapture(ev.pointerId); pilihIni(); jari.set(ev.pointerId, { x: ev.clientX, y: ev.clientY }); mulai(); });
    e.addEventListener('pointermove', ev => {
      if (!jari.has(ev.pointerId)) return; jari.set(ev.pointerId, { x: ev.clientX, y: ev.clientY }); const p = [...jari.values()], a = tengah(awal.p), b = tengah(p), jarak = q => Math.max(1, Math.hypot(q[1].x - q[0].x, q[1].y - q[0].y));
      Object.assign(ph, awal.s); if (p.length > 1) JP.zoomFoto(ph, w, h, awal.z * jarak(p) / jarak(awal.p), ...a); JP.geserFoto(ph, w, h, b[0] - a[0], b[1] - a[1]); ubah();
    });
    const lepas = ev => { if (jari.delete(ev.pointerId) && jari.size) mulai(); }; e.addEventListener('pointerup', lepas); e.addEventListener('pointercancel', lepas);
    e.addEventListener('wheel', ev => { if (!e.classList.contains('pilih')) return; ev.preventDefault(); JP.zoomFoto(ph, w, h, JP.crop(ph, w, h).z * Math.exp(-ev.deltaY * (ev.ctrlKey ? .01 : ev.deltaMode ? .05 : .0015)), ...tengah([{ x: ev.clientX, y: ev.clientY }])); ubah(); }, { passive: false });
    e.addEventListener('keydown', ev => {
      const n = w * .02, g = { ArrowLeft: [-n, 0], ArrowRight: [n, 0], ArrowUp: [0, -n], ArrowDown: [0, n] }[ev.key], z = { '+': 1.08, '=': 1.08, '-': 1 / 1.08 }[ev.key]; if (!g && !z || ev.ctrlKey || ev.metaKey) return;
      ev.preventDefault(); if (g) JP.geserFoto(ph, w, h, ...g); else JP.zoomFoto(ph, w, h, JP.crop(ph, w, h).z * z); ubah();
    });
    return e;
  }
  // Kotak di tab Efek: menarik atau mengetuk foto memindahkan pusat efeknya. Efek tanpa pusat cukup dipilih fotonya
  function kotakEfek(i) {
    const [x, y, w, h] = slots()[i], ph = foto[i], e = el('div', { class: 'benda geserFoto kotakEfek' + (sasaran === i ? ' pilih' : ''), tabindex: 0, role: 'group', 'aria-label': `Foto ${i + 1}. Panah untuk memindahkan pusat efek.`, style: `left:${x * skala}px;top:${y * skala}px;width:${w * skala}px;height:${h * skala}px` }), titik = el('i', { class: 'pusat' }); e.append(titik);
    const bisa = () => ph.ef && JP.efek.DAFTAR[ph.ef.id].titik, taruh = () => { titik.hidden = !bisa(); if (titik.hidden) return; const [a, b] = JP.keKotak(ph, w, h, ph.ef.x, ph.ef.y); titik.style.left = (a + w / 2) * skala + 'px'; titik.style.top = (b + h / 2) * skala + 'px'; }; taruh(); e.segar = taruh;
    const atur = (u, v) => { ph.ef = { ...ph.ef, x: Math.min(1, Math.max(0, u)), y: Math.min(1, Math.max(0, v)) }; taruh(); gambar(true); }; let awal = null, geser = false;
    const ke = ev => { const r = e.getBoundingClientRect(); atur(...JP.keFoto(ph, w, h, (ev.clientX - r.left - r.width / 2) / skala, (ev.clientY - r.top - r.height / 2) / skala)); };
    e.addEventListener('pointerdown', ev => { if (ev.pointerType === 'mouse') ev.preventDefault(); awal = [ev.clientX, ev.clientY]; geser = false; e.setPointerCapture(ev.pointerId); });
    e.addEventListener('pointermove', ev => { if (!awal || !bisa()) return; if (!geser && Math.hypot(ev.clientX - awal[0], ev.clientY - awal[1]) < 5) return; geser = true; ke(ev); });
    e.addEventListener('pointerup', ev => { if (!awal) return; awal = null; if (geser) return; if (sasaran !== i && slots().length > 1 && (sasaran >= 0 || !bisa())) return pilihSasaran(i); if (bisa()) ke(ev); }); e.addEventListener('pointercancel', () => { awal = null; });
    e.addEventListener('keydown', ev => { const g = { ArrowLeft: [-.02, 0], ArrowRight: [.02, 0], ArrowUp: [0, -.02], ArrowDown: [0, .02] }[ev.key]; if (!g || !bisa()) return; ev.preventDefault(); atur(ph.ef.x + g[0] * (ph.fx ? -1 : 1), ph.ef.y + g[1]); });
    return e;
  }
  kv.addEventListener('click', ev => {
    const r = kv.getBoundingClientRect(), x = (ev.clientX - r.left) / skala, y = (ev.clientY - r.top) / skala;
    const i = slots().findIndex(([a, b, w, h]) => x > a && x < a + w && y > b && y < b + h);
    // Di tab Filter, mengetuk foto berarti memilih foto yang mau diberi filter
    if ((tab === 'Filter' || tab === 'Efek') && slots().length > 1) return pilihSasaran(i);
    pilihan = i >= 0 ? { slot: i } : null; if (i >= 0) fotoAktif = i; lapis();
  });
  $('panggung').addEventListener('click', e => { if (e.target !== $('panggung')) return; if ((tab === 'Filter' || tab === 'Efek') && sasaran >= 0) return pilihSasaran(-1); pilihan = null; lapis(); });
  // sasaran: nomor foto yang sedang diberi filter, -1 berarti semua foto
  function pilihSasaran(i, fokus) {
    sasaran = i; pilihan = i >= 0 ? { slot: i } : null; lapis(); const geser = $('isiTab').querySelector('.gulir').scrollLeft; isiTab(); $('isiTab').querySelector('.gulir').scrollLeft = geser;
    if (fokus) $('isiTab').querySelector('.sasaran [aria-pressed=true]').focus();
    // Bingkai yang panjang digulir supaya foto yang dipilih kelihatan
    if (i >= 0) { const p = $('panggung'), [, y, , h] = slots()[i], r = $('kertas').getBoundingClientRect(), t = r.top - p.getBoundingClientRect().top + (y + h / 2) * skala - p.clientHeight / 2; if (p.scrollHeight > p.clientHeight + 2) p.scrollBy({ top: t, behavior: hidup.diam() ? 'auto' : 'smooth' }); }
  }

  function tambah(it, titik) {
    const p = $('panggung').getBoundingClientRect(), k = $('kertas').getBoundingClientRect(), L = JP.tata(tpl), n = st.items.length % 5;
    it.x = L.w / 2 + (n - 2) * L.w * .06; it.y = (Math.max(p.top, k.top) + Math.min(p.bottom, k.bottom)) / 2 / skala - k.top / skala + (n - 2) * L.w * .04; it.rot = 0;
    if (titik) { it.x = (titik.x - k.left) / skala; it.y = (titik.y - k.top) / skala; }
    batas(it); st.items.push(it); pilihan = it; lapis(); gambar(); membal(it);
  }

  // Di laptop, stiker bisa ditarik langsung dari daftar ke foto. Di HP cukup diketuk
  function bisaDitarik(b, id) {
    let a = null, hantu = null, baru = false; const ukuran = () => JP.tata(tpl).w * .24;
    b.addEventListener('pointerdown', e => { baru = false; if (e.pointerType === 'mouse' && e.button === 0) { a = { x: e.clientX, y: e.clientY }; b.setPointerCapture(e.pointerId); } });
    b.addEventListener('pointermove', e => {
      if (!a) return; if (!hantu && Math.hypot(e.clientX - a.x, e.clientY - a.y) > 6) { hantu = el('img', { src: JP.stickerURL(id), alt: '', class: 'hantu', style: `width:${ukuran() * skala}px` }); document.body.append(hantu); }
      if (hantu) { hantu.style.left = e.clientX + 'px'; hantu.style.top = e.clientY + 'px'; }
    });
    const lepas = e => {
      if (hantu) { hantu.remove(); baru = true; const r = $('kertas').getBoundingClientRect(), p = $('panggung').getBoundingClientRect(), x = e.clientX, y = e.clientY;
        if (e.type === 'pointerup' && x > r.left && x < r.right && y > Math.max(r.top, p.top) && y < Math.min(r.bottom, p.bottom)) tambah({ jenis: 'stiker', id, s: ukuran() }, { x, y }); }
      a = hantu = null;
    };
    b.addEventListener('pointerup', lepas); b.addEventListener('pointercancel', lepas);
    b.addEventListener('click', () => { if (baru) { baru = false; return; } tambah({ jenis: 'stiker', id, s: ukuran() }); });
  }

  const TAB = {
    Foto() {
      const n = slots().length; fotoAktif = Math.min(fotoAktif, n - 1); const f = () => foto[fotoAktif], kotak = () => slots()[fotoAktif].slice(2, 4), info = () => JP.crop(f(), ...kotak());
      const pilihFoto = i => { fotoAktif = i; pilihan = { slot: i }; lapis(); segarFoto(); };
      const baris = el('div', { class: 'sasaran pilihFoto', role: 'group', 'aria-label': 'Foto yang diedit' }, ...(n > 1 ? slots().map((_, i) => el('button', { 'aria-label': `Edit foto ${i + 1}`, onclick: () => pilihFoto(i) }, el('img', { src: miniFoto(foto[i]), alt: '' }), el('b', {}, String(i + 1)))) : []));
      // Zoom memakai skala logaritma. Nol berarti foto pas memenuhi kotak, di bawah nol foto mengecil sampai terlihat utuh
      const keZoom = v => v >= 0 ? JP.ZOOM ** (v / 100) : info().zMin ** (-v / 100), dariZoom = q => q.z >= 1 ? Math.log(q.z) / Math.log(JP.ZOOM) * 100 : -Math.log(q.z) / Math.log(q.zMin) * 100;
      const ubah = () => { gambar(true); segarFoto(); }, atur = z => { JP.zoomFoto(f(), ...kotak(), z); ubah(); };
      const zoom = el('input', { type: 'range', id: 'zoomFoto', min: -100, max: 100, step: 1, 'aria-label': 'Zoom foto', oninput: e => atur(keZoom(Math.abs(e.target.value) < 4 ? 0 : +e.target.value)) }), angka = el('output', {});
      const miring = el('input', { type: 'range', id: 'miringFoto', min: -45, max: 45, step: 1, 'aria-label': 'Kemiringan foto', oninput: e => { const v = +e.target.value; f().m = Math.abs(v) < 2 ? 0 : v; ubah(); } }), derajat = el('output', {});
      const tombol = (nama, d, aksi) => el('button', { class: 'halus', onclick: () => { aksi(f()); ubah(); } }, ikon(d), nama);
      segarFoto = () => {
        if (tab !== 'Foto' || !f()) return; const q = info(); [...baris.children].forEach((b, i) => b.setAttribute('aria-pressed', i === fotoAktif));
        zoom.min = q.zMin < .99 ? -100 : 0; zoom.value = dariZoom(q); angka.textContent = Math.round(q.z * 100) + '%'; miring.value = f().m || 0; derajat.textContent = (f().m || 0) + '\u00b0';
      };
      segarFoto();
      return [...(n > 1 ? [baris] : []), el('p', { class: 'ket' }, matchMedia('(pointer: coarse)').matches ? 'Geser fotonya di bingkai, cubit untuk zoom.' : 'Geser fotonya langsung di bingkai, scroll untuk zoom.'),
        el('div', { class: 'geser' }, el('span', {}, 'Zoom'), el('button', { class: 'halus', 'aria-label': 'Perkecil', onclick: () => atur(info().z / 1.15) }, ikon('M5 12h14')), zoom, el('button', { class: 'halus', 'aria-label': 'Perbesar', onclick: () => atur(info().z * 1.15) }, ikon('M5 12h14M12 5v14')), angka),
        el('div', { class: 'geser' }, el('span', {}, 'Miring'), miring, derajat),
        el('div', { class: 'alatFoto' }, tombol('Putar', 'M20 11a8 8 0 1 0-2 6M20 5v6h-6', p => { p.q = ((p.q || 0) + 1) % 4; }), tombol('Balik', 'M12 3v18M8 7L3 17h5zM16 7l5 10h-5z', p => { p.fx = !p.fx; p.px = 1 - p.px; p.m = -(p.m || 0); }),
          tombol('Utuh', 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', p => { p.px = p.py = .5; JP.zoomFoto(p, ...kotak(), 0); }), tombol('Reset', 'M4 11a8 8 0 1 1 2 6M4 5v6h6', p => Object.assign(p, { px: .5, py: p.py0 === undefined ? .5 : p.py0, z: 1, q: 0, m: 0, fx: false })))];
    },
    Template() {
      // Kalau fotonya kurang, kembali ke layar foto untuk mengambil sisanya
      const g = el('div', { class: 'gulir pilihan' }), n = slots().length, kecilan = foto.slice(0, n).map(f => efKecil(f));
      const atur = tombolJumlah(el('div', { class: 'jumlah' }), JP.JUMLAH, n, m => { const t = JP.varian(tpl, m); if (JP.tata(t).slots.every((_, i) => foto[i])) { gantiTemplate(t); isiTab(); } else { catat(); pakai(t); history.back(); } });
      JP.templates.forEach(asal => {
        const t = JP.varian(asal, n), s = JP.newState(t), k = t.id === tpl.id; s.photos = kecilan.map((src, i) => ({ src, ...JP.sunting(foto[i]), ef: null }));
        g.append(el('button', { 'aria-pressed': k, 'aria-label': 'Template ' + t.nama, onclick: e => { gantiTemplate(t); tekan(g, e.currentTarget); if (t.grup === 'kampus' && !st.logo && !sudahTanya.size) popLogo(); } }, JP.render(t, s, 236 / JP.tata(t).h)));
      });
      return [atur, g];
    },
    Efek() {
      const n = slots().length; if (sasaran >= n || n < 2) sasaran = -1; const kena = () => sasaran >= 0 ? [foto[sasaran]] : slots().map((_, i) => foto[i]), id = f => f.ef ? f.ef.id : '';
      const baris = el('div', { class: 'sasaran', role: 'group', 'aria-label': 'Foto yang diberi efek' }), g = el('div', { class: 'gulir' });
      const isiBaris = () => baris.replaceChildren(el('button', { 'aria-pressed': sasaran < 0, onclick: () => pilihSasaran(-1, true) }, 'Semua'), ...slots().map((_, i) => el('button', { 'aria-pressed': sasaran === i, 'aria-label': `Foto ${i + 1}, efek ${foto[i].ef ? JP.efek.DAFTAR[id(foto[i])].nama : 'normal'}`, onclick: () => pilihSasaran(i, true) }, el('img', { src: miniFoto(foto[i]), alt: '' }), el('b', {}, String(i + 1)))));
      const kuat = el('input', { type: 'range', id: 'kuatEfek', min: 5, max: 100, step: 1, 'aria-label': 'Kekuatan efek', oninput: e => { kena().forEach(f => { if (f.ef) f.ef = { ...f.ef, k: +e.target.value / 100 }; }); angka.textContent = e.target.value + '%'; gambar(true); }, onchange: () => { if (n > 1) isiBaris(); } }), angka = el('output', {}), ket = el('p', { class: 'ket' });
      let kabar = '';
      // Muka dicari satu per satu, lalu layarnya digambar lagi
      const cari = () => { kabar = ''; bacaMuka(kena()).then(ada => { if (ada && layar === 'hias') { gambar(true); if (tab === 'Efek' && g.isConnected) segar(); } }, e => { console.error(e); kabar = 'Efek mukanya gagal dimuat. Cek internetmu, lalu coba lagi.'; if (g.isConnected) segar(); }); };
      const segar = () => {
        const f = kena().find(q => q.ef), semua = kena(); kuat.disabled = !f; kuat.value = f ? f.ef.k * 100 : 50; angka.textContent = f ? Math.round(f.ef.k * 100) + '%' : ''; [...g.children].forEach(b => b.setAttribute('aria-pressed', semua.every(q => id(q) === b.dataset.id)));
        const d = f && JP.efek.DAFTAR[f.ef.id], belum = d && d.muka && semua.some(q => q.ef && !JP.muka.ada(q.src)), kurang = d && d.muka && !belum && semua.some(q => q.ef && JP.muka.dari(q.src).length < (d.butuh || 1));
        ket.textContent = kabar || (belum ? 'Nyari mukanya dulu, tunggu bentar...' : kurang ? d.butuh ? 'Efek ini butuh minimal 2 orang di fotonya.' : 'Ada foto yang mukanya gak ketemu. Coba efek lain di situ, ya.' : d && (d.acak || d.tanya || f.ef.id === 'kacamata') ? 'Pencet efeknya lagi buat ngacak ulang.' : d && d.titik ? 'Geser di fotonya buat mindahin pusat efek.' : 'Efek bisa digabung sama filter warna.'); if (n > 1) isiBaris(); $('lapis').querySelectorAll('.kotakEfek').forEach(e => e.segar());
      };
      ['', ...Object.keys(JP.efek.DAFTAR)].forEach(e => { const c = el('canvas', { width: 164, height: 164 }), b = el('button', { class: 'filter', onclick: () => { kena().forEach(f => { f.ef = e && f.ef ? { ...efekBaru(e, f), x: f.ef.x, y: f.ef.y, t: f.ef.t } : efekBaru(e, f); }); cari(); segar(); gambar(true); hidup.suara.bip(e ? 880 : 520, .05); } }, c, e ? JP.efek.DAFTAR[e].nama : 'Normal'); b.dataset.id = c.dataset.id = e; g.append(b); });
      const dasarKecil = efKecil({ src: foto[Math.max(0, sasaran)].src }, 300); isiEfek(g.querySelectorAll('canvas'), () => dasarKecil, () => tab === 'Efek'); segar();
      return [...(n > 1 ? [baris] : []), el('div', { class: 'geser' }, el('span', {}, 'Kuat'), kuat, angka), ket, g];
    },
    Filter() {
      const n = slots().length; if (sasaran >= n || n < 2) sasaran = -1;
      const kecil = (f, u) => { const a = efKecil(f), m = Math.min(a.width, a.height), c = el('canvas', { width: u, height: u }); c.getContext('2d').drawImage(a, (a.width - m) / 2, (a.height - m) * .35, m, m, 0, 0, u, u); return c; };
      const berfilter = (c0, id) => { const c = JP.applyFilter(c0, id); if (c !== c0) return c; const s = el('canvas', { width: c0.width, height: c0.height }); s.getContext('2d').drawImage(c0, 0, 0); return s; };
      const g = el('div', { class: 'gulir' }), c0 = kecil(foto[Math.max(0, sasaran)], 164), mini = slots().map((_, i) => kecil(foto[i], 80));
      const dipakai = id => sasaran >= 0 ? JP.filterUntuk(st, sasaran) === id : slots().every((_, i) => JP.filterUntuk(st, i) === id);
      // Baris pilihan foto: Semua, lalu gambar kecil tiap foto dengan filternya masing-masing
      const baris = el('div', { class: 'sasaran', role: 'group', 'aria-label': 'Foto yang diberi filter' });
      const isiBaris = () => baris.replaceChildren(el('button', { 'aria-pressed': sasaran < 0, onclick: () => pilihSasaran(-1, true) }, 'Semua'),
        ...mini.map((c, i) => el('button', { 'aria-pressed': sasaran === i, 'aria-label': `Foto ${i + 1}, filter ${JP.filters[JP.filterUntuk(st, i)].nama}`, onclick: () => pilihSasaran(i, true) }, berfilter(c, JP.filterUntuk(st, i)), el('b', {}, String(i + 1)))));
      Object.entries(JP.filters).forEach(([id, f]) => g.append(el('button', { class: 'filter', 'aria-pressed': dipakai(id), onclick: e => {
        // Memilih untuk semua foto menghapus pilihan per foto
        if (sasaran < 0) { st.filter = id; st.filterFoto = []; } else st.filterFoto[sasaran] = id;
        tekan(g, e.currentTarget); isiBaris(); gambar(true);
      } }, berfilter(c0, id), f.nama)));
      if (n < 2) return [g]; isiBaris(); return [baris, el('p', { class: 'ket' }, 'Pilih fotonya dulu, atau ketuk langsung di bingkai, lalu pilih filternya.'), g];
    },
    Bingkai() {
      const g = el('div', { class: 'warna' }), semua = [...tpl.warna, ['#ffffff', '#2b2530', '#f0436b'], ['#2b2530', '#ffffff', '#f9c440'], ['#cfe6d4', '#1f4a3d', '#ffffff'], ['#d9d2f7', '#43308a', '#ffffff']];
      const sama = p => p.join() === st.warna.join();
      semua.forEach(p => g.append(el('button', { 'aria-pressed': sama(p), 'aria-label': 'Warna bingkai ' + p[0], style: `background:linear-gradient(135deg,${p[0]} 62%,${p[2]} 62%)`, onclick: e => { st.warna = p; tekan(g, e.currentTarget); lain.classList.remove('aktif'); gambar(true); } })));
      const lain = el('label', { title: 'Warna sendiri', class: semua.some(sama) ? '' : 'aktif' }, el('input', { type: 'color', 'aria-label': 'Pilih warna sendiri', value: st.warna[0], oninput: e => {
        const h = e.target.value, [r, b, c] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), terang = r * .3 + b * .59 + c * .11 > 150;
        st.warna = [h, terang ? '#2b2530' : '#ffffff', tpl.warna[0][2]]; tekan(g, null); lain.classList.add('aktif'); gambar(true);
      } }));
      g.append(lain); const ket = el('p', { class: 'ket' }, 'Lingkaran pelangi untuk memilih warna sendiri.'); if (tpl.grup !== 'kampus') return [g, ket];
      return [el('div', { class: 'logoKampus' }, el('button', { class: 'utama', onclick: () => popLogo() }, st.logo ? 'Ganti logo' : 'Pasang logo asli kampus'), ...(st.logo ? [el('button', { class: 'halus', onclick: () => pasangLogo(null) }, 'Lepas')] : [])), g, ket];
    },
    Stiker() {
      const kabar = el('p', { class: 'ket', role: 'status' }, 'Stiker buatanmu hanya tersimpan di perangkat ini.'), ku = el('div', { class: 'stiker' }), g = el('div', { class: 'stiker' });
      const tombol = (id, nama) => { const b = el('button', { 'aria-label': nama }, el('img', { src: JP.stickerURL(id), alt: '' })); bisaDitarik(b, id); return b; };
      const isiKu = () => { ku.hidden = !JP.stikerku.daftar().length; ku.replaceChildren(...JP.stikerku.daftar().map((id, i) => el('div', { class: 'punyaku' }, tombol(id, `Tambah stikermu ${i + 1}`), el('button', { class: 'buang', 'aria-label': `Hapus stikermu ${i + 1}`, onclick: () => { JP.stikerku.hapus(id); isiKu(); } }, ikon('M6 6l12 12M18 6L6 18'))))); };
      const jadi = id => { if (!id) return; isiKu(); if (layar === 'hias') { catat(); tambah({ jenis: 'stiker', id, s: JP.tata(tpl).w * .32 }); catat(); } };
      const berkasStiker = el('input', { type: 'file', accept: 'image/*', multiple: true, hidden: true, id: 'berkasStiker', onchange: async e => {
        const semua = [...e.target.files]; e.target.value = ''; for (const f of semua) try { jadi(await JP.stikerku.dariGambar(f)); } catch (x) { kabar.textContent = x.message; }
      } });
      Object.keys(JP.stickers).filter(id => !JP.stickerHidden.includes(id)).forEach((id, i) => g.append(tombol(id, `Tambah stiker ${i + 1}`)));
      isiKu();
      return [el('div', { class: 'pil bikinStiker' }, el('button', { onclick: () => berkasStiker.click() }, 'Upload gambar'), el('button', { onclick: async () => jadi(await JP.stikerku.coret()) }, 'Gambar sendiri'), el('button', { onclick: async () => jadi(await JP.stikerku.tulisan()) }, 'Tulis sendiri')), berkasStiker, kabar, ku, g];
    },
    Teks() {
      const isi = el('input', { type: 'text', maxlength: 40, placeholder: 'Tulis sesuatu', enterkeyhint: 'done', 'aria-label': 'Teks tambahan' });
      const pasang = () => { const v = isi.value.trim(); if (!v) return isi.focus(); isi.value = ''; isi.blur(); tambah({ jenis: 'teks', teks: v, s: JP.tata(tpl).w * .1, ...teksBaru }); huruf.scrollIntoView({ block: 'nearest' }); };
      isi.addEventListener('keydown', e => { if (e.key === 'Enter') pasang(); });
      // Huruf dan warna berlaku untuk teks yang sedang dipilih, atau teks berikutnya
      const setel = (k, v) => { teksBaru[k] = v; if (pilihan && pilihan.jenis === 'teks') { pilihan[k] = v; lapis(); gambar(); } };
      const huruf = el('div', { class: 'hurufs' }), warna = el('div', { class: 'warna' });
      Object.entries(JP.fonts).forEach(([id, f]) => huruf.append(el('button', { 'aria-pressed': teksBaru.font === id, style: `font-family:${f.css.match(/".*"/)[0].replace(/"/g, "'")};${id === 'anggun' ? 'font-style:italic;' : ''}font-weight:${/700/.test(f.css) ? 700 : 400}`, onclick: e => { tekan(huruf, e.currentTarget); setel('font', id); } }, f.nama)));
      ['#ffffff', '#121417', '#d3202a', '#1549c4', '#14513c', '#f9c440', '#f0436b', '#6a5be0'].forEach(w => warna.append(el('button', { 'aria-pressed': teksBaru.warna === w, 'aria-label': 'Warna teks ' + w, style: 'background:' + w, onclick: e => { tekan(warna, e.currentTarget); setel('warna', w); } })));
      const cek = el('input', { type: 'checkbox', onchange: e => { st.tanggal = e.target.checked; gambar(true); } }); cek.checked = st.tanggal;
      const bawaan = el('input', { type: 'text', maxlength: 40, oninput: e => { st.teks = e.target.value; gambar(true); } }); bawaan.value = st.teks;
      return [el('div', { class: 'form' }, el('label', {}, 'Tulisan di bingkai', bawaan), el('label', { class: 'cek' }, cek, 'Tampilkan tanggal'),
        el('label', {}, 'Teks tambahan'), el('div', { class: 'gabung' }, isi, el('button', { class: 'kedua', onclick: pasang }, 'Tambah')), huruf, warna)];
    },
  };
  const GAMBAR_TAB = { Efek: 'M12 12a1 1 0 0 1 2 1 3 3 0 0 1-5 1 4.5 4.5 0 0 1 4-6 6 6 0 0 1 5 8 7.5 7.5 0 0 1-13-1A9 9 0 0 1 12 3', Foto: 'M7 2v15h15M2 7h15v15', Template: 'M4 4h7v16H4zM14 4h6v7h-6zM14 14h6v6h-6z', Filter: 'M12 3l2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4z', Bingkai: 'M3 3h18v18H3zM8 8h8v8H8z', Stiker: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M9 10v.1M15 10v.1M8 14q4 4 8 0', Teks: 'M5 7V4h14v3M12 4v16M9 20h6' };
  function isiTab() {
    $('tab').replaceChildren(...Object.keys(TAB).filter(n => n !== 'Efek' || JP.efek.ada()).map(n => el('button', { role: 'tab', 'aria-selected': n === tab, onclick: () => { tab = n; if (pilihan && pilihan.slot !== undefined) pilihan = null; sasaran = -1; const p = $('panggung'), h = p.clientHeight; $('laci').dataset.tab = n; isiTab(); if (p.clientHeight !== h) ukur(); else lapis(); } }, ikon(GAMBAR_TAB[n]), el('span', {}, n))));
    $('isiTab').replaceChildren(...TAB[tab]()); $('isiTab').scrollTop = 0;
  }
  $('selesai').addEventListener('click', () => maju('hasil'));

  // ---------- Hasil ----------
  let url = null, berkas = null, buat = 0;
  async function masukHasil() {
    const no = ++buat, L = JP.tata(tpl); berkas = null; $('kabar').textContent = 'Sebentar, gambarnya sedang dibuat.';
    $('gambar').removeAttribute('src'); $('unduh').removeAttribute('href'); $('bagikan').hidden = true; $('ukuran').textContent = '';
    await tidur(60);
    const c = JP.render(tpl, st, L.skala), blob = await new Promise(r => c.toBlob(r, 'image/png')); const ukuran = `${c.width} x ${c.height} piksel`; c.width = c.height = 0;
    if (no !== buat) return;
    if (!blob) { $('kabar').textContent = 'Gambarnya gagal dibuat karena memori penuh. Tutup tab lain, lalu coba lagi.'; return; }
    if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(blob);
    const d = new Date(), z = n => String(n).padStart(2, '0'), nama = `${JP.config.nama.toLowerCase().replace(/\W+/g, '-')}-${d.getFullYear()}${z(d.getMonth() + 1)}${z(d.getDate())}-${z(d.getHours())}${z(d.getMinutes())}${z(d.getSeconds())}.png`;
    berkas = new File([blob], nama, { type: 'image/png' });
    JP.statistik.langkah('hasil'); JP.statistik.template('jadi', tpl); foto.slice(0, L.slots.length).forEach(f => { if (f.ef) JP.statistik.efek(f.ef.id); });
    $('gambar').src = url; $('unduh').href = url; $('unduh').download = nama; $('kabar').textContent = ''; $('ukuran').textContent = ukuran;
    await $('gambar').decode().catch(() => {}); if (no === buat && layar === 'hasil') { cetakHasil(); if (!hidup.diam()) setTimeout(() => { if (layar === 'hasil') hidup.hambur([...tpl.hiasan.map(h => h[0]).filter(i => i[0] !== '#' && JP.stickers[i]), 'kata-slay', 'krom'], innerWidth / 2, innerHeight * .4); }, 1500); }
    $('bagikan').hidden = !(navigator.canShare && navigator.canShare({ files: [berkas] }));
  }
  // Ide caption, bisa diganti dan disalin
  const captionBaru = JP.caption(), isiCaption = () => { $('isiCaption').textContent = captionBaru(); }; isiCaption();
  $('gantiCaption').addEventListener('click', isiCaption);
  $('salinCaption').addEventListener('click', async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText($('isiCaption').textContent); b.textContent = 'Tersalin!'; } catch (_) { getSelection().selectAllChildren($('isiCaption')); b.textContent = 'Tekan lama'; } setTimeout(() => { b.textContent = 'Salin'; }, 1800); });
  // Hasil keluar dari celah seperti kertas foto
  function cetakHasil() {
    if (hidup.diam()) return; const g = $('gambar'), c = $('celahHasil'), a = g.getBoundingClientRect(), b = g.parentNode.getBoundingClientRect();
    Object.assign(c.style, { left: a.left - b.left - 12 + 'px', top: a.top - b.top - 7 + 'px', width: a.width + 24 + 'px' }); c.hidden = false;
    g.animate([{ transform: 'translateY(-100%)', clipPath: 'inset(100% 0 0 0)' }, { transform: 'none', clipPath: 'inset(0 0 0 0)' }], { duration: 1500, easing: 'steps(18)' }).finished.finally(() => { c.hidden = true; });
  }
  $('unduh').addEventListener('click', () => { if (!url) return; JP.statistik.langkah('simpan'); $('kabar').textContent = 'Download dimulai. Cek folder Download atau File di perangkatmu.'; });
  $('bagikan').addEventListener('click', async () => {
    try { await navigator.share({ files: [berkas] }); JP.statistik.langkah('simpan'); } catch (e) { if (e.name !== 'AbortError') $('kabar').textContent = 'Tidak bisa dibagikan dari browser ini. Download dulu, lalu bagikan dari galeri.'; }
  });
  $('ulang').addEventListener('click', () => { foto = []; tpl = st = null; pilihan = null; history.go(-3); });

  // ---------- Mulai ----------
  JP.statistik.mulai(); if (JP.statistik.aktif()) document.querySelector('.privasi').append(' Yang dihitung cuma kunjungan, lama mampir, dan template yang dipakai, tanpa nama.');
  Promise.all([JP.loadStickers(), JP.stikerku.muat(), JP.loadContoh(), ...Object.values(JP.fonts).map(f => document.fonts.load(f.css.replace(/"/, '40px "'), 'Aa').catch(() => {}))])
    .then(merek).then(beranda).then(bilik).catch(e => { console.error(e); $('galeri').textContent = 'Template gagal dimuat. Coba muat ulang halaman.'; });
})();

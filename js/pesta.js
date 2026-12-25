// LATAR BAGIAN GEN Z, pilihan mood warna, dan ide caption.
(function () {
  const buat = (tag, kelas, gaya) => { const e = document.createElement(tag); e.className = kelas; Object.entries(gaya || {}).forEach(([k, v]) => e.style.setProperty(k, v)); return e; };
  const diam = () => JP.hidup.diam();

  // ---------- Judul dari huruf potongan majalah ----------
  const KERTAS = [['#1d1722', '#fff'], ['#fff', '#1d1722'], ['#c8ff3d', '#1d1722'], ['#5f3bff', '#fff'], ['#ffd43d', '#1d1722'], ['#ff5f3d', '#fff'], ['#a9f0ff', '#1d1722']], HURUF = ['Bungee', 'Abril Fatface', 'Bagel Fat One', 'Courier Prime', 'Anton', 'Pacifico'];
  JP.judulTempel = teks => {
    const h = document.createElement('h2'); h.className = 'tempelan'; h.setAttribute('aria-label', teks); let n = 0;
    teks.split(' ').forEach(kata => { const k = buat('span', 'kata'); k.setAttribute('aria-hidden', 'true'); [...kata].forEach(q => { const [a, b] = KERTAS[n * 3 % 7], s = buat('b', '', { background: a, color: b, 'font-family': `"${HURUF[n * 5 % 6]}"`, rotate: ((n * 7) % 5 - 2) * 2.6 + 'deg', translate: `0 ${n % 2 ? 5 : -4}px` }); s.textContent = q; k.append(s); n++; }); h.append(k); });
    return h;
  };

  // ---------- Panggung: sinar berputar, tulisan raksasa yang bergeser saat digulir, dan stiker melayang ----------
  const BARIS = ['CEKREK CEKREK CEKREK', 'GASKEUN BESTIE GASKEUN', 'SATU LAGI SATU LAGI', 'NO DEBAT NO DEBAT', 'JANGAN KEDIP JANGAN KEDIP'];
  // [stiker, gerak, tinggi %, ukuran px, lama gerak, posisi kiri %]
  const ISI = [['disko', 'apung', 9, 118, 6, 6], ['boba', 'apung', 30, 104, 7, 95], ['gummy', 'naik', 0, 72, 19, 12], ['cd', 'naik', 0, 84, 23, 88], ['bungasenyum', 'naik', 0, 66, 17, 40], ['krom', 'naik', 0, 58, 21, 64], ['headphone', 'apung', 62, 110, 8, 5], ['jedai', 'apung', 74, 92, 6, 96], ['sneaker', 'naik', 0, 78, 26, 26], ['lightstick', 'naik', 0, 88, 22, 76]];
  JP.pesta = () => {
    const w = buat('div', 'suasana pesta'), s = buat('div', 'panggungLatar'), warna = [1, 2, 3].map(i => buat('i', 'warnaPesta w' + i)); w.setAttribute('aria-hidden', 'true'); w.append(s); s.append(...warna, buat('i', 'sinarPesta'));
    const baris = BARIS.map((t, i) => { const e = buat('span', 'teksPesta', { '--i': i }); e.textContent = t + ' ' + t; s.append(e); return e; });
    ISI.forEach(([id, gerak, y, u, d, x], i) => { const e = buat('span', 'benda-latar g-' + gerak, { '--y': y + '%', '--u': u + 'px', '--d': d + 's', '--x': x + '%', '--n': -(i * 5.3) + 's' }), im = buat('img', ''); im.src = JP.stickerURL(id); im.alt = ''; im.draggable = false; e.append(im); s.append(e); });
    let tampak = false, tunda = 0;
    const atur = () => {
      tunda = 0; const r = w.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
      baris.forEach((e, i) => { const g = p * (i % 2 ? 38 : -38) - (i % 2 ? 42 : 4); e.style.transform = `translate3d(${g.toFixed(2)}%,0,0)`; }); warna.forEach((e, i) => { e.style.opacity = Math.min(1, Math.max(0, p * 3.4 - i * 1.05)); });
    };
    addEventListener('scroll', () => { if (tampak && !tunda) tunda = requestAnimationFrame(atur); }, { passive: true });
    new IntersectionObserver(l => { tampak = l[l.length - 1].isIntersecting; w.classList.toggle('tampak', tampak); if (tampak) atur(); }).observe(w);
    // Mengetuk latar menghamburkan stiker
    addEventListener('click', e => { if (!diam() && e.target.closest && e.target.closest('.babak') === w.parentNode && !e.target.closest('button,a')) JP.hidup.hambur(ISI.map(i => i[0]), e.clientX, e.clientY); });
    return w;
  };

  // ---------- Mood: warna website bisa dipilih, disimpan di perangkat ini saja ----------
  const G = '#1d1722', muka = (k, isi) => `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="${k}" stroke="${G}" stroke-width="4"/><g fill="none" stroke="${G}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${isi}</g></svg>`;
  const hati = x => `<path d="M${x} 25q-9-6-4-10 3-2 4 2 1-4 4-2 5 4-4 10z" fill="#e0184f" stroke="none" transform="translate(${-x * .3} -7) scale(1.3)"/>`;
  const MOOD = { bucin: ['Bucin', muka('#ff6fb5', hati(16) + hati(32) + '<path d="M16 31q8 7 16 0"/>')], slay: ['Slay', muka('#c8ff3d', '<path d="M11 19h11v5q-6 4-10 0zM26 19h11l-1 5q-5 4-10 0zM22 20h4" fill="#1d1722"/><path d="M18 33q8 3 13-3"/>')], healing: ['Healing', muka('#6fdcff', '<path d="M13 22q4 4 8 0M27 22q4 4 8 0M17 31q7 5 14 0"/>')], ngegas: ['Ngegas', muka('#ff8a3d', '<path d="M12 16l9 5M36 16l-9 5M17 25v1M31 25v1"/><path d="M15 32h18v4H15z" fill="#fff" stroke-width="3"/>')] };
  JP.mood = wadah => {
    let kini = 'bucin'; try { kini = localStorage.getItem('jepretin-mood') || kini; } catch (_) {} if (!MOOD[kini]) kini = 'bucin';
    const pakai = id => { kini = id; document.documentElement.dataset.mood = id; [...wadah.querySelectorAll('button')].forEach(b => b.setAttribute('aria-pressed', b.dataset.id === id)); try { localStorage.setItem('jepretin-mood', id); } catch (_) {} };
    const g = buat('div', 'moods'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', 'Pilih mood warna website');
    Object.entries(MOOD).forEach(([id, [nama, gambar]]) => { const b = buat('button', ''); b.dataset.id = id; b.innerHTML = gambar + `<span>${nama}</span>`; b.addEventListener('click', () => { pakai(id); JP.hidup.suara.siap(); JP.hidup.suara.bip(620, .08); if (!diam()) b.firstChild.animate([{ transform: 'none' }, { transform: 'scale(1.3) rotate(-18deg)' }, { transform: 'rotate(360deg)' }], { duration: 480, easing: 'ease-out' }); }); g.append(b); });
    const p = document.createElement('p'); p.textContent = 'Mood kamu hari ini?'; wadah.append(p, g); pakai(kini);
  };

  // ---------- Ide caption di layar hasil. Tambah kalimat baru di sini ----------
  const CAPTION = ['niatnya sekali jepret, jadinya sekali galeri', 'bukti kalau wacana kita kadang terjadi', 'jangan di-zoom, nanti naksir', 'definisi healing murah meriah', 'yang penting gayanya dulu', 'muka boleh capek, foto tetap kece', 'geng tanpa rencana, hasil luar biasa', 'plot twist: ini foto pertama dan langsung jadi', 'kalau lucu bilang, kalau jelek diem', 'satu frame, seribu cerita gak jelas', 'POV: kita lagi jadi pemeran utama', 'gak ada yang nyuruh, tapi kita niat banget', 'foto dulu, tugas belakangan', 'simpan ini buat dikirim pas kalian ulang tahun'];
  JP.caption = () => { let sisa = []; return () => { if (!sisa.length) sisa = [...CAPTION].sort(() => Math.random() - .5); return sisa.pop(); }; };
})();

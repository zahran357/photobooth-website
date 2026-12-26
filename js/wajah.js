// WAJAHMU DI SEMUA TEMPLATE. Jendela kecil yang memotret tiga kali, lalu fotonya dipasang ke semua kartu di halaman depan.
// Fotonya hanya disimpan di memori halaman ini, tidak dikirim ke mana pun.
(function () {
  const el = (tag, a = {}, ...isi) => { const e = document.createElement(tag); for (const k in a) k.startsWith('on') ? e.addEventListener(k.slice(2), a[k]) : e.setAttribute(k, a[k]); e.append(...isi); return e; };
  const tidur = ms => new Promise(r => setTimeout(r, ms));
  // selesai(daftar) menerima video atau gambar yang sudah disalin ke kanvas. kembalikan: fungsi untuk memakai foto contoh lagi
  JP.wajah = ({ selesai, kembalikan }) => {
    const { suara, diam } = JP.hidup; let aliran = null, sibuk = false, tutup = false;
    const video = el('video', { muted: '', playsinline: '', autoplay: '' }), hitung = el('b', { class: 'angka', 'aria-live': 'assertive' }), kilat = el('i', { class: 'kilat' }), titik = el('span', { class: 'titik', 'aria-hidden': 'true' }, el('i'), el('i'), el('i')), kabar = el('p', { class: 'kabar', role: 'status' }); video.muted = true; const balik = JP.balikDepan(); if (balik) video.style.transform = 'scaleX(-1)';
    const berkas = el('input', { type: 'file', accept: 'image/*', multiple: '', hidden: '', onchange: async e => {
      const hasil = []; for (const f of [...e.target.files].slice(0, 6)) { const u = URL.createObjectURL(f); try { const im = new Image(); im.src = u; await im.decode(); hasil.push(salin(im, im.naturalWidth, im.naturalHeight)); } catch (_) { /* file rusak dilewati */ } finally { URL.revokeObjectURL(u); } }
      if (hasil.length) kirim(hasil, .35); else kabar.textContent = 'File itu tidak bisa dibuka. Coba foto JPG atau PNG.';
    } });
    const mulai = el('button', { class: 'utama', disabled: '', onclick: jepret }, 'Mulai, 3 foto'), galeri = el('button', { class: 'halus', onclick: () => berkas.click() }, 'Pilih dari galeri');
    const j = el('dialog', { class: 'bikin wajah', 'aria-label': 'Lihat wajahmu di semua template' }, el('h3', {}, 'Lihat wajahmu di semua template'), el('div', { class: 'cermin3' }, video, hitung, titik, kilat), kabar, el('div', { class: 'aksi' }, mulai, galeri),
      ...(kembalikan ? [el('button', { class: 'halus', onclick: () => { j.close(); kembalikan(); } }, 'Pakai foto contoh lagi')] : []), el('button', { onclick: () => j.close() }, 'Tutup'), berkas);
    const salin = (s, w, h, balik) => { const k = Math.min(1, 1600 / Math.max(w, h)), c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; if (balik) x.setTransform(-1, 0, 0, 1, c.width, 0); x.drawImage(s, 0, 0, c.width, c.height); return c; };
    const kirim = (hasil, py) => { j.close(); selesai(hasil, py); };
    async function jepret() {
      if (sibuk) return; sibuk = true; mulai.disabled = galeri.disabled = true; suara.siap(); const hasil = [];
      for (let n = 0; n < 3; n++) {
        kabar.textContent = ['Senyum dulu!', 'Ganti gaya!', 'Satu lagi, yang paling lucu!'][n];
        for (let d = n ? 2 : 3; d; d--) { hitung.textContent = d; suara.bip(d === 1 ? 990 : 660); if (!diam()) hitung.animate([{ scale: 1.6, opacity: 0 }, { scale: 1, opacity: 1, offset: .3 }, { scale: .8, opacity: 0 }], { duration: 850 }); await tidur(850); if (tutup) return; }
        hitung.textContent = ''; if (!video.videoWidth) { kabar.textContent = 'Kameranya berhenti. Pilih foto dari galeri saja, ya.'; sibuk = false; galeri.disabled = false; return; }
        hasil.push(salin(video, video.videoWidth, video.videoHeight, balik)); titik.children[n].className = 'isi'; suara.jepret(); if (!diam()) kilat.animate([{ opacity: 1 }, { opacity: 0 }], 420); await tidur(420); if (tutup) return;
      }
      kirim(hasil, .5);
    }
    j.addEventListener('close', () => { tutup = true; if (aliran) aliran.getTracks().forEach(t => t.stop()); j.remove(); });
    addEventListener('popstate', () => j.open && j.close(), { once: true });
    document.body.append(j); j.showModal(); kabar.textContent = 'Menyalakan kamera...';
    (navigator.mediaDevices && navigator.mediaDevices.getUserMedia ? navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 960 } } }) : Promise.reject()).then(async s => {
      if (tutup) return s.getTracks().forEach(t => t.stop()); aliran = s; video.srcObject = s; await video.play().catch(() => {}); mulai.disabled = false; kabar.textContent = 'Fotomu tetap di perangkat ini.';
    }).catch(() => { j.classList.add('tanpaKamera'); kabar.textContent = 'Kameranya tidak bisa dibuka. Tidak apa-apa, pilih satu sampai enam foto dari galeri.'; });
  };
})();

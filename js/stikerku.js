// STIKER BUATAN SENDIRI: upload gambar, gambar pakai jari, atau tulisan.
// Disimpan di browser perangkat ini saja (IndexedDB), tidak dikirim ke mana pun.
(function () {
  const S = 480, el = (tag, a = {}, ...isi) => { const e = document.createElement(tag); for (const k in a) k.startsWith('on') ? e.addEventListener(k.slice(2), a[k]) : a[k] !== false && e.setAttribute(k, a[k] === true ? '' : a[k]); e.append(...isi); return e; };
  const kanvas = (w = S, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

  // ---------- Simpanan ----------
  let daftar = [];
  const db = new Promise((ok, no) => { const r = indexedDB.open('jepretin', 1); r.onupgradeneeded = () => r.result.createObjectStore('stiker', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  db.catch(() => {});
  const simpanan = async (mode, f) => { const t = (await db).transaction('stiker', mode), r = f(t.objectStore('stiker')); return new Promise((ok, no) => { t.oncomplete = () => ok(r.result); t.onerror = t.onabort = () => no(t.error); }); };
  async function muat() {
    try { for (const { id, url } of await simpanan('readonly', s => s.getAll())) { await JP.daftarStiker(id, url); daftar.push(id); } } catch (_) { /* Mode privat: stiker tetap bisa dipakai, hanya tidak tersimpan */ }
  }
  async function simpan(c) {
    const id = 'ku-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), url = rapikan(c).toDataURL('image/png');
    await JP.daftarStiker(id, url); daftar.unshift(id); simpanan('readwrite', s => s.put({ id, url })).catch(() => {}); return id;
  }
  function hapus(id) { daftar = daftar.filter(i => i !== id); simpanan('readwrite', s => s.delete(id)).catch(() => {}); }

  // Memotong bagian kosong lalu menaruh gambar di tengah kotak
  function kotakIsi(c) {
    const d = c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, c.width, c.height).data; let a = c.width, b = c.height, x = -1, y = -1;
    for (let j = 0; j < c.height; j++) for (let i = 0; i < c.width; i++) if (d[(j * c.width + i) * 4 + 3] > 12) { if (i < a) a = i; if (i > x) x = i; if (j < b) b = j; if (j > y) y = j; }
    return x < 0 ? null : [a, b, x - a + 1, y - b + 1];
  }
  function rapikan(c) {
    const q = kotakIsi(c); if (!q) return c; const o = kanvas(), k = (S - 8) / Math.max(q[2], q[3]), x = o.getContext('2d'); x.imageSmoothingQuality = 'high';
    x.drawImage(c, ...q, (S - q[2] * k) / 2, (S - q[3] * k) / 2, q[2] * k, q[3] * k); return o;
  }

  // Menghapus latar polos: mulai dari tepi gambar, warna yang mirip dibuat tembus pandang
  function tanpaLatar(c, toleransi) {
    const W = c.width, H = c.height, o = kanvas(W, H), x = o.getContext('2d', { willReadFrequently: true }); x.drawImage(c, 0, 0);
    const g = x.getImageData(0, 0, W, H), d = g.data, sudah = new Uint8Array(W * H), antre = [], T = toleransi * toleransi * 3;
    const mulai = i => { if (!sudah[i]) { sudah[i] = 1; antre.push(i, i); } };
    for (let i = 0; i < W; i += 6) { mulai(i); mulai((H - 1) * W + i); } for (let j = 0; j < H; j += 6) { mulai(j * W); mulai(j * W + W - 1); }
    while (antre.length) {
      const asal = antre.pop(), i = antre.pop(), p = i % W, q = asal * 4; d[i * 4 + 3] = 0;
      for (const n of [p ? i - 1 : -1, p < W - 1 ? i + 1 : -1, i - W, i + W]) {
        if (n < 0 || n >= W * H || sudah[n]) continue; const k = n * 4, a = d[k] - d[q], b = d[k + 1] - d[q + 1], e = d[k + 2] - d[q + 2];
        if (a * a + b * b + e * e < T) { sudah[n] = 1; antre.push(n, asal); }
      }
    }
    // Tepi dibuat sedikit halus
    for (let i = W; i < W * H - W; i++) if (!sudah[i] && (sudah[i - 1] || sudah[i + 1] || sudah[i - W] || sudah[i + W])) d[i * 4 + 3] *= .55;
    x.putImageData(g, 0, 0); return o;
  }
  const BENTUK = {
    Asli: null, Bulat: x => x.arc(240, 240, 238, 0, 7),
    Hati: x => { x.moveTo(240, 462); x.bezierCurveTo(-90, 236, 40, -40, 240, 104); x.bezierCurveTo(440, -40, 570, 236, 240, 462); },
    Bintang: x => { for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 128 : 238; x.lineTo(240 + r * Math.cos(a), 254 + r * Math.sin(a)); } x.closePath(); },
  };
  function potong(c, nama) {
    if (!BENTUK[nama]) return c; const o = kanvas(), x = o.getContext('2d'), k = S / Math.min(c.width, c.height); x.beginPath(); BENTUK[nama](x); x.clip();
    x.drawImage(c, (S - c.width * k) / 2, (S - c.height * k) * .35, c.width * k, c.height * k); return o;
  }

  // ---------- Jendela ----------
  function jendela(judul, isi, tombol, saatSimpan) {
    return new Promise(selesai => {
      const kabar = el('p', { class: 'kabar', role: 'status' }), ok = el('button', { class: 'utama' }, tombol), d = el('dialog', { class: 'bikin', 'aria-label': judul }, el('h3', {}, judul), ...isi, kabar, el('div', { class: 'aksi' }, el('button', { class: 'halus', onclick: () => d.close() }, 'Batal'), ok));
      let hasil = null; ok.addEventListener('click', async () => { const c = saatSimpan(); if (typeof c === 'string') { kabar.textContent = c; return; } ok.disabled = true; hasil = await simpan(c); d.close(); });
      const pergi = () => d.close(); addEventListener('popstate', pergi);
      d.addEventListener('close', () => { removeEventListener('popstate', pergi); d.remove(); selesai(hasil); }); document.body.append(d); d.showModal();
    });
  }
  const pilihan = (nama, pilih, awal) => { const g = el('div', { class: 'pil', role: 'group' }); nama.forEach(n => g.append(el('button', { 'aria-pressed': String(n === awal), onclick: e => { [...g.children].forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); pilih(n); } }, n))); return g; };

  async function dariGambar(berkas, judul = 'Stiker dari gambarmu', tombol = 'Jadikan stiker') {
    const url = URL.createObjectURL(berkas), im = new Image();
    try { im.src = url; await im.decode(); } catch (_) { URL.revokeObjectURL(url); throw new Error('Gambar ini tidak bisa dibuka. Coba gambar JPG atau PNG.'); }
    const w = im.naturalWidth || S, h = im.naturalHeight || S, k = Math.min(1, 720 / Math.max(w, h)), asal = kanvas(Math.max(1, Math.round(w * k)), Math.max(1, Math.round(h * k))); asal.getContext('2d').drawImage(im, 0, 0, asal.width, asal.height); URL.revokeObjectURL(url);
    const px = asal.getContext('2d').getImageData(0, 0, asal.width, asal.height).data; let bening = false; for (let i = 3; i < px.length; i += 40) if (px[i] < 200) { bening = true; break; }
    const lihat = kanvas(); lihat.className = 'papanGambar'; let bentuk = 'Asli', bersih = false, kuat = 28, jadi = asal;
    const segar = () => { jadi = potong(bersih ? tanpaLatar(asal, kuat) : asal, bentuk); const x = lihat.getContext('2d'); x.clearRect(0, 0, S, S); const q = kotakIsi(jadi); if (q) x.drawImage(rapikan(jadi), 0, 0); };
    const geser = el('input', { type: 'range', min: 6, max: 90, value: kuat, oninput: e => { kuat = +e.target.value; segar(); } }), baris = el('label', { class: 'geser', hidden: true }, 'Kekuatan', geser);
    const cek = el('input', { type: 'checkbox', onchange: e => { bersih = e.target.checked; baris.hidden = !bersih; segar(); } });
    segar();
    return jendela(judul, [lihat, pilihan(Object.keys(BENTUK), n => { bentuk = n; segar(); }, 'Asli'), ...(bening ? [] : [el('label', { class: 'cek' }, cek, 'Hapus latar (paling rapi kalau latarnya polos)'), baris])], tombol, () => kotakIsi(jadi) ? jadi : 'Gambarnya habis terhapus. Turunkan kekuatannya.');
  }

  function coret() {
    const c = kanvas(), x = c.getContext('2d', { willReadFrequently: true }); c.className = 'papanGambar'; c.setAttribute('aria-label', 'Papan gambar'); x.lineCap = x.lineJoin = 'round';
    let warna = '#e02a4c', tebal = 18, hapusan = false, jejak = null; const lama = [];
    const titik = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * S, (e.clientY - r.top) / r.height * S]; };
    c.addEventListener('pointerdown', e => { if (jejak) return; e.preventDefault(); c.setPointerCapture(e.pointerId); lama.push(x.getImageData(0, 0, S, S)); if (lama.length > 15) lama.shift(); jejak = { id: e.pointerId, p: titik(e) }; garis(jejak.p); });
    const garis = p => { x.globalCompositeOperation = hapusan ? 'destination-out' : 'source-over'; x.strokeStyle = warna; x.lineWidth = hapusan ? tebal * 2 : tebal; x.beginPath(); x.moveTo(...jejak.p); const m = [(jejak.p[0] + p[0]) / 2, (jejak.p[1] + p[1]) / 2]; x.quadraticCurveTo(...m, p[0] + .01, p[1]); x.stroke(); jejak.p = p; };
    c.addEventListener('pointermove', e => { if (!jejak || jejak.id !== e.pointerId) return; (e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e]).forEach(v => garis(titik(v))); });
    const lepas = e => { if (jejak && jejak.id === e.pointerId) jejak = null; }; c.addEventListener('pointerup', lepas); c.addEventListener('pointercancel', lepas);
    const w = el('div', { class: 'warna' }), nyala = b => [...w.children].forEach(q => q.setAttribute('aria-pressed', String(q === b)));
    ['#e02a4c', '#ff8a2b', '#ffd24a', '#35a46a', '#1f8fe0', '#7b4bd1', '#ff8fc0', '#ffffff', '#2b2028'].forEach((k, i) => w.append(el('button', { style: 'background:' + k, 'aria-label': 'Warna ' + k, 'aria-pressed': String(!i), onclick: e => { warna = k; hapusan = false; penghapus.setAttribute('aria-pressed', 'false'); nyala(e.currentTarget); } })));
    const penghapus = el('button', { 'aria-pressed': 'false', onclick: () => { hapusan = !hapusan; penghapus.setAttribute('aria-pressed', String(hapusan)); } }, 'Penghapus');
    return jendela('Gambar stiker sendiri', [c, w, el('label', { class: 'geser' }, 'Tebal', el('input', { type: 'range', min: 5, max: 60, value: tebal, oninput: e => { tebal = +e.target.value; } })),
      el('div', { class: 'pil' }, penghapus, el('button', { onclick: () => { const g = lama.pop(); if (g) x.putImageData(g, 0, 0); } }, 'Urungkan'), el('button', { onclick: () => { lama.push(x.getImageData(0, 0, S, S)); x.clearRect(0, 0, S, S); } }, 'Bersihkan'))], 'Jadikan stiker', () => kotakIsi(c) ? c : 'Papannya masih kosong. Coret sesuatu dulu.');
  }

  function tulisan() {
    const c = kanvas(720, 480), x = c.getContext('2d'); c.className = 'papanGambar lebar'; let gaya = 'Balon', warna = '#ffd24a';
    const isi = el('input', { type: 'text', maxlength: 24, value: 'Bestie!', enterkeyhint: 'done', oninput: () => segar() }), G = '#2b2028';
    function segar() {
      const t = isi.value.trim(); x.clearRect(0, 0, 720, 480); if (!t) return; let z = 130; const ukur = () => { x.font = `${z}px "Bagel Fat One", sans-serif`; return x.measureText(t).width; };
      while (ukur() > (gaya === 'Ledakan' ? 400 : 540) && z > 24) z -= 4; const w = Math.max(ukur(), 90), a = 360, b = 220; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.lineWidth = 12; x.strokeStyle = G; x.fillStyle = warna;
      const jalur = f => { x.beginPath(); f(); x.closePath(); x.fill(); x.stroke(); };
      if (gaya === 'Balon') jalur(() => { const l = w / 2 + 52, h = z * .62 + 38, r = Math.min(70, h); x.moveTo(a - l + r, b - h); x.arcTo(a + l, b - h, a + l, b + h, r); x.arcTo(a + l, b + h, a - l, b + h, r); x.lineTo(a - 10, b + h); x.lineTo(a - 66, b + h + 70); x.lineTo(a - 72, b + h); x.arcTo(a - l, b + h, a - l, b - h, r); x.arcTo(a - l, b - h, a + l, b - h, r); });
      if (gaya === 'Pita') { const l = w / 2 + 34, h = z * .55 + 24; [-1, 1].forEach(s => jalur(() => { x.moveTo(a + s * (l - 24), b - h + 34); x.lineTo(a + s * (l + 84), b - h + 34); x.lineTo(a + s * (l + 48), b + 34); x.lineTo(a + s * (l + 84), b + h + 34); x.lineTo(a + s * (l - 24), b + h + 34); })); jalur(() => x.rect(a - l, b - h, l * 2, h * 2)); }
      if (gaya === 'Ledakan') jalur(() => { const l = w / 2 + 70, h = z * .7 + 64; for (let i = 0; i < 28; i++) { const q = i * Math.PI / 14, r = i % 2 ? .8 : 1.12 + (i % 4 ? .06 : 0); x.lineTo(a + Math.cos(q) * l * r, b + Math.sin(q) * h * r); } });
      if (gaya === 'Polos') { x.lineWidth = z * .26; x.strokeText(t, a, b); x.fillText(t, a, b); } else { x.fillStyle = G; x.fillText(t, a, b + z * .03); }
    }
    const w = el('div', { class: 'warna' }); ['#ffd24a', '#ff8fc0', '#8fd3f0', '#a9e0a0', '#c9b2f5', '#ff8a6b', '#ffffff'].forEach((k, i) => w.append(el('button', { style: 'background:' + k, 'aria-label': 'Warna ' + k, 'aria-pressed': String(!i), onclick: e => { warna = k; [...w.children].forEach(q => q.setAttribute('aria-pressed', String(q === e.currentTarget))); segar(); } })));
    segar(); return jendela('Stiker tulisan', [c, el('label', { class: 'isian' }, 'Tulisan atau emoji', isi), pilihan(['Balon', 'Pita', 'Ledakan', 'Polos'], n => { gaya = n; segar(); }, 'Balon'), w], 'Jadikan stiker', () => isi.value.trim() ? c : 'Tulis sesuatu dulu.');
  }

  JP.stikerku = { muat, hapus, dariGambar, coret, tulisan, daftar: () => daftar };
})();

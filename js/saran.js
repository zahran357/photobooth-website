// KRITIK DAN SARAN. Isi formnya dikirim lewat Web3Forms ke email pemilik website. Foto tidak pernah ikut dikirim.
// Kunci formnya ada di js/config.js. Kalau kuncinya kosong, semua tombol saran disembunyikan.
(function () {
  const el = (tag, a = {}, ...isi) => { const e = document.createElement(tag); for (const k in a) k.startsWith('on') ? e.addEventListener(k.slice(2), a[k]) : e.setAttribute(k, a[k]); e.append(...isi); return e; };
  const NILAI = [['Kecewa', '#ff8f7a', 'M31 70q19-20 38 0'], ['Kurang', '#ffb866', 'M33 67q17-10 34 0'], ['Lumayan', '#ffe066', 'M33 64h34'], ['Suka', '#c8ff3d', 'M31 60q19 18 38 0'], ['Suka banget', '#7be0ff', 'M29 56h42q-3 26-21 26T29 56z']];
  const TOPIK = ['Template', 'Kamera', 'Edit dan hias', 'Tampilan', 'Ide fitur', 'Ada yang error'];
  const muka = n => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 100 100'); s.setAttribute('aria-hidden', 'true'); s.innerHTML = `<circle cx="50" cy="50" r="43" fill="${NILAI[n][1]}"/><path d="M36 38v7M64 38v7"/><path d="${NILAI[n][2]}" fill="${n === 4 ? '#ff5fae' : 'none'}"/>`; return s; };
  // Baris lima muka untuk memberi nilai
  const barisNilai = (pilih, awal = -1) => { const g = el('div', { class: 'nilai', role: 'group', 'aria-label': 'Nilai untuk Jepretin' }); NILAI.forEach(([nama], n) => g.append(el('button', { type: 'button', 'aria-label': nama, title: nama, 'aria-pressed': String(n === awal), onclick: () => { [...g.children].forEach((b, i) => b.setAttribute('aria-pressed', String(i === n))); pilih(n); } }, muka(n)))); return g; };
  const perangkat = () => { const u = navigator.userAgent, hp = /iPhone|iPad/.test(u) ? 'iPhone atau iPad' : /Android/.test(u) ? 'HP Android' : 'Laptop atau komputer', b = (u.match(/Instagram|TikTok|SamsungBrowser|Edg|OPR|Firefox|CriOS|Chrome|Safari/) || ['Browser lain'])[0]; return `${hp}, ${{ Edg: 'Edge', OPR: 'Opera', CriOS: 'Chrome' }[b] || b}, layar ${innerWidth} x ${innerHeight}`; };

  let draf = { nilai: -1, topik: [], pesan: '', nama: '' }, terakhir = 0;
  JP.saran = {
    aktif: () => !!JP.config.kunciSaran,
    barisNilai,
    // nilai: muka yang sudah dipilih di luar form, konteks: keterangan tambahan seperti nama template
    buka(nilai = -1, konteks = '') {
      if (document.querySelector('dialog[open]')) return; if (nilai >= 0) draf.nilai = nilai;
      const kabar = el('p', { class: 'kabar', role: 'status' }), pesan = el('textarea', { rows: 4, maxlength: 1000, id: 'isiSaran', placeholder: 'Contoh: tambahin template ulang tahun dong!', oninput: e => { draf.pesan = e.target.value; kabar.textContent = ''; } });
      const nama = el('input', { type: 'text', maxlength: 60, id: 'namaSaran', autocomplete: 'off', placeholder: 'Boleh dikosongkan', oninput: e => { draf.nama = e.target.value; } }), jebakan = el('input', { type: 'checkbox', name: 'botcheck', tabindex: -1, 'aria-hidden': 'true', hidden: '' });
      pesan.value = draf.pesan; nama.value = draf.nama;
      const topik = el('div', { class: 'pil', role: 'group', 'aria-label': 'Tentang apa' }, ...TOPIK.map(t => el('button', { type: 'button', 'aria-pressed': String(draf.topik.includes(t)), onclick: e => { const ada = draf.topik.includes(t); draf.topik = ada ? draf.topik.filter(x => x !== t) : [...draf.topik, t]; e.currentTarget.setAttribute('aria-pressed', String(!ada)); } }, t)));
      const kirim = el('button', { type: 'submit', class: 'utama' }, 'Kirim'), form = el('form', { novalidate: '' },
        barisNilai(n => { draf.nilai = n; kabar.textContent = ''; }, draf.nilai), topik,
        el('label', { for: 'isiSaran' }, 'Kritik atau saranmu'), pesan, el('label', { for: 'namaSaran' }, 'Nama atau Instagram'), nama, jebakan, kabar,
        el('p', { class: 'ket' }, 'Yang terkirim hanya isian ini, nama template, dan jenis perangkatmu. Fotomu tidak ikut.'),
        el('div', { class: 'aksi' }, el('button', { type: 'button', class: 'halus', onclick: () => d.close() }, 'Nanti aja'), kirim));
      const d = el('dialog', { class: 'bikin saran', 'aria-label': 'Kritik dan saran' }, el('h3', {}, 'Kritik dan saran'), form);
      form.addEventListener('submit', async e => {
        e.preventDefault(); if (kirim.disabled) return;
        const isi = draf.pesan.trim(); if (!isi && draf.nilai < 0) { kabar.textContent = 'Pilih satu muka atau tulis saranmu dulu, ya.'; return pesan.focus(); }
        if (Date.now() - terakhir < 20000) { kabar.textContent = 'Baru saja terkirim. Tunggu sebentar sebelum mengirim lagi.'; return; }
        kirim.disabled = true; kirim.textContent = 'Mengirim...'; kabar.textContent = '';
        const nilaiTeks = draf.nilai < 0 ? 'Tidak diisi' : `${draf.nilai + 1} dari 5 (${NILAI[draf.nilai][0]})`, batal = new AbortController(), jam = setTimeout(() => batal.abort(), 20000);
        try {
          const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', signal: batal.signal, headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({
            access_key: JP.config.kunciSaran, subject: `Saran ${JP.config.nama}: ${isi ? isi.replace(/\s+/g, ' ').slice(0, 60) : nilaiTeks}`, from_name: JP.config.nama, botcheck: jebakan.checked,
            Nilai: nilaiTeks, Topik: draf.topik.join(', ') || 'Tidak dipilih', Saran: isi || 'Tidak diisi', Nama: draf.nama.trim() || 'Anonim', Template: konteks || 'Dari halaman depan', Perangkat: perangkat(),
          }) }), j = await r.json().catch(() => ({}));
          if (!r.ok || j.success === false) throw new Error('gagal');
          terakhir = Date.now(); draf = { nilai: -1, topik: [], pesan: '', nama: draf.nama };
          d.replaceChildren(el('h3', {}, 'Makasih banyak!'), el('p', { role: 'status', tabindex: -1 }, 'Saranmu sudah terkirim. Kamu baru saja bantu Jepretin makin seru.'), el('div', { class: 'aksi' }, el('button', { class: 'utama', onclick: () => d.close() }, 'Oke')));
          d.querySelector('button').focus(); JP.hidup.suara.jepret(); JP.hidup.hambur(['krom', 'gummy', 'bungasenyum'], innerWidth / 2, innerHeight * .4);
        } catch (_) { kabar.textContent = 'Belum terkirim. Cek internetmu, lalu coba lagi. Tulisanmu masih aman di sini.'; kirim.disabled = false; kirim.textContent = 'Kirim lagi'; }
        clearTimeout(jam);
      });
      const pergi = () => d.close(); addEventListener('popstate', pergi); d.addEventListener('close', () => { removeEventListener('popstate', pergi); d.remove(); });
      document.body.append(d); d.showModal();
    },
  };
})();

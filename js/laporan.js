// HALAMAN LAPORAN (laporan.html). Membaca angka dari GoatCounter lalu menampilkannya dalam bahasa sederhana.
(function () {
  const $ = id => document.getElementById(id), { LAMA, LANGKAH, KUNCI } = JP.statistik;
  const el = (tag, a = {}, ...isi) => { const e = document.createElement(tag); for (const k in a) k.startsWith('on') ? e.addEventListener(k.slice(2), a[k]) : e.setAttribute(k, a[k]); e.append(...isi); return e; };
  const MASA = [['week', '7 hari'], ['month', '30 hari'], ['', 'Semua']], angka = n => n.toLocaleString('id-ID'), EFEK = Object.entries(JP.efek.DAFTAR);
  let masa = '', giliran = 0;

  const ambil = async nama => {
    const r = await fetch(`https://${JP.config.kodeStatistik}.goatcounter.com/counter/${nama}.json${masa ? '?start=' + masa : ''}`);
    if (r.status === 404) return 0; if (!r.ok) throw new Error(r.status);
    return +String((await r.json()).count).replace(/\D/g, '') || 0;
  };
  // Beberapa permintaan sekaligus, supaya cepat tetapi tidak membanjiri servernya
  async function ambilSemua(nama) {
    const hasil = {}, sisa = [...nama]; hasil[sisa[0]] = await ambil(sisa.shift());
    await Promise.all(Array.from({ length: 5 }, async () => { while (sisa.length) { const n = sisa.shift(); hasil[n] = await ambil(n); } }));
    return hasil;
  }
  const baris = (nama, nilai, maks, teks) => el('li', { title: `${nama}: ${teks}` }, el('span', { class: 'nama' }, nama), el('span', { class: 'nilai' }, teks), el('span', { class: 'rel', 'aria-hidden': 'true' }, el('i', { style: `width:${maks ? nilai / maks * 100 : 0}%` })));

  async function muat() {
    const no = ++giliran; $('masa').replaceChildren(...MASA.map(([m, nama]) => el('button', { 'aria-pressed': String(m === masa), onclick: () => { masa = m; muat(); } }, nama)));
    if (!JP.statistik.aktif()) { $('kabar').textContent = 'Statistiknya belum dinyalakan.'; return; }
    $('kabar').textContent = 'Sebentar, angkanya sedang diambil.'; $('isi').classList.add('muat');
    let d; try { d = await ambilSemua(['jepretin', ...Object.keys(LANGKAH).map(k => 'langkah-' + k), ...LAMA.map(([s]) => 'lama-' + s), ...JP.templates.flatMap(t => ['jadi-' + t.id, 'buka-' + t.id]), ...EFEK.map(([id]) => 'efek-' + id)]); }
    catch (_) { if (no !== giliran) return; $('isi').hidden = true; $('kabar').textContent = 'Angkanya belum bisa diambil. Matikan pemblokir iklan untuk halaman ini. Kalau masih gagal, pastikan pilihan "Allow adding visitor counts on your website" sudah dicentang di pengaturan GoatCounter.'; return; }
    if (no !== giliran) return; $('isi').classList.remove('muat'); $('kabar').textContent = '';

    // Kunjungan paling sedikit sebanyak langkah terbesarnya, kalau ada kiriman yang tidak sampai
    const total = Math.max(d.jepretin, d['langkah-coba'], d['lama-10']), persen = n => total ? Math.round(n / total * 100) + '%' : '0%';
    if (!total) { $('isi').hidden = true; $('kabar').textContent = 'Belum ada kunjungan yang tercatat di rentang ini. Angka baru bisa muncul beberapa jam setelah ada yang berkunjung.'; return; }
    $('isi').hidden = false;
    $('angka').replaceChildren(...[['Pengunjung', total, ''], ['Mencoba template', d['langkah-coba'], persen(d['langkah-coba']) + ' dari pengunjung'], ['Fotonya sampai jadi', d['langkah-hasil'], persen(d['langkah-hasil']) + ' dari pengunjung'], ['Download atau bagikan', d['langkah-simpan'], persen(d['langkah-simpan']) + ' dari pengunjung']]
      .map(([nama, n, k]) => el('div', {}, el('span', {}, nama), el('b', {}, angka(n)), el('small', {}, k))));

    const urut = JP.templates.map(t => ({ nama: t.nama, jadi: d['jadi-' + t.id], buka: d['buka-' + t.id] })).sort((a, b) => b.jadi - a.jadi || b.buka - a.buka), maks = urut[0].jadi;
    $('template').replaceChildren(...urut.map(t => baris(t.nama, t.jadi, maks, `${angka(t.jadi)} jadi, ${angka(t.buka)} dibuka`)));
    const b = $('semua'), atur = buka => { b.setAttribute('aria-expanded', String(buka)); b.textContent = buka ? 'Tampilkan 10 teratas saja' : `Tampilkan semua ${urut.length} template`; [...$('template').children].forEach((e, i) => { e.hidden = !buka && i > 9; }); };
    b.onclick = () => atur(b.getAttribute('aria-expanded') !== 'true'); atur(false);

    const efek = EFEK.map(([id, e]) => [e.nama, d['efek-' + id]]).filter(e => e[1]).sort((a, b) => b[1] - a[1]); $('efekKosong').hidden = !!efek.length;
    $('efek').replaceChildren(...efek.map(([nama, n]) => baris(nama, n, efek[0][1], angka(n) + ' orang')));

    // Yang tercatat adalah "minimal sekian lama", jadi tiap kelompok adalah selisih dengan batas berikutnya
    const minimal = [total, ...LAMA.map(([s]) => d['lama-' + s])]; for (let i = minimal.length - 2; i > 0; i--) minimal[i] = Math.max(minimal[i], minimal[i + 1]);
    const kelompok = minimal.map((n, i) => [i === 0 ? 'Kurang dari ' + LAMA[0][1] : i === LAMA.length ? 'Lebih dari ' + LAMA[i - 1][1] : `${LAMA[i - 1][1]} sampai ${LAMA[i][1]}`, Math.max(0, n - (minimal[i + 1] || 0))]), kMaks = Math.max(...kelompok.map(k => k[1]));
    $('lama').replaceChildren(...kelompok.map(([nama, n]) => baris(nama, n, kMaks, `${angka(n)} orang, ${persen(n)}`)));
    const tengah = LAMA.filter((_, i) => minimal[i + 1] >= total / 2).pop();
    $('betah').textContent = tengah ? `Setidaknya separuh pengunjung betah ${tengah[1]} atau lebih.` : `Lebih dari separuh pengunjung pergi sebelum ${LAMA[0][1]}.`;
    $('langkah').replaceChildren(...[['Membuka website', total], ...Object.entries(LANGKAH).map(([k, nama]) => [nama, d['langkah-' + k]])].map(([nama, n]) => baris(nama, n, total, `${angka(n)} orang, ${persen(n)}`)));
  }
  const c = $('abaikan').firstElementChild; try { c.checked = localStorage.getItem(KUNCI) === '1'; } catch (_) {}
  c.addEventListener('change', () => { try { c.checked ? localStorage.setItem(KUNCI, '1') : localStorage.removeItem(KUNCI); } catch (_) {} });
  muat();
})();

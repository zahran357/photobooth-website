// STATISTIK PENGUNJUNG. Menghitung kunjungan, lama di website, dan template yang dipakai lewat GoatCounter.
// Tanpa cookie, tanpa nama, dan foto tidak pernah ikut dikirim. Kodenya ada di js/config.js, kosongkan untuk mematikan.
// Hasilnya dibaca di laporan.html. Pengunjung yang sama dihitung sekali untuk tiap nama dalam 8 jam.
(function () {
  const kode = JP.config.kodeStatistik, KUNCI = 'jepretin-tanpa-hitung';
  const baca = (gudang, k) => { try { return window[gudang].getItem(k); } catch (_) { return null; } };
  const tulis = (gudang, k, v) => { try { window[gudang].setItem(k, v); } catch (_) {} };
  const nyala = () => !!kode && !navigator.webdriver && !/^(localhost|127\.|192\.168\.|10\.|$)/.test(location.hostname) && baca('localStorage', KUNCI) !== '1';

  // GoatCounter menerima paling banyak 4 kiriman per detik, jadi kirimannya diantre
  const antre = [], sudah = new Set(); let jam = 0;
  const kirim = p => { try { const u = `https://${kode}.goatcounter.com/count?${new URLSearchParams({ ...p, s: screen.width, rnd: Math.random().toString(36).slice(2, 8) })}`; if (!navigator.sendBeacon || !navigator.sendBeacon(u)) new Image().src = u; } catch (_) {} };
  const jalan = () => { if (!antre.length) { jam = 0; return; } kirim(antre.shift()); jam = setTimeout(jalan, 350); };
  const masuk = p => { if (!nyala() || sudah.has(p.p)) return; sudah.add(p.p); antre.push(p); if (!jam) jalan(); };
  addEventListener('pagehide', () => { while (antre.length) kirim(antre.shift()); });

  const LAMA = [[10, '10 detik'], [30, '30 detik'], [60, '1 menit'], [180, '3 menit'], [300, '5 menit'], [600, '10 menit']];
  const LANGKAH = { coba: 'Memilih template', foto: 'Foto lengkap', hasil: 'Sampai hasil', simpan: 'Download atau bagikan' };
  JP.statistik = {
    aktif: () => !!kode, LAMA, LANGKAH, KUNCI,
    langkah: id => masuk({ p: 'langkah-' + id, t: 'Langkah: ' + LANGKAH[id], e: 'true' }),
    // jenis: 'buka' saat template dipilih, 'jadi' saat fotonya sampai layar hasil
    template: (jenis, t) => { const a = t.asal || t; masuk({ p: `${jenis}-${a.id}`, t: `Template ${jenis === 'jadi' ? 'dipakai sampai jadi' : 'dibuka'}: ${a.nama}`, e: 'true' }); },
    efek: id => masuk({ p: 'efek-' + id, t: 'Efek dipakai: ' + JP.efek.DAFTAR[id].nama, e: 'true' }),
    mulai() {
      if (!nyala()) return; masuk({ p: '/jepretin', t: 'Kunjungan ' + JP.config.nama, r: document.referrer });
      // Hanya waktu saat halamannya terlihat yang dihitung
      let detik = +baca('sessionStorage', 'jepretin-detik') || 0;
      const n = setInterval(() => {
        if (document.visibilityState !== 'visible') return; detik++; tulis('sessionStorage', 'jepretin-detik', detik);
        LAMA.forEach(([d, nama]) => { if (detik >= d) masuk({ p: 'lama-' + d, t: 'Di website minimal ' + nama, e: 'true' }); });
        if (detik >= LAMA[LAMA.length - 1][0]) clearInterval(n);
      }, 1000);
    },
  };
})();

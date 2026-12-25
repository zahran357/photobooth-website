// JUMLAH FOTO BEBAS. JP.varian(template, n) membuat susunan baru untuk n foto (1 sampai 6)
// tanpa mengubah template aslinya. Strip memanjang atau memendek, ukuran lain membagi area fotonya.
(function () {
  JP.JUMLAH = [1, 2, 3, 4, 5, 6];
  const simpan = new Map(), tebalTepi = t => Math.max(0, ...(t.tepi || []).map(k => k[1]));
  // Membagi kotak [x, y, w, h] menjadi beberapa baris, isi baris misalnya [1, 2, 2]
  const bagi = ([x, y, w, h], baris, gx, gy) => { const t = (h - gy * (baris.length - 1)) / baris.length; return baris.flatMap((n, j) => { const l = (w - gx * (n - 1)) / n; return Array.from({ length: n }, (_, i) => [x + i * (l + gx), y + j * (t + gy), l, t].map(Math.round)); }); };
  const rata = (n, r) => Array.from({ length: r }, (_, i) => Math.floor(n / r) + (i >= r - n % r ? 1 : 0));
  // Memilih jumlah baris yang membuat bentuk fotonya paling mendekati persegi
  function terbaik(area, n, gx, gy) {
    let hasil = null, nilai = 1e9;
    for (let r = 1; r <= n; r++) { const s = bagi(area, rata(n, r), gx, gy), v = s.reduce((a, q) => a + (q[2] < 90 || q[3] < 90 ? 9 : Math.abs(Math.log(q[2] / q[3] / .95))), 0) / n; if (v < nilai) { nilai = v; hasil = s; } }
    return hasil;
  }
  // Hewan yang mengintip selalu menempel di tepi atas fotonya
  const intip = (hiasan, lama, baru) => {
    const nempel = [], lain = [];
    hiasan.forEach(h => { const i = h[0].startsWith('intip-') ? lama.findIndex(s => Math.abs(h[2] - s[1]) < 60 && h[1] > s[0] && h[1] < s[0] + s[2]) : -1; i < 0 ? lain.push(h) : nempel.push([i, h]); });
    const jadi = baru.flatMap((q, i) => nempel.filter(([j]) => j === (i < lama.length ? i : i % lama.length)).map(([j, h]) => { const s = lama[j]; return [h[0], Math.round(q[0] + (h[1] - s[0]) / s[2] * q[2]), q[1] + h[2] - s[1], Math.round(h[3] * Math.min(1, q[2] / s[2] * 1.15)), ...h.slice(4)]; }));
    return [lain, jadi];
  };

  function strip(t, L, n) {
    const s = L.slots, a = s[0], n0 = s.length, langkah = s[1][1] - a[1], sela = langkah - a[3], r = n > 4 ? 3 : n, dH = (r - n0) * langkah, bawah = s[n0 - 1][1] + a[3], turun = y => y > bawah - a[3] * .4 ? y + dH : y;
    const slots = bagi([a[0], a[1], a[2], r * langkah - sela], n > 4 ? rata(n, 3) : Array(n).fill(1), Math.max(sela, tebalTepi(t) + 12), sela), [lain, jadi] = intip(t.hiasan, s, slots);
    const hiasan = [...jadi], tengah = {};
    lain.forEach(h => {
      if (h[2] < a[1] + a[3] * .5) return hiasan.push(h);
      if (h[2] > bawah - a[3] * .4) return hiasan.push([h[0], h[1], h[2] + dH, ...h.slice(3)]);
      const g = Math.min(n0 - 1, Math.max(1, Math.round((h[2] + sela / 2 - a[1]) / langkah))); (tengah[g] = tengah[g] || []).push([h, h[2] - g * langkah]);
    });
    // Sela baru memakai hiasan dari sela lama, dibalik kiri dan kanan
    for (let g = 1; g < r; g++) (tengah[g < n0 ? g : (g - 1) % (n0 - 1) + 1] || []).forEach(([h, y]) => hiasan.push([h[0], g < n0 ? h[1] : L.w - h[1], y + g * langkah, ...h.slice(3)]));
    // Lambang kampus tetap ikut walau fotonya cuma satu dan tidak punya sela
    const lambang = lain.find(h => h[0].startsWith('lambang-')); if (r === 1 && lambang) hiasan.push([lambang[0], a[0] + a[2] + 10, Math.round(a[1] + a[3] * .3), lambang[3], lambang[4]]);
    return { h: L.h + dH, slots, hiasan, teksY: turun(t.teksY || L.teksY), tanggalY: t.tanggalY && turun(t.tanggalY) };
  }

  function area(t, L, n) {
    const s = L.slots, x = Math.min(...s.map(q => q[0])), y = Math.min(...s.map(q => q[1])), kotak = [x, y, Math.max(...s.map(q => q[0] + q[2])) - x, Math.max(...s.map(q => q[1] + q[3])) - y];
    const satu = s.length === 1, tepi = tebalTepi(t), beda = i => { const b = s.map(q => q[i]).filter(v => v > s[0][i] + 5), min = Math.min(...b); return b.length ? min - Math.min(...s.map(q => q[i] + q[i + 2]).filter(v => v <= min).sort((p, q) => q - p).slice(0, 1)) : 0; };
    const gx = satu ? t.sela || (tepi ? tepi + 24 : 20) : beda(0) || 60, gy = satu ? gx : Math.min(130, beda(1) || gx), slots = terbaik(kotak, n, gx, gy), [lain, jadi] = intip(t.hiasan, s, slots);
    // Hiasan di pertemuan foto ikut pindah ke pertemuan yang baru
    const tegak = slots.filter(q => q[0] > x + 5).map(q => [q[0] - gx / 2, q[1] - gy / 2, q[1]]), dekat = (l, a, b) => l.sort((p, q) => Math.hypot(p[0] - a, p[1] - b) - Math.hypot(q[0] - a, q[1] - b))[0];
    const pindah = h => {
      const [, a, b] = h; if (satu || a < x + 60 || a > x + kotak[2] - 60 || b < y - 20 || b > y + kotak[3] - 60) return h;
      const atas = b < y + 60, titik = dekat(tegak.filter(q => (q[2] < y + 5) === atas), a, b); return titik ? [h[0], Math.round(titik[0]), atas ? b : Math.round(titik[1]), ...h.slice(3)] : h;
    };
    const dalam = (a, b, q) => Math.min(a - q[0], q[0] + q[2] - a, b - q[1], q[1] + q[3] - b);
    // Hiasan yang jadi menutupi tengah foto digeser ke tepi terdekat, atau dilepas kalau terlalu jauh
    const geser = lain.map(pindah).flatMap(h => {
      const [, a, b] = h, q = slots.find(v => dalam(a, b, v) > Math.min(v[2], v[3]) * .16); if (!q || s.some(v => dalam(a, b, v) > 20)) return [h];
      const pilihan = [[q[0], b], [q[0] + q[2], b], [a, q[1]], [a, q[1] + q[3]]].sort((p, r) => Math.hypot(p[0] - a, p[1] - b) - Math.hypot(r[0] - a, r[1] - b))[0];
      return Math.hypot(pilihan[0] - a, pilihan[1] - b) > 330 ? [] : [[h[0], ...pilihan.map(Math.round), ...h.slice(3)]];
    });
    // Karakter mengecil ke arah luar kalau fotonya jadi kecil, supaya wajah tidak tertutup
    const kecil = geser.map(h => {
      if (n <= s.length || /^(kepala|tangan|kaki)-/.test(h[0])) return h; const [id, a, b, u] = h, q = slots.find(v => dalam(a, b, v) > -u * .3); if (!q) return h;
      const v = Math.round(Math.max(u * .58, Math.min(u, Math.min(q[2], q[3]) * .75))), d = (u - v) / 2, arah = (p, c, l) => Math.abs(p - c) < l * .1 ? 0 : Math.sign(p - c) * d; return [id, Math.round(a + arah(a, x + kotak[2] / 2, kotak[2])), Math.round(b + arah(b, y + kotak[3] / 2, kotak[3])), v, ...h.slice(4)];
    });
    return { slots, area: kotak, alas: satu && !tepi && '#fff8ea', hiasan: [...jadi, ...kecil] };
  }

  // Jakarta: layar raksasa di atas dan jendela bus di bawah
  function bus(t, L, n) {
    const atas = n > 4 ? 2 : 1, sisa = n - atas, [a, b, d] = L.slots;
    return { slots: [...bagi(a, [atas], 20, 0), ...(sisa ? bagi([b[0], b[1], d[0] + d[2] - b[0], b[3]], [sisa], 48 - sisa * 5, 0) : [])], layar: atas };
  }

  JP.varian = (t, n) => {
    const asal = t.asal || t, L = JP.tata(asal); if (!n || n === L.slots.length) return asal;
    const kunci = asal.id + n; if (!simpan.has(kunci)) simpan.set(kunci, { ...asal, asal, ...(asal.kota === 'jakarta' ? bus : asal.layout.startsWith('strip') ? strip : area)(asal, L, n) });
    return simpan.get(kunci);
  };
})();

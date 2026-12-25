// DATA TEMPLATE. Untuk menambah template, salin satu baris di JP.templates lalu ubah isinya.
//
// layout : strip3, strip4, grid, polaroid, story1, story3 (ukurannya di JP.layouts)
// warna  : pilihan warna bingkai, isinya [latar, tulisan, aksen]
// pola   : gambar latar, daftarnya ada di js/render.js bagian "patterns"
// bingkai: gaya tepi foto: '' | 'garis' | 'putih' | 'jendela'
// hiasan : [nama stiker, x, y, ukuran, putaran, 'bawah' jika di belakang foto]
// teks   : tulisan bawaan, bisa diganti pengguna. font lihat JP.fonts
// lebar  : (boleh kosong) lebar maksimal tulisan, 0.5 berarti setengah bingkai
JP.layouts = {
  strip3: { w: 900, h: 2420, skala: 1.5, teksY: 2210, slots: [[70, 70, 760, 640], [70, 750, 760, 640], [70, 1430, 760, 640]] },
  strip4: { w: 900, h: 2760, skala: 1.5, teksY: 2560, slots: [[70, 70, 760, 560], [70, 665, 760, 560], [70, 1260, 760, 560], [70, 1855, 760, 560]] },
  grid: { w: 1600, h: 1940, skala: 1.35, teksY: 1745, slots: [[80, 80, 700, 760], [820, 80, 700, 760], [80, 880, 700, 760], [820, 880, 700, 760]] },
  polaroid: { w: 1400, h: 1700, skala: 1.5, teksY: 1490, slots: [[90, 90, 1220, 1220]] },
  story1: { w: 1080, h: 1920, skala: 2, teksY: 1650, slots: [[90, 250, 900, 1220]] },
  story3: { w: 1080, h: 1920, skala: 2, teksY: 1660, slots: [[90, 200, 900, 680], [90, 960, 430, 540], [560, 960, 430, 540]] },
};

JP.fonts = {
  gembul: { nama: 'Gembul', css: '"Bagel Fat One"' },
  bersih: { nama: 'Bersih', css: '700 "Plus Jakarta Sans"' },
  tangan: { nama: 'Tulis tangan', css: '700 "Caveat"' },
  anggun: { nama: 'Anggun', css: 'italic "DM Serif Display"' },
  piksel: { nama: 'Piksel', css: '"Pixelify Sans"' },
  mesin: { nama: 'Mesin tik', css: '700 "Courier Prime"' },
};

JP.templates = [
  // Natal
  { id: 'malam-salju', nama: 'Malam Salju', kategori: 'Natal', layout: 'strip3', pola: 'salju', radius: 18,
    warna: [['#14513c', '#fff8f5', '#f4b23e'], ['#9e1532', '#fff8f5', '#ffd9d6'], ['#1f3560', '#f1f7ff', '#8cc9e8'], ['#f9dcd8', '#8f0f28', '#ffffff']],
    hiasan: [['tree', 130, 2190, 250, -5], ['snowman', 775, 2200, 240, 5], ['santahat', 110, 80, 220, -24]], teks: 'Selamat Natal', font: 'tangan', ukuran: 100, lebar: .44 },
  { id: 'permen-tongkat', nama: 'Permen Tongkat', kategori: 'Natal', layout: 'strip4', pola: 'permen', radius: 34, bingkai: 'putih',
    warna: [['#fff8f5', '#b3173a', '#d42a4b'], ['#fff8f5', '#14513c', '#1f7a56'], ['#ffe9ef', '#b3173a', '#f58aa5']],
    hiasan: [['bow', 450, 60, 230, 0], ['cane', 120, 1850, 210, -14], ['gingerbread', 790, 1240, 210, 12]], teks: 'Ho ho ho!', font: 'gembul', ukuran: 92, lebar: .68 },
  { id: 'kado', nama: 'Kado', kategori: 'Natal', layout: 'grid', pola: 'pita', radius: 6,
    warna: [['#b3173a', '#fff8f5', '#f9d77e'], ['#14513c', '#fff8f5', '#f58aa5'], ['#e8d3b4', '#7a1024', '#d42a4b']],
    hiasan: [['bow', 800, 860, 400, 0], ['holly', 1500, 90, 210, 18]], teks: 'Untuk kamu, dari kita', font: 'tangan', ukuran: 120 },
  { id: 'kartu-natal', nama: 'Kartu Natal', kategori: 'Natal', layout: 'polaroid', pola: 'polos', radius: 4,
    warna: [['#fffaf4', '#14513c', '#d42a4b'], ['#14513c', '#fff8f5', '#f4b23e'], ['#f9c9c9', '#8f0f28', '#ffffff']],
    hiasan: [['holly', 130, 130, 320, -30], ['bauble', 1210, 1410, 270, 10], ['bell', 190, 1420, 260, -10]], teks: 'Natal bareng', font: 'anggun', ukuran: 130, lebar: .54 },
  { id: 'lampu-natal', nama: 'Lampu Natal', kategori: 'Natal', layout: 'story3', pola: 'lampu', radius: 22,
    warna: [['#14513c', '#fff8f5', '#f4b23e'], ['#5c0f22', '#ffe9ef', '#f58aa5'], ['#1f3560', '#f1f7ff', '#f9d77e']],
    hiasan: [['gift', 130, 1480, 210, -8], ['gingerbread', 955, 1480, 210, 10]], teks: 'Hangatnya Natal', font: 'gembul', ukuran: 104, teksY: 1680 },
  // Minimalis
  { id: 'polos', nama: 'Polos', kategori: 'Minimalis', layout: 'strip4', pola: 'polos', radius: 0,
    warna: [['#ffffff', '#1b1b1f', '#1b1b1f'], ['#17171a', '#ffffff', '#ffffff'], ['#dfe6da', '#2e3b2b', '#2e3b2b'], ['#d9e2ec', '#22313f', '#22313f']],
    hiasan: [], teks: 'hari ini', font: 'bersih', ukuran: 58 },
  { id: 'galeri', nama: 'Galeri', kategori: 'Minimalis', layout: 'grid', pola: 'polos', radius: 0, bingkai: 'garis',
    warna: [['#eceeee', '#26282b', '#26282b'], ['#2f3e46', '#f2f5f4', '#f2f5f4'], ['#f3d9d5', '#5a2a2a', '#5a2a2a']],
    hiasan: [], teks: 'Koleksi kita', font: 'anggun', ukuran: 116 },
  // Y2K
  { id: 'krom', nama: 'Krom', kategori: 'Y2K', layout: 'strip3', pola: 'gradasi', radius: 70, bingkai: 'garis',
    warna: [['#a9c8ff', '#3a2a8c', '#f5b8ff'], ['#ffb0dc', '#8a1364', '#c9d8ff'], ['#c4f2d4', '#115a4a', '#b8ccff']],
    hiasan: [['sparkle', 100, 740, 200, 0], ['sparkle', 800, 1410, 240, 12], ['butterfly', 770, 100, 230, 16], ['disc', 130, 2230, 210, -10], ['sparkle', 800, 2300, 130, 0]], teks: 'xoxo', font: 'piksel', ukuran: 130, lebar: .46 },
  { id: 'jendela', nama: 'Jendela', kategori: 'Y2K', layout: 'story3', pola: 'kotak', radius: 0, bingkai: 'jendela',
    warna: [['#ffd3ea', '#5a2a86', '#8f6bf0'], ['#c9e6ff', '#1c3c86', '#4a7cf0'], ['#e4ffc9', '#22573a', '#35a46a']],
    hiasan: [['heart', 960, 900, 170, 12], ['smiley', 120, 1530, 170, -10], ['bolt', 965, 1530, 160, 8]], teks: 'bestie.exe', font: 'piksel', ukuran: 120 },
  // Retro
  { id: 'rol-film', nama: 'Rol Film', kategori: 'Retro', layout: 'strip4', pola: 'film', radius: 10,
    warna: [['#1a1614', '#f4c46a', '#f7efe2'], ['#5b2a1c', '#ffe0ac', '#f7e6cc'], ['#20403f', '#f4d7a1', '#e9efe6']],
    hiasan: [], teks: 'ROL 01', font: 'mesin', ukuran: 92 },
  { id: 'senja-70', nama: "Senja '70", kategori: 'Retro', layout: 'grid', pola: 'pelangi', radius: 60,
    warna: [['#f3dcae', '#7a2f16', '#d9622b'], ['#2d4a4c', '#f7e2b5', '#e08a3c'], ['#f2c1a4', '#6d2440', '#b8405a']],
    hiasan: [['flower', 800, 860, 260, 0]], teks: 'Masa muda', font: 'gembul', ukuran: 124 },
  // Lucu
  { id: 'piknik', nama: 'Piknik', kategori: 'Lucu', layout: 'strip3', pola: 'taplak', radius: 44, bingkai: 'putih',
    warna: [['#ffffff', '#c22640', '#f58a9a'], ['#ffffff', '#2c6b46', '#8ccf9f'], ['#fffdf0', '#8a5a00', '#ffd766']],
    hiasan: [['strawberry', 120, 735, 220, -14], ['daisy', 795, 1410, 210, 8], ['cherry', 780, 100, 200, 10], ['daisy', 130, 2290, 170, 0], ['strawberry', 775, 2280, 180, 12]], teks: 'manis banget', font: 'gembul', ukuran: 84, lebar: .58 },
  { id: 'beruang', nama: 'Beruang', kategori: 'Lucu', layout: 'story1', pola: 'titik', radius: 200,
    warna: [['#ffe3c2', '#7a4a26', '#ffffff'], ['#ffd3dc', '#8a3350', '#ffffff'], ['#d3ecd8', '#34573f', '#ffffff']],
    hiasan: [['bearears', 540, 240, 760, 0, 'bawah'], ['heart', 930, 1440, 190, 14], ['bear', 150, 1450, 210, -10]], teks: 'geng gemas', font: 'gembul', ukuran: 116 },
  // Ulang tahun
  { id: 'tiup-lilin', nama: 'Tiup Lilin', kategori: 'Ulang tahun', layout: 'strip3', pola: 'konfeti', radius: 30,
    warna: [['#fff3d6', '#6a3bb0', '#ff7e6b'], ['#6a5be0', '#ffffff', '#ffd84d'], ['#c8eef2', '#b3275f', '#ff7e6b']],
    hiasan: [['partyhat', 120, 90, 220, -22], ['balloon', 800, 730, 250, 10], ['cake', 450, 2110, 230, 0]], teks: 'Hari jadiku!', font: 'gembul', ukuran: 92, teksY: 2290 },
  { id: 'pesta-balon', nama: 'Pesta Balon', kategori: 'Ulang tahun', layout: 'story1', pola: 'konfeti', radius: 40, bingkai: 'putih',
    warna: [['#ff9f8a', '#ffffff', '#ffd84d'], ['#8fd3f0', '#17406b', '#ff7e6b'], ['#f7b6d2', '#7a1b52', '#ffffff']],
    hiasan: [['balloon', 130, 260, 300, -12], ['balloon', 950, 210, 260, 10], ['cake', 890, 1450, 280, 6], ['gift', 170, 1460, 230, -8]], teks: 'Selamat ulang tahun', font: 'gembul', ukuran: 92 },
  // Wisuda
  { id: 'toga', nama: 'Toga', kategori: 'Wisuda', layout: 'polaroid', pola: 'garisemas', radius: 0,
    warna: [['#1c2747', '#fbf0d5', '#d9a93f'], ['#5e1224', '#fbf0d5', '#d9a93f'], ['#fbf6e8', '#1c2747', '#c99a35']],
    hiasan: [['gradcap', 1230, 130, 330, 16], ['diploma', 200, 1330, 270, 0]], teks: 'Akhirnya lulus', font: 'anggun', ukuran: 140 },
  { id: 'hari-wisuda', nama: 'Hari Wisuda', kategori: 'Wisuda', layout: 'strip4', pola: 'konfeti', radius: 8, bingkai: 'garis',
    warna: [['#f4ead0', '#1c2747', '#c99a35'], ['#1f4a3d', '#fbf0d5', '#d9a93f'], ['#dfe5f5', '#2b3a67', '#d9a93f']],
    hiasan: [['gradcap', 780, 70, 250, 14], ['laurel', 450, 2480, 170, 0], ['diploma', 130, 1850, 210, 0]], teks: 'Resmi sarjana', font: 'anggun', ukuran: 96, teksY: 2630 },
];

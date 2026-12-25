// DATA TEMPLATE. Untuk menambah template, salin satu baris di JP.templates lalu ubah isinya.
//
// layout : strip3, strip4, grid, polaroid, story1, story3 (ukurannya di JP.layouts)
// warna  : pilihan warna bingkai, isinya [latar, tulisan, aksen]
// pola   : gambar latar, daftarnya ada di js/render.js bagian "patterns"
// bingkai: gaya tepi foto: '' | 'garis' | 'putih' | 'jendela'
// hiasan : [nama stiker, x, y, ukuran, putaran, 'bawah' jika di belakang foto]
// teks   : tulisan bawaan, bisa diganti pengguna. font lihat JP.fonts
// slots  : (boleh kosong) posisi foto khusus, isinya [x, y, lebar, tinggi]
// tepi   : (boleh kosong) garis tepi foto, isinya [warna, tebal], digambar berurutan
// bentuk : (boleh kosong) 'roti' atau 'renda'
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
  poster: { nama: 'Poster', css: '"Anton"' },
  gembul: { nama: 'Gembul', css: '"Bagel Fat One"' },
  bersih: { nama: 'Bersih', css: '700 "Plus Jakarta Sans"' },
  tangan: { nama: 'Tulis tangan', css: '700 "Caveat"' },
  anggun: { nama: 'Anggun', css: 'italic "DM Serif Display"' },
  piksel: { nama: 'Piksel', css: '"Pixelify Sans"' },
  mesin: { nama: 'Mesin tik', css: '700 "Courier Prime"' },
};

// Garis tepi foto bergaya komik, dipakai template lucu
const TEPI = [['#4b332e', 44], ['#ffffff', 30]];

JP.templates = [
  // Natal, versi hewan lucu
  { id: 'geng-kutub', nama: 'Geng Kutub', kategori: 'Natal', layout: 'strip3', pola: 'salju', radius: 50, tepi: TEPI, lebar: .44,
    warna: [['#8ecbea', '#1f3f66', '#ffffff'], ['#d8475c', '#ffffff', '#ffffff'], ['#2f7d62', '#ffffff', '#ffffff'], ['#33456e', '#ffffff', '#ffffff']],
    hiasan: [['intip-kutub', 690, 750, 270, 0], ['intip-pinguin', 210, 1430, 260, 0], ['rusa', 135, 2215, 250, 0], ['kutub', 765, 2215, 250, 0]], teks: 'Geng Natal', font: 'gembul', ukuran: 84 },
  { id: 'peluk-rusa', nama: 'Peluk Rusa', kategori: 'Natal', layout: 'story1', pola: 'peluk', hewan: 'rusa', radius: 80, tepi: TEPI, slots: [[140, 520, 800, 960]],
    warna: [['#d8475c', '#ffffff', '#f08a94'], ['#2f7d62', '#ffffff', '#5da388'], ['#a9d8ee', '#1f3f66', '#ffffff']],
    hiasan: [['kepala-rusa', 540, 345, 610, 0], ['tangan-rusa', 120, 980, 210, 14], ['tangan-rusa', 960, 980, 210, 166], ['kaki-rusa', 230, 1530, 230, -10], ['kaki-rusa', 850, 1530, 230, 10], ['bow', 540, 1500, 230, 0]], teks: 'Peluk Natal', font: 'gembul', ukuran: 112, teksY: 1730 },
  // Lucu
  { id: 'kucing-kompak', nama: 'Kucing Kompak', kategori: 'Lucu', layout: 'grid', pola: 'tapak', radius: 70, tepi: TEPI, slots: [[90, 230, 680, 640], [830, 230, 680, 640], [90, 1030, 680, 640], [830, 1030, 680, 640]],
    warna: [['#8fc7ea', '#24405f', '#a9d6f2'], ['#ffd873', '#5a3d14', '#ffe59d'], ['#a8d8b0', '#24503a', '#c0e6c6'], ['#f9b8b0', '#6b2f33', '#fccdc6']],
    hiasan: [['intip-oren', 430, 225, 330, 0], ['intip-abu', 1170, 225, 330, 0], ['intip-hitam', 430, 1025, 330, 0], ['intip-belang', 1170, 1025, 330, 0]], teks: 'geng meong', font: 'gembul', ukuran: 110, teksY: 1775 },
  { id: 'kapibara-santai', nama: 'Kapibara Santai', kategori: 'Lucu', layout: 'strip4', pola: 'ombak', radius: 60, tepi: TEPI, lebar: .46,
    warna: [['#a5dccb', '#23504a', '#e6f8ef'], ['#ffd28a', '#69401a', '#fff0d0'], ['#9fcdf0', '#1f4468', '#e4f3ff']],
    hiasan: [['intip-kapibara', 220, 665, 270, 0], ['intip-kapibara', 680, 1260, 270, 0], ['intip-kapibara', 220, 1855, 270, 0], ['kapibara', 140, 2580, 250, 0], ['bebek', 775, 2590, 210, 0]], teks: 'santai dulu', font: 'gembul', ukuran: 90 },
  { id: 'kodok-hujan', nama: 'Kodok Hujan', kategori: 'Lucu', layout: 'strip3', pola: 'hujan', radius: 60, tepi: TEPI, lebar: .44,
    warna: [['#cfe9f5', '#2f5a34', '#a4d3ea'], ['#d5ecb8', '#2f5a34', '#b7dc92'], ['#ffe9a8', '#5a4a14', '#ffd968']],
    hiasan: [['intip-kodok', 225, 750, 270, 0], ['intip-kodok', 675, 1430, 270, 0], ['cloud', 760, 90, 250, 6], ['kodok', 140, 2230, 230, 0], ['daunhujan', 770, 2200, 230, 8]], teks: 'krok krok', font: 'gembul', ukuran: 88 },
  { id: 'peluk-shiba', nama: 'Peluk Shiba', kategori: 'Lucu', layout: 'story1', pola: 'peluk', hewan: 'shiba', radius: 80, tepi: TEPI, slots: [[140, 520, 800, 960]],
    warna: [['#8fc7ea', '#24405f', '#a9d6f2'], ['#a8d8b0', '#24503a', '#c0e6c6'], ['#ffdf8f', '#5a3d14', '#ffeab5']],
    hiasan: [['kepala-shiba', 540, 345, 610, 0], ['tangan-shiba', 120, 980, 210, 14], ['tangan-shiba', 960, 980, 210, 166], ['kaki-shiba', 230, 1530, 230, -10], ['kaki-shiba', 850, 1530, 230, 10], ['tulang', 540, 1520, 220, 0]], teks: 'anak baik', font: 'gembul', ukuran: 116, teksY: 1730 },
  { id: 'roti-sarapan', nama: 'Roti Sarapan', kategori: 'Lucu', layout: 'grid', pola: 'catur', radius: 0, bentuk: 'roti', tepi: [['#4b332e', 74], ['#c98545', 60], ['#ffedc9', 28]], slots: [[110, 110, 650, 700], [840, 110, 650, 700], [110, 910, 650, 700], [840, 910, 650, 700]],
    warna: [['#fff3d0', '#5a3420', '#ffd873'], ['#eaf5fc', '#24405f', '#a9d6f2'], ['#fdeeea', '#6b2f33', '#f9b8b0'], ['#eef7e6', '#24503a', '#b5dcae']],
    hiasan: [['telur', 800, 860, 300, -8], ['susu', 190, 1770, 260, -8], ['beruang', 1400, 1770, 270, 0]], teks: 'sarapan yuk', font: 'gembul', ukuran: 116, teksY: 1770, lebar: .56 },
  { id: 'dino-rawr', nama: 'Dino Rawr', kategori: 'Lucu', layout: 'story3', pola: 'awan', radius: 60, tepi: TEPI, slots: [[90, 270, 900, 620], [90, 1040, 430, 480], [560, 1040, 430, 480]], lebar: .5,
    warna: [['#ffd873', '#24503a', '#ffe7a6'], ['#a5dff0', '#1f4a5c', '#dcf4fb'], ['#ffb98f', '#5e2c1b', '#ffd3b8']],
    hiasan: [['intip-dino', 540, 265, 340, 0], ['intip-dino', 305, 1035, 230, 0], ['intip-bebek', 775, 1035, 230, 0], ['dino', 145, 1700, 280, 0], ['telur', 945, 1720, 210, 8]], teks: 'RAWR!', font: 'gembul', ukuran: 150, teksY: 1700 },
  { id: 'bebek-mandi', nama: 'Bebek Mandi', kategori: 'Lucu', layout: 'strip3', pola: 'ombak', radius: 0, bentuk: 'renda', tepi: [['#4b332e', 36], ['#ffffff', 24]], slots: [[118, 118, 664, 560], [118, 818, 664, 560], [118, 1518, 664, 560]], lebar: .44,
    warna: [['#8fd0ee', '#1f4468', '#ffffff'], ['#ffc9b0', '#6e3324', '#ffffff'], ['#b5e2c4', '#24503a', '#ffffff']],
    hiasan: [['intip-bebek', 690, 785, 250, 0], ['intip-bebek', 210, 1485, 250, 0], ['bebek', 145, 2255, 240, -4], ['bebek', 770, 2275, 200, 6]], teks: 'wek wek!', font: 'gembul', ukuran: 92, teksY: 2235 },
  { id: 'misi-bulan', nama: 'Misi Bulan', kategori: 'Lucu', layout: 'strip4', pola: 'angkasa', radius: 70, tepi: [['#ffffff', 26]], lebar: .46,
    warna: [['#2c3566', '#ffffff', '#ffe27a'], ['#4a3a7c', '#ffffff', '#ffd0ea'], ['#1f5560', '#ffffff', '#c9f5e4']],
    hiasan: [['intip-hitam', 210, 1260, 250, 0], ['planet', 780, 640, 250, 0], ['roket', 770, 1830, 260, 0], ['astro', 140, 2570, 260, 0], ['planet', 785, 2570, 200, 0], ['star', 100, 90, 150, -12]], teks: 'misi bulan', font: 'gembul', ukuran: 90 },
  { id: 'main-game', nama: 'Main Game', kategori: 'Lucu', layout: 'story1', pola: 'konsol', radius: 24, slots: [[150, 200, 780, 780]],
    warna: [['#8fd6c4', '#33293f', '#ff7d6b'], ['#ffd873', '#33293f', '#6cb7f0'], ['#b9b2f2', '#33293f', '#ff8fb0'], ['#e9e6ee', '#33293f', '#e8506b']],
    hiasan: [['heart', 185, 1052, 74, 0], ['heart', 270, 1052, 74, 0], ['heart', 355, 1052, 74, 0], ['intip-oren', 800, 985, 230, 0], ['star', 895, 1052, 78, 0]], teks: 'PLAYER 1 & 2', font: 'piksel', ukuran: 100, teksY: 1205 },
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
  { id: 'beruang', nama: 'Peluk Beruang', kategori: 'Lucu', layout: 'story1', pola: 'peluk', hewan: 'beruang', radius: 80, tepi: TEPI, slots: [[140, 520, 800, 960]],
    warna: [['#a8d8b0', '#24503a', '#c0e6c6'], ['#f9b8b0', '#6b2f33', '#fccdc6'], ['#8fc7ea', '#24405f', '#a9d6f2']],
    hiasan: [['kepala-beruang', 540, 345, 610, 0], ['tangan-beruang', 120, 980, 210, 14], ['tangan-beruang', 960, 980, 210, 166], ['kaki-beruang', 230, 1530, 230, -10], ['kaki-beruang', 850, 1530, 230, 10], ['heart', 540, 1510, 170, 0]], teks: 'geng gemas', font: 'gembul', ukuran: 116, teksY: 1730 },
  // Ulang tahun
  { id: 'tiup-lilin', nama: 'Umur Baru', kategori: 'Ulang tahun', layout: 'strip3', pola: 'catur', radius: 0,
    warna: [['#f5cf2f', '#121417', '#121417'], ['#e94f2e', '#fff6e0', '#fff6e0'], ['#bfe0f5', '#d3202a', '#ffffff'], ['#ffffff', '#1549c4', '#1549c4']],
    hiasan: [], teks: 'UMUR BARU', font: 'poster', ukuran: 190, teksY: 2235 },
  { id: 'pesta-balon', nama: 'HBD', kategori: 'Ulang tahun', layout: 'story1', pola: 'polos', radius: 0, slots: [[40, 40, 1000, 1500]],
    warna: [['#d3202a', '#ffe14a', '#ffffff'], ['#1549c4', '#ffffff', '#ffffff'], ['#121417', '#f5cf2f', '#ffffff'], ['#f3b6c8', '#a3122a', '#ffffff']],
    hiasan: [], teks: 'HBD KAMU!', font: 'poster', ukuran: 330, teksY: 1610, lebar: .9 },
  // Wisuda
  { id: 'toga', nama: 'Lulus', kategori: 'Wisuda', layout: 'polaroid', pola: 'polos', radius: 0,
    warna: [['#6a1220', '#fbf0d5', '#fbf0d5'], ['#ffffff', '#121417', '#121417'], ['#12294f', '#f5cf2f', '#ffffff'], ['#173f31', '#fbf0d5', '#ffffff']],
    hiasan: [], teks: 'LULUS JUGA', font: 'poster', ukuran: 270, teksY: 1420, lebar: .87 },
  { id: 'hari-wisuda', nama: 'Sarjana', kategori: 'Wisuda', layout: 'strip4', pola: 'polos', radius: 0,
    warna: [['#1549c4', '#ffffff', '#ffffff'], ['#d3202a', '#ffffff', '#ffffff'], ['#ffffff', '#121417', '#121417'], ['#121417', '#f5cf2f', '#ffffff']],
    hiasan: [], teks: 'SARJANA!', font: 'poster', ukuran: 230, teksY: 2550, lebar: .845 },
  { id: 'pasfoto', nama: 'Pasfoto Wisuda', kategori: 'Wisuda', layout: 'grid', pola: 'polos', radius: 0,
    warna: [['#d3202a', '#ffffff', '#ffffff'], ['#1549c4', '#ffffff', '#ffffff'], ['#ffffff', '#121417', '#121417']],
    hiasan: [], teks: 'ANGKATAN KITA', font: 'poster', ukuran: 170, teksY: 1750 },
];

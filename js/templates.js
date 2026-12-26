// DATA TEMPLATE. Untuk menambah template, salin satu baris di JP.templates lalu ubah isinya.
//
// layout : strip3, strip4, grid, polaroid, story1, story3 (ukurannya di JP.layouts)
// warna  : pilihan warna bingkai, isinya [latar, tulisan, aksen]
// pola   : gambar latar, daftarnya ada di js/render.js bagian "patterns"
// bingkai: gaya tepi foto: '' | 'garis' | 'putih' | 'jendela'
// hiasan : [nama stiker, x, y, ukuran, putaran, 'bawah' jika di belakang foto]
// teks   : tulisan bawaan, bisa diganti pengguna. font lihat JP.fonts
// grup   : (boleh kosong) 'genz' atau 'kampus', menentukan bagian di halaman depan. Tanpa ini masuk Keliling dunia
// sela   : (boleh kosong) jarak antar foto saat template 1 foto dibagi menjadi beberapa foto
// slots  : (boleh kosong) posisi foto khusus, isinya [x, y, lebar, tinggi]
// tepi   : (boleh kosong) garis tepi foto, isinya [warna, tebal], digambar berurutan
// bentuk : (boleh kosong) 'roti', 'renda', 'plakat', atau 'gerbang'
// logo   : (boleh kosong) warna garis tepi tulisan, supaya tampil seperti logo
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
  teater: { nama: 'Teater', css: '"Limelight"' },
  neon: { nama: 'Neon', css: '"Monoton"' },
  pantai: { nama: 'Pantai', css: '"Pacifico"' },
  koran: { nama: 'Koran', css: '"Abril Fatface"' },
  jalanan: { nama: 'Jalanan', css: '"Bungee"' },
};

JP.templates = [
  // Gen Z. Pemandangannya ada di js/genz.js, stikernya di js/stikergenz.js. filter: filter bawaan, tinta: warna tanggal tanpa garis tepi
  { id: 'koran', cap: 'lagi viral', nama: 'Koran Viral', grup: 'genz', layout: 'polaroid', pola: 'kota', kota: 'koran', sela: 18, radius: 0, slots: [[90, 650, 830, 730]], filter: 'hitamputih', tinta: '#1d1722',
    warna: [['#f1e7d0', '#1d1722', '#c8202f'], ['#ffd9cf', '#1d1722', '#1f3fa8'], ['#dfe9f2', '#1d1722', '#e0187a']],
    hiasan: [['kata-slay', 165, 1310, 220, -10]], teks: 'BIKIN HEBOH SATU GENG!', font: 'koran', gaya: 'polos', ukuran: 128, lebar: .87, teksY: 480, tanggalY: 331 },
  { id: 'digicam', cap: 'vibes Y2K', nama: 'Digicam 2000-an', grup: 'genz', layout: 'polaroid', pola: 'kota', kota: 'digicam', sela: 16, radius: 6, slots: [[170, 390, 860, 760]], filter: 'digicam', tinta: '#ffae3d',
    warna: [['#8fd8ff', '#ffffff', '#ff7dbd'], ['#d8c4ff', '#ffffff', '#7f8cff'], ['#c8ff8a', '#ffffff', '#38c8b8']],
    hiasan: [['krom', 170, 250, 230, 0], ['krom', 1290, 1330, 200, 10], ['hplipat', 170, 1500, 300, -10], ['cd', 1230, 1540, 290, 0]], teks: 'era 2000-an', font: 'piksel', gaya: 'krom', ukuran: 190, lebar: .56, teksY: 1480, tanggalY: 1108 },
  { id: 'konser', cap: 'abis war tiket', nama: 'Tiket Konser', grup: 'genz', layout: 'strip3', pola: 'kota', kota: 'konser', radius: 6, slots: [[140, 490, 620, 460], [140, 1020, 620, 460], [140, 1550, 620, 460]], tinta: '#1d1722',
    warna: [['#2a1466', '#1d1722', '#ff2f8a'], ['#0b2f66', '#1d1722', '#1fa8ff'], ['#4a1030', '#1d1722', '#ff6a2f']],
    hiasan: [['lightstick', 790, 985, 230, 0], ['kata-bestie', 120, 1515, 200, -6]], teks: 'BESTIE TOUR', font: 'poster', gaya: 'panggung', ukuran: 190, lebar: .74, teksY: 270, tanggalY: 2210 },
  { id: 'photocard', cap: 'buat K-popers', nama: 'Photocard', grup: 'genz', layout: 'polaroid', pola: 'kota', kota: 'photocard', sela: 18, radius: 18, slots: [[380, 270, 640, 860]], tinta: '#1d1722',
    warna: [['#ffc4de', '#1d1722', '#ff5fae'], ['#c9d8ff', '#1d1722', '#5f6bff'], ['#d4ffc0', '#1d1722', '#22a78f']],
    hiasan: [['pita', 330, 230, 330, -14], ['lightstick', 1190, 900, 380, 0], ['gummy', 210, 1130, 290, -8], ['headphone', 1200, 330, 260, 12]], teks: 'bias aku!', font: 'pantai', gaya: 'holo', ukuran: 190, lebar: .7, teksY: 1440, tanggalY: 1610 },
  { id: 'playlist', cap: 'lagi diputar', nama: 'Playlist Kita', grup: 'genz', layout: 'story1', pola: 'kota', kota: 'playlist', sela: 20, radius: 26, slots: [[120, 230, 840, 840]], tinta: '#ffffff',
    warna: [['#5b2bd6', '#ffffff', '#ff4f9a'], ['#0f5f8a', '#ffffff', '#25c8a8'], ['#c8331f', '#ffffff', '#ff9a3d']],
    hiasan: [['headphone', 930, 250, 250, 14], ['kaset', 150, 1040, 210, -12]], teks: 'Lagu Wajib Kita', font: 'bersih', gaya: 'polos', ukuran: 82, lebar: .58, teksY: 1172, tanggalY: 1250 },
  { id: 'struk', cap: 'anak nongkrong', nama: 'Struk Nongkrong', grup: 'genz', layout: 'strip4', pola: 'kota', kota: 'struk', radius: 0, slots: [[135, 400, 630, 400], [135, 890, 630, 400], [135, 1380, 630, 400], [135, 1870, 630, 400]], tinta: '#1d1722',
    warna: [['#fff4e4', '#e0187a', '#ff7dbd'], ['#fdfbe8', '#2a5fd0', '#8fc4ff'], ['#f4ffe0', '#1f7a4f', '#a8e05f']],
    hiasan: [['kopisusu', 800, 690, 200, 8], ['boba', 92, 1220, 190, -8], ['kata-nodebat', 790, 1680, 190, 6]], teks: 'KOPI TEMAN LAMA', font: 'mesin', gaya: 'polos', ukuran: 84, lebar: .7, teksY: 176, tanggalY: 226 },
  { id: 'chat', cap: 'isi grup kita', nama: 'Chat Bestie', grup: 'genz', layout: 'story3', pola: 'kota', kota: 'chat', radius: 18, slots: [[250, 480, 760, 500], [250, 1000, 370, 420], [640, 1000, 370, 420]], tinta: '#1d1722',
    warna: [['#ffe0ec', '#ffffff', '#ff4f9a'], ['#dfe6ff', '#ffffff', '#5f6bff'], ['#e4ffd0', '#ffffff', '#1f9a78']],
    hiasan: [['kata-wkwk', 900, 1610, 260, 6], ['kata-spill', 150, 560, 210, -4]], teks: 'Geng Tanpa Rencana', font: 'bersih', gaya: 'chat', ukuran: 50, lebar: .62, teksY: 118, tanggalY: 270 },
  { id: 'gacha', cap: 'tarik lagi', nama: 'Gacha Bestie', grup: 'genz', layout: 'grid', pola: 'kota', kota: 'gacha', radius: 40, slots: [[150, 390, 620, 550], [830, 390, 620, 550], [150, 1050, 620, 550], [830, 1050, 620, 550]],
    warna: [['#5fe0ff', '#ffffff', '#ff5fae'], ['#ffd43d', '#ffffff', '#6a5bff'], ['#ff8fc6', '#ffffff', '#22b89f']],
    hiasan: [['kapsul', 170, 200, 250, -14], ['kapsul', 1430, 200, 250, 14]], teks: 'GACHA BESTIE', font: 'gembul', gaya: 'permen', ukuran: 190, lebar: .66, teksY: 170, tanggalY: 1893 },
  { id: 'komputer', cap: 'jadul keren', nama: 'Komputer Jadul', grup: 'genz', layout: 'story3', pola: 'kota', kota: 'komputer', radius: 0, slots: [[90, 400, 900, 560], [90, 1090, 430, 400], [560, 1090, 430, 400]],
    warna: [['#4fb0f0', '#ffffff', '#2f4fd8'], ['#ff9cc8', '#ffffff', '#d8308a'], ['#9a8bff', '#ffffff', '#1f9a8a']],
    hiasan: [['krom', 990, 880, 180, 0], ['bungasenyum', 100, 925, 165, -8]], teks: 'terlalu kece', font: 'piksel', gaya: 'piksel', ukuran: 170, lebar: .8, teksY: 180, tanggalY: 280 },
  { id: 'scrapbook', cap: 'photo dump', nama: 'Buku Tempel', grup: 'genz', layout: 'story1', pola: 'kota', kota: 'scrapbook', sela: 66, radius: 0, slots: [[190, 420, 700, 830]], tinta: '#1d1722',
    warna: [['#fff8e8', '#1d1722', '#ff8fc6'], ['#eaf2ff', '#1d1722', '#8f7bff'], ['#f0ffe0', '#1d1722', '#ff8a5c']],
    hiasan: [['bungasenyum', 140, 1240, 260, -10], ['digicam', 930, 1230, 290, 10], ['pita', 170, 400, 220, -16]], teks: 'KENANGAN', font: 'koran', gaya: 'tempel', ukuran: 150, lebar: .95, teksY: 1520, tanggalY: 1680 },
  // Keliling dunia. Pemandangannya ada di js/kota.js, gaya judul lihat JP.gayaTeks. warna: [langit, tulisan, cahaya]
  { id: 'new-york', nama: 'New York', layout: 'strip3', pola: 'kota', kota: 'newyork', radius: 10, slots: [[110, 340, 680, 510], [110, 960, 680, 510], [110, 1570, 680, 510]],
    warna: [['#1b1450', '#ffc62e', '#e0457f'], ['#0c2450', '#8fe9ff', '#2f86c9'], ['#4a1a5e', '#ffe08a', '#ff8a4f']],
    hiasan: [['liberty', 130, 250, 300, -4], ['pizza', 815, 1240, 190, 14], ['kopi', 90, 2090, 190, -8], ['taksi', 720, 2325, 290, 0], ['merpati', 190, 2350, 140, 0]], teks: 'NEW YORK', font: 'teater', gaya: 'marquee', ukuran: 118, lebar: .66, teksY: 2195, tanggalY: 2372 },
  { id: 'tokyo', nama: 'Tokyo Malam', layout: 'strip4', pola: 'kota', kota: 'tokyo', radius: 26, slots: [[150, 470, 600, 440], [150, 965, 600, 440], [150, 1460, 600, 440], [150, 1955, 600, 440]],
    warna: [['#24104f', '#ff8fd0', '#d8357f'], ['#081f4a', '#8ff3ff', '#2a6fd6'], ['#3a0f3c', '#ffd98a', '#e0533f']],
    hiasan: [['lampion', 800, 470, 210, 0], ['lampion', 95, 1110, 170, 0], ['lampion', 815, 1960, 190, 0], ['ramen', 740, 2620, 260, 0], ['maneki', 150, 2590, 290, 0]], teks: 'TOKYO', font: 'neon', gaya: 'neon', ukuran: 132, lebar: .46, teksY: 2620, tanggalY: 2722 },
  { id: 'jepang', nama: 'Gunung Fuji', layout: 'story1', pola: 'kota', kota: 'fuji', radius: 4, slots: [[200, 560, 680, 780]],
    warna: [['#7fc4e8', '#d8341f', '#e8402f'], ['#f7a9b8', '#c22f4f', '#ff6f61'], ['#5a4fa8', '#e8506b', '#ffb52e']],
    hiasan: [['kipas', 900, 1470, 280, 10], ['maneki', 160, 1450, 320, -3], ['sakura', 850, 1700, 150, 12], ['sakura', 210, 1740, 110, -10]], teks: 'JAPAN', font: 'koran', gaya: 'kuas', ukuran: 210, lebar: .56, teksY: 1650, tanggalY: 1790 },
  { id: 'jakarta', nama: 'Jakarta Sore', layout: 'story3', pola: 'kota', kota: 'jakarta', radius: 14, slots: [[150, 270, 780, 560], [96, 1034, 420, 400], [564, 1034, 420, 400]],
    warna: [['#5a3a9a', '#ffd24a', '#ff8a5c'], ['#1a2a63', '#ffd24a', '#6a4fc0'], ['#4fb0e8', '#ffe76b', '#a5e0f5']],
    hiasan: [['ondel', 150, 850, 310, -4], ['ondeldewi', 930, 850, 310, 4], ['bajaj', 540, 1790, 270, 0]], teks: 'JAKARTA', font: 'jalanan', gaya: 'bus', ukuran: 150, lebar: .62, teksY: 1580, tanggalY: 1672 },
  { id: 'bali', nama: 'Senja di Bali', layout: 'story1', pola: 'kota', kota: 'bali', radius: 6, slots: [[190, 310, 700, 960]],
    warna: [['#7a3f98', '#ffe08a', '#ff7f5c'], ['#2f8fc9', '#ffffff', '#ffc27a'], ['#b8325f', '#ffe08a', '#ff9d4f']],
    hiasan: [['kamboja', 210, 1290, 210, -10], ['kamboja', 330, 1360, 140, 20], ['selancar', 945, 1590, 330, 0], ['kelapa', 160, 1690, 280, -4], ['kamboja', 880, 330, 150, 14]], teks: 'Bali', font: 'pantai', gaya: 'pantai', ukuran: 270, lebar: .5, teksY: 1560, tanggalY: 1790 },
  { id: 'paris', nama: 'Kafe Paris', layout: 'polaroid', pola: 'kota', kota: 'paris', radius: 6, slots: [[170, 850, 1060, 660]],
    warna: [['#f2a7b5', '#ffffff', '#d8405f'], ['#8fb8e0', '#ffffff', '#2f63b0'], ['#ffc58a', '#ffffff', '#c4472f']],
    hiasan: [['kucingparis', 1190, 1515, 250, 4], ['croissant', 250, 1590, 250, -8], ['eiffel', 110, 1330, 260, -4]], teks: 'Café Paris', font: 'koran', gaya: 'emas', ukuran: 150, lebar: .72, teksY: 640, tanggalY: 1650 },
  { id: 'london', nama: 'Telepon London', layout: 'strip3', pola: 'kota', kota: 'london', radius: 0, slots: [[120, 560, 660, 540], [120, 1150, 660, 540], [120, 1740, 660, 540]],
    warna: [['#8fa9c9', '#2b1418', '#cc1f2d'], ['#e8a9b5', '#2b1418', '#1f4fa8'], ['#b9c9a8', '#2b1418', '#1f7a4f']],
    hiasan: [['busmerah', 740, 2280, 290, 0], ['corgi', 160, 2260, 300, -3], ['teh', 770, 1130, 200, 6]], teks: 'LONDON', font: 'teater', gaya: 'rambu', ukuran: 100, lebar: .66, teksY: 440, tanggalY: 2372 },
  { id: 'seoul', nama: 'Malam Seoul', layout: 'grid', pola: 'kota', kota: 'seoul', radius: 6, slots: [[120, 360, 640, 560], [840, 360, 640, 560], [120, 1010, 640, 560], [840, 1010, 640, 560]],
    warna: [['#3a2a86', '#ff9fd0', '#e86fa8'], ['#123a6a', '#9ff0ff', '#3fa8c9'], ['#6a2f7a', '#ffe08a', '#ff9a7a']],
    hiasan: [['lampionkorea', 800, 390, 260, 0], ['lampionkorea', 70, 330, 200, 0], ['lampionkorea', 1530, 330, 200, 0], ['hatijari', 800, 1010, 250, 8], ['tteokbokki', 170, 1770, 280, -4]], teks: 'SEOUL', font: 'gembul', gaya: 'neon', ukuran: 210, lebar: .5, teksY: 1770, tanggalY: 1895 },
  // Anak kampus. Pemandangannya ada di js/kampus.js, stikernya di js/stikerkampus.js. Tanpa logo resmi kampus
  { id: 'ui', nama: 'UI', grup: 'kampus', layout: 'story1', pola: 'kota', kota: 'ui', sela: 78, radius: 8, slots: [[170, 440, 740, 830]],
    warna: [['#6cc0ea', '#ffcf1f', '#ffcf1f'], ['#ffb27a', '#ffcf1f', '#fff0b8'], ['#4a5fb0', '#ffcf1f', '#ffcf1f']],
    hiasan: [['bikun', 540, 1420, 330, 0], ['rektorat', 120, 330, 230, -4], ['tumpukbuku', 965, 330, 200, 8], ['mhs-ui', 170, 1440, 500, 0], ['mhs-ui2', 910, 1440, 500, 0], ['lambang-ui', 930, 1090, 250, 6]], teks: 'ANAK UI', font: 'jalanan', gaya: 'varsity', ukuran: 190, lebar: .74, teksY: 1660, tanggalY: 1835 },
  { id: 'ugm', nama: 'UGM', grup: 'kampus', layout: 'grid', pola: 'kota', kota: 'ugm', radius: 6, slots: [[270, 520, 490, 470], [840, 520, 490, 470], [270, 1070, 490, 470], [840, 1070, 490, 470]],
    warna: [['#7cc4ea', '#ffd98a', '#c2a678'], ['#ffc08a', '#ffe9b8', '#c2a678'], ['#a8d8c0', '#ffd98a', '#c2a678']],
    hiasan: [['mhs-ugm', 190, 1600, 560, 0], ['mhs-ugm2', 1410, 1600, 560, 0], ['tugu', 110, 1180, 300, -4], ['sepeda', 1480, 1210, 290, 4], ['lambang-ugm', 800, 415, 250, 0]], teks: 'ANAK UGM', font: 'jalanan', gaya: 'varsity', ukuran: 160, lebar: .44, teksY: 1715, tanggalY: 1880 },
  { id: 'itb', nama: 'ITB', grup: 'kampus', layout: 'strip3', pola: 'kota', kota: 'itb', radius: 4, slots: [[135, 540, 630, 440], [135, 1070, 630, 440], [135, 1600, 630, 440]],
    warna: [['#25407f', '#8fd0ff', '#ff9d6b'], ['#5a4a9c', '#ffd98a', '#ff9fc0'], ['#1f5a6b', '#bff4e0', '#ffc27a']],
    hiasan: [['lambang-itb', 780, 1025, 210, 8], ['angkot', 110, 1555, 220, -5], ['gajah', 790, 1555, 210, 6], ['mhs-itb2', 145, 2215, 390, 0], ['mhs-itb', 755, 2215, 390, 0]], teks: 'ANAK ITB', font: 'jalanan', gaya: 'varsity', ukuran: 130, lebar: .46, teksY: 2215, tanggalY: 2365 },
  { id: 'ipb', nama: 'IPB', grup: 'kampus', layout: 'story3', pola: 'kota', kota: 'ipb', radius: 6, slots: [[150, 440, 780, 520], [150, 1040, 360, 380], [570, 1040, 360, 380]],
    warna: [['#7fbfe0', '#c8f08a', '#7cc05a'], ['#9fb0d8', '#fff0a8', '#ffb52e'], ['#ffc9a0', '#d8ff9a', '#4fae55']],
    hiasan: [['payung', 945, 320, 230, 14], ['rusabogor', 130, 320, 250, -5], ['lambang-ipb', 540, 1000, 230, 0], ['jagung', 540, 1500, 200, 8], ['mhs-ipb', 165, 1580, 480, 0], ['mhs-ipb2', 915, 1580, 480, 0]], teks: 'ANAK IPB', font: 'jalanan', gaya: 'varsity', ukuran: 170, lebar: .5, teksY: 1690, tanggalY: 1845 },
  { id: 'unj', nama: 'UNJ', grup: 'kampus', layout: 'strip3', pola: 'kota', kota: 'unj', radius: 2, slots: [[150, 190, 600, 540], [150, 830, 600, 540], [150, 1470, 600, 540]],
    warna: [['#2f6b4f', '#8ff0b0', '#ffe58a'], ['#33435c', '#ffe58a', '#a8e6ff'], ['#5a3a5c', '#ffb3c7', '#ffe58a']],
    hiasan: [['pensil', 95, 785, 210, 0], ['lambang-unj', 790, 785, 210, 6], ['tumpukbuku', 100, 1425, 200, -4], ['papantulis', 800, 1425, 210, 6], ['mhs-unj', 145, 2215, 390, 0], ['mhs-unj2', 755, 2215, 390, 0]], teks: 'ANAK UNJ', font: 'jalanan', gaya: 'varsity', ukuran: 130, lebar: .46, teksY: 2230, tanggalY: 2372 },
  { id: 'undip', nama: 'Undip', grup: 'kampus', layout: 'polaroid', pola: 'kota', kota: 'undip', sela: 78, radius: 8, slots: [[290, 490, 820, 720]],
    warna: [['#3f6fd8', '#8fc4ff', '#ffb27a'], ['#7a5ac0', '#ffd0ea', '#ff9f9f'], ['#2f9ab8', '#c9f7ff', '#ffe08a']],
    hiasan: [['kubah', 170, 900, 270, -4], ['lumpia', 1250, 900, 260, 6], ['lambang-undip', 700, 1250, 270, 0], ['mhs-undip', 200, 1370, 520, 0], ['mhs-undip2', 1200, 1370, 520, 0]], teks: 'ANAK UNDIP', font: 'jalanan', gaya: 'varsity', ukuran: 165, lebar: .56, teksY: 1445, tanggalY: 1615 },
  { id: 'unpad', nama: 'Unpad', grup: 'kampus', layout: 'story1', pola: 'kota', kota: 'unpad', sela: 78, radius: 4, slots: [[180, 330, 720, 870]],
    warna: [['#8ecbe6', '#ffd98a', '#d6b45c'], ['#ffc2a8', '#fff0b8', '#d6b45c'], ['#b5b8ea', '#ffe58a', '#d6b45c']],
    hiasan: [['rektoratbulat', 125, 290, 230, -4], ['tahu', 960, 290, 230, 6], ['lambang-unpad', 540, 1230, 270, 0], ['mhs-unpad', 185, 1440, 510, 0], ['mhs-unpad2', 895, 1440, 510, 0]], teks: 'ANAK UNPAD', font: 'jalanan', gaya: 'varsity', ukuran: 160, lebar: .72, teksY: 1675, tanggalY: 1830 },
  { id: 'its', nama: 'ITS', grup: 'kampus', layout: 'strip4', pola: 'kota', kota: 'its', radius: 4, slots: [[165, 260, 570, 430], [165, 810, 570, 430], [165, 1360, 570, 430], [165, 1910, 570, 430]],
    warna: [['#1f56a8', '#ffd24a', '#ffb52e'], ['#17706f', '#bff4e0', '#ff9d5c'], ['#4a3a9c', '#ffd0ea', '#5fd6ff']],
    hiasan: [['gir', 90, 750, 210, 0], ['lambang-its', 795, 750, 210, 8], ['suroboyo', 100, 1300, 230, -4], ['robotkaleng', 805, 1300, 210, 6], ['kapal', 105, 1850, 230, -5], ['gir', 800, 1850, 200, 14], ['mhs-its', 150, 2540, 390, 0], ['mhs-its2', 750, 2540, 390, 0]], teks: 'ANAK ITS', font: 'jalanan', gaya: 'varsity', ukuran: 125, lebar: .44, teksY: 2550, tanggalY: 2700 },
  { id: 'kartu-mahasiswa', nama: 'Kartu Mahasiswa', logoKampus: [140, 330, 240, 0], grup: 'kampus', layout: 'polaroid', pola: 'kota', kota: 'ktm', sela: 26, radius: 16, slots: [[130, 700, 640, 700]],
    warna: [['#ffd27a', '#ffffff', '#e0483f'], ['#a8dcf5', '#ffffff', '#2a5fc0'], ['#bfe6b5', '#ffffff', '#2f7f5a'], ['#d8c8f5', '#ffffff', '#6a3fb0']],
    hiasan: [['topitoga', 1240, 330, 250, 12], ['bintangbesar', 130, 330, 170, -14]], teks: 'KAMPUS KAMU', font: 'jalanan', gaya: 'emas', ukuran: 110, lebar: .7, teksY: 520, tanggalY: 1526 },
  { id: 'wisuda', nama: 'Papan Bunga Wisuda', logoKampus: [540, 118, 200, 0], grup: 'kampus', layout: 'story3', pola: 'kota', kota: 'wisuda', radius: 8, slots: [[170, 400, 740, 520], [170, 1000, 340, 400], [570, 1000, 340, 400]],
    warna: [['#8fd0f0', '#ffe07a', '#d63a5a'], ['#ffd0a8', '#ffe07a', '#2f7f9c'], ['#d8c8f5', '#ffe07a', '#5a3fa8']],
    hiasan: [['topitoga', 118, 128, 230, -14], ['topitoga', 962, 128, 230, 14], ['diploma', 160, 1700, 230, 0], ['balloon', 930, 1640, 300, 0]], teks: 'WISUDA!', font: 'jalanan', gaya: 'varsity', ukuran: 190, lebar: .56, teksY: 1650, tanggalY: 1830 },
];

// DATA TEMPLATE. Untuk menambah template, salin satu baris di JP.templates lalu ubah isinya.
//
// layout : strip3, strip4, grid, polaroid, story1, story3 (ukurannya di JP.layouts)
// warna  : pilihan warna bingkai, isinya [latar, tulisan, aksen]
// pola   : gambar latar, daftarnya ada di js/render.js bagian "patterns"
// bingkai: gaya tepi foto: '' | 'garis' | 'putih' | 'jendela'
// hiasan : [nama stiker, x, y, ukuran, putaran, 'bawah' jika di belakang foto]
// teks   : tulisan bawaan, bisa diganti pengguna. font lihat JP.fonts
// grup   : (boleh kosong) 'kampus', 'pahlawan', atau 'mainan', menentukan bagian di halaman depan. Tanpa ini masuk Keliling dunia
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
  { id: 'ui', nama: 'UI', grup: 'kampus', almet: true, layout: 'story1', pola: 'kota', kota: 'ui', sela: 78, radius: 8, slots: [[170, 440, 740, 830]],
    warna: [['#6cc0ea', '#ffcf1f', '#ffcf1f'], ['#ffb27a', '#ffcf1f', '#fff0b8'], ['#4a5fb0', '#ffcf1f', '#ffcf1f']],
    hiasan: [['bikun', 540, 1420, 330, 0], ['rektorat', 120, 330, 230, -4], ['tumpukbuku', 965, 330, 200, 8], ['mhs-ui', 170, 1440, 500, 0], ['mhs-ui2', 910, 1440, 500, 0], ['lambang-ui', 930, 1090, 250, 6]], teks: 'ANAK UI', font: 'jalanan', gaya: 'varsity', ukuran: 190, lebar: .74, teksY: 1660, tanggalY: 1835 },
  { id: 'ugm', nama: 'UGM', grup: 'kampus', almet: true, layout: 'grid', pola: 'kota', kota: 'ugm', radius: 6, slots: [[270, 520, 490, 470], [840, 520, 490, 470], [270, 1070, 490, 470], [840, 1070, 490, 470]],
    warna: [['#7cc4ea', '#ffd98a', '#c2a678'], ['#ffc08a', '#ffe9b8', '#c2a678'], ['#a8d8c0', '#ffd98a', '#c2a678']],
    hiasan: [['mhs-ugm', 190, 1600, 560, 0], ['mhs-ugm2', 1410, 1600, 560, 0], ['tugu', 110, 1180, 300, -4], ['sepeda', 1480, 1210, 290, 4], ['lambang-ugm', 800, 415, 250, 0]], teks: 'ANAK UGM', font: 'jalanan', gaya: 'varsity', ukuran: 160, lebar: .44, teksY: 1715, tanggalY: 1880 },
  { id: 'itb', nama: 'ITB', grup: 'kampus', almet: true, layout: 'strip3', pola: 'kota', kota: 'itb', radius: 4, slots: [[135, 540, 630, 440], [135, 1070, 630, 440], [135, 1600, 630, 440]],
    warna: [['#25407f', '#8fd0ff', '#ff9d6b'], ['#5a4a9c', '#ffd98a', '#ff9fc0'], ['#1f5a6b', '#bff4e0', '#ffc27a']],
    hiasan: [['lambang-itb', 780, 1025, 210, 8], ['angkot', 110, 1555, 220, -5], ['gajah', 790, 1555, 210, 6], ['mhs-itb2', 145, 2215, 390, 0], ['mhs-itb', 755, 2215, 390, 0]], teks: 'ANAK ITB', font: 'jalanan', gaya: 'varsity', ukuran: 130, lebar: .46, teksY: 2215, tanggalY: 2365 },
  { id: 'ipb', nama: 'IPB', grup: 'kampus', almet: true, layout: 'story3', pola: 'kota', kota: 'ipb', radius: 6, slots: [[150, 440, 780, 520], [150, 1040, 360, 380], [570, 1040, 360, 380]],
    warna: [['#7fbfe0', '#c8f08a', '#7cc05a'], ['#9fb0d8', '#fff0a8', '#ffb52e'], ['#ffc9a0', '#d8ff9a', '#4fae55']],
    hiasan: [['payung', 945, 320, 230, 14], ['rusabogor', 130, 320, 250, -5], ['lambang-ipb', 540, 1000, 230, 0], ['jagung', 540, 1500, 200, 8], ['mhs-ipb', 165, 1580, 480, 0], ['mhs-ipb2', 915, 1580, 480, 0]], teks: 'ANAK IPB', font: 'jalanan', gaya: 'varsity', ukuran: 170, lebar: .5, teksY: 1690, tanggalY: 1845 },
  { id: 'unj', nama: 'UNJ', grup: 'kampus', almet: true, layout: 'strip3', pola: 'kota', kota: 'unj', radius: 2, slots: [[150, 190, 600, 540], [150, 830, 600, 540], [150, 1470, 600, 540]],
    warna: [['#2f6b4f', '#8ff0b0', '#ffe58a'], ['#33435c', '#ffe58a', '#a8e6ff'], ['#5a3a5c', '#ffb3c7', '#ffe58a']],
    hiasan: [['pensil', 95, 785, 210, 0], ['lambang-unj', 790, 785, 210, 6], ['tumpukbuku', 100, 1425, 200, -4], ['papantulis', 800, 1425, 210, 6], ['mhs-unj', 145, 2215, 390, 0], ['mhs-unj2', 755, 2215, 390, 0]], teks: 'ANAK UNJ', font: 'jalanan', gaya: 'varsity', ukuran: 130, lebar: .46, teksY: 2230, tanggalY: 2372 },
  { id: 'undip', nama: 'Undip', grup: 'kampus', almet: true, layout: 'polaroid', pola: 'kota', kota: 'undip', sela: 78, radius: 8, slots: [[290, 490, 820, 720]],
    warna: [['#3f6fd8', '#8fc4ff', '#ffb27a'], ['#7a5ac0', '#ffd0ea', '#ff9f9f'], ['#2f9ab8', '#c9f7ff', '#ffe08a']],
    hiasan: [['kubah', 170, 900, 270, -4], ['lumpia', 1250, 900, 260, 6], ['lambang-undip', 700, 1250, 270, 0], ['mhs-undip', 200, 1370, 520, 0], ['mhs-undip2', 1200, 1370, 520, 0]], teks: 'ANAK UNDIP', font: 'jalanan', gaya: 'varsity', ukuran: 165, lebar: .56, teksY: 1445, tanggalY: 1615 },
  { id: 'unpad', nama: 'Unpad', grup: 'kampus', almet: true, layout: 'story1', pola: 'kota', kota: 'unpad', sela: 78, radius: 4, slots: [[180, 330, 720, 870]],
    warna: [['#8ecbe6', '#ffd98a', '#d6b45c'], ['#ffc2a8', '#fff0b8', '#d6b45c'], ['#b5b8ea', '#ffe58a', '#d6b45c']],
    hiasan: [['rektoratbulat', 125, 290, 230, -4], ['tahu', 960, 290, 230, 6], ['lambang-unpad', 540, 1230, 270, 0], ['mhs-unpad', 185, 1440, 510, 0], ['mhs-unpad2', 895, 1440, 510, 0]], teks: 'ANAK UNPAD', font: 'jalanan', gaya: 'varsity', ukuran: 160, lebar: .72, teksY: 1675, tanggalY: 1830 },
  { id: 'its', nama: 'ITS', grup: 'kampus', almet: true, layout: 'strip4', pola: 'kota', kota: 'its', radius: 4, slots: [[165, 260, 570, 430], [165, 810, 570, 430], [165, 1360, 570, 430], [165, 1910, 570, 430]],
    warna: [['#1f56a8', '#ffd24a', '#ffb52e'], ['#17706f', '#bff4e0', '#ff9d5c'], ['#4a3a9c', '#ffd0ea', '#5fd6ff']],
    hiasan: [['gir', 90, 750, 210, 0], ['lambang-its', 795, 750, 210, 8], ['suroboyo', 100, 1300, 230, -4], ['robotkaleng', 805, 1300, 210, 6], ['kapal', 105, 1850, 230, -5], ['gir', 800, 1850, 200, 14], ['mhs-its', 150, 2540, 390, 0], ['mhs-its2', 750, 2540, 390, 0]], teks: 'ANAK ITS', font: 'jalanan', gaya: 'varsity', ukuran: 125, lebar: .44, teksY: 2550, tanggalY: 2700 },
  { id: 'kartu-mahasiswa', nama: 'Kartu Mahasiswa', grup: 'kampus', layout: 'polaroid', pola: 'kota', kota: 'ktm', sela: 26, radius: 16, slots: [[130, 700, 640, 700]],
    warna: [['#ffd27a', '#ffffff', '#e0483f'], ['#a8dcf5', '#ffffff', '#2a5fc0'], ['#bfe6b5', '#ffffff', '#2f7f5a'], ['#d8c8f5', '#ffffff', '#6a3fb0']],
    hiasan: [['topitoga', 1240, 330, 250, 12], ['bintangbesar', 130, 330, 170, -14]], teks: 'KAMPUS KAMU', font: 'jalanan', gaya: 'emas', ukuran: 110, lebar: .7, teksY: 520, tanggalY: 1526 },
  { id: 'wisuda', nama: 'Papan Bunga Wisuda', grup: 'kampus', layout: 'story3', pola: 'kota', kota: 'wisuda', radius: 8, slots: [[170, 400, 740, 520], [170, 1000, 340, 400], [570, 1000, 340, 400]],
    warna: [['#8fd0f0', '#ffe07a', '#d63a5a'], ['#ffd0a8', '#ffe07a', '#2f7f9c'], ['#d8c8f5', '#ffe07a', '#5a3fa8']],
    hiasan: [['topitoga', 118, 128, 230, -14], ['topitoga', 962, 128, 230, 14], ['diploma', 160, 1700, 230, 0], ['balloon', 930, 1640, 300, 0]], teks: 'WISUDA!', font: 'jalanan', gaya: 'varsity', ukuran: 190, lebar: .56, teksY: 1650, tanggalY: 1830 },
  // Film pahlawan super. Pemandangannya ada di js/film.js, karakternya di js/stikerfilm.js
  { id: 'tim-pahlawan', nama: 'Tim Pahlawan', grup: 'pahlawan', layout: 'story1', pola: 'kota', kota: 'poster', sela: 50, radius: 0, slots: [[150, 150, 780, 900]],
    warna: [['#2a2f7a', '#ffd98a', '#ff7a3d'], ['#0f3f63', '#c9f7ff', '#2fc4c9'], ['#4a1a5e', '#ffd0ea', '#e0457f']],
    hiasan: [['rimba', 120, 1270, 370, 0], ['bara', 960, 1270, 370, 0], ['bayang', 305, 1255, 400, 0], ['baja', 775, 1265, 400, 0], ['samudra', 420, 1330, 380, 0], ['petir', 620, 1300, 470, 0]], teks: 'PAHLAWAN', font: 'poster', gaya: 'logam', ukuran: 270, lebar: .84, teksY: 1665, tanggalY: 1845 },
  { id: 'kota-diserang', nama: 'Kota Diserang', grup: 'pahlawan', layout: 'strip3', pola: 'kota', kota: 'serbuan', radius: 4, slots: [[110, 360, 680, 500], [110, 970, 680, 500], [110, 1580, 680, 500]],
    warna: [['#34246e', '#ffd24a', '#ff6a3d'], ['#0f3a5c', '#c8ff8a', '#3fc98a'], ['#5a1440', '#ffe08a', '#ff4f6a']],
    hiasan: [['ufo', 745, 280, 250, 8], ['meteor', 100, 330, 220, 0], ['petir', 790, 930, 310, 10], ['robotjahat', 110, 940, 260, -6], ['duar', 110, 1530, 240, -8], ['rimba', 790, 1540, 290, 4], ['bara', 120, 2230, 330, 0], ['baja', 780, 2230, 330, 0]], teks: 'SIAGA!', font: 'poster', gaya: 'logam', ukuran: 190, lebar: .46, teksY: 2235, tanggalY: 2372 },
  { id: 'mode-zirah', nama: 'Mode Zirah', grup: 'pahlawan', layout: 'polaroid', pola: 'kota', kota: 'zirah', sela: 40, radius: 26, slots: [[230, 190, 940, 1040]],
    warna: [['#0c2b4a', '#d8fbff', '#25c8f0'], ['#3a1420', '#ffe9c9', '#ff8a3d'], ['#123a2e', '#e4ffe9', '#3fe08a']],
    hiasan: [['baja', 165, 1480, 370, 0]], teks: 'MODE PAHLAWAN', font: 'jalanan', gaya: 'hud', ukuran: 120, lebar: .5, teksY: 1470, tanggalY: 1600 },
  { id: 'halaman-komik', nama: 'Halaman Komik', grup: 'pahlawan', layout: 'grid', pola: 'kota', kota: 'komik', radius: 0, slots: [[110, 380, 630, 560], [860, 380, 630, 560], [110, 1110, 630, 560], [860, 1110, 630, 560]],
    warna: [['#2f8fe0', '#ffe03a', '#ef3b3b'], ['#ff8a2e', '#ffe03a', '#6a3fc0'], ['#ff5f93', '#ffe03a', '#159a9c']],
    hiasan: [['petir', 1440, 200, 330, 6], ['bayang', 150, 200, 310, -4], ['duar', 800, 1020, 330, 0], ['#DUAR!', 800, 1024, 84, -10], ['samudra', 160, 1720, 360, 0], ['bara', 1440, 1720, 360, 0]], teks: 'EDISI KITA', font: 'jalanan', gaya: 'seru', ukuran: 170, lebar: .58, teksY: 185, tanggalY: 1860 },
  // Film dunia mainan
  { id: 'kamar-mainan', nama: 'Kamar Mainan', grup: 'mainan', layout: 'story1', pola: 'kota', kota: 'kamar', sela: 62, radius: 6, slots: [[190, 330, 700, 860]],
    warna: [['#6cb8e6', '#ffffff', '#ff6a4f'], ['#ffb3a0', '#ffffff', '#3b8fd6'], ['#8fd0a0', '#ffffff', '#ffb52e']],
    hiasan: [['kelinciastro', 165, 1400, 380, -3], ['robotkaleng', 905, 1390, 380, 3], ['kudagoyang', 660, 1440, 300, 0], ['dino', 410, 1450, 270, 0], ['balok', 150, 1800, 200, -6], ['mobilan', 930, 1800, 220, 0]], teks: 'MAIN YUK', font: 'gembul', gaya: 'mainan', ukuran: 180, lebar: .62, teksY: 1690, tanggalY: 1845 },
  { id: 'figur-langka', nama: 'Figur Langka', grup: 'mainan', layout: 'polaroid', pola: 'kota', kota: 'kemasan', sela: 50, radius: 40, slots: [[230, 400, 940, 890]],
    warna: [['#ffd6e4', '#ffffff', '#e6326e'], ['#bfe8ff', '#ffffff', '#2a5fd0'], ['#ffe08a', '#ffffff', '#d8432f']],
    hiasan: [['bintangbesar', 150, 480, 190, -14], ['robotkaleng', 1250, 1190, 270, 6]], teks: 'BINTANG UTAMA', font: 'gembul', gaya: 'mainan', ukuran: 160, lebar: .78, teksY: 210, tanggalY: 1560 },
  { id: 'mesin-capit', nama: 'Mesin Capit', grup: 'mainan', layout: 'strip3', pola: 'kota', kota: 'capit', radius: 24, slots: [[125, 440, 650, 460], [125, 980, 650, 460], [125, 1520, 650, 460]],
    warna: [['#ff6f9f', '#ffffff', '#ffb52e'], ['#3fb0dc', '#ffffff', '#ff6a5f'], ['#8a6ae0', '#ffffff', '#38c8a8']],
    hiasan: [['capit', 730, 460, 230, 0], ['bonekablob', 110, 945, 190, -8], ['kelinciastro', 790, 1475, 210, 8], ['bonekablob', 130, 2030, 230, -6], ['beruang', 320, 2045, 210, 4], ['dino', 500, 2045, 210, -4], ['robotkaleng', 680, 2030, 220, 6], ['kelinciastro', 810, 2040, 200, 8]], teks: 'DAPAT KAMU', font: 'gembul', gaya: 'mainan', ukuran: 130, lebar: .66, teksY: 190, tanggalY: 2360 },
  { id: 'menara-balok', nama: 'Menara Balok', grup: 'mainan', layout: 'strip4', pola: 'kota', kota: 'balok', radius: 4, slots: [[170, 330, 560, 420], [170, 850, 560, 420], [170, 1370, 560, 420], [170, 1890, 560, 420]],
    warna: [['#9ed8f0', '#ffffff', '#ff6a4f'], ['#ffcf8a', '#ffffff', '#3b8fd6'], ['#ffb8cc', '#ffffff', '#4bb06a']],
    hiasan: [['kelinciastro', 250, 180, 270, -4], ['kudagoyang', 650, 195, 250, 0], ['dino', 790, 1310, 210, 0], ['gasing', 105, 1830, 190, 0], ['robotkaleng', 115, 2500, 270, -3], ['mobilan', 790, 2540, 240, 0]], teks: 'TINGGI!', font: 'gembul', gaya: 'mainan', ukuran: 140, lebar: .5, teksY: 2540, tanggalY: 2690 },
];

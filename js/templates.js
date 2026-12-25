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

// Garis tepi foto bergaya komik, dipakai template lucu
const TEPI = [['#4b332e', 44], ['#ffffff', 30]];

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
  // Karakter
  { id: 'rexybraw', nama: 'Rexybraw', layout: 'strip3', pola: 'lapis', bentuk: 'plakat', tepi: [['#33262b', 74], ['#1fb3ad', 60], ['#ffd24a', 38], ['#d42a4b', 20]], slots: [[150, 105, 600, 560], [150, 825, 600, 560], [150, 1545, 600, 560]], radius: 0, logo: '#178f8a',
    lapis: [[5, 'sinar', 0, '#ffffff'], [3, 'catur', '#33262b', '#ffd24a'], [5, 'bintang', 2, '#ffe76b'], [2.4, 'papan', '#d99a55', '#8f5a34'], [4, 'kotak', 0, '#ffffff'], [5, 'komik', 2, '#ffd24a']],
    warna: [['#5fd6cf', '#ffe76b', '#178f8a'], ['#ffc62e', '#ffe76b', '#d8433a'], ['#a98bf0', '#ffe76b', '#2f63d6']],
    hiasan: [['mahkota', 790, 120, 210, 12], ['rexy-cekrek', 140, 640, 320, -4], ['rexy-joget', 760, 1390, 340, 4], ['#YUHUU!', 170, 1440, 70, -12], ['rexy-lompat', 125, 2110, 330, 0], ['rexy-semangat', 780, 2110, 330, 0]], teks: 'REXYBRAW', font: 'gembul', ukuran: 116, lebar: .5, teksY: 2235 },
  // Dunia penuh karakter. lapis: [tinggi, motif, warna latar, warna motif], angka 0 dan 2 ikut warna bingkai
  { id: 'kotak-mainan', nama: 'Kotak Mainan', layout: 'strip3', pola: 'lapis', bentuk: 'plakat', tepi: [['#33262b', 74], ['#e23b3b', 60], ['#ffd24a', 38], ['#2f63d6', 20]], slots: [[150, 105, 600, 560], [150, 825, 600, 560], [150, 1545, 600, 560]], radius: 0, logo: '#e23b3b',
    lapis: [[2, 'garis', '#c9452f', '#8f5a34'], [5, 'kotak', 0, '#fff6dc'], [3, 'polos', 2, 2], [2.4, 'papan', '#d99a55', '#8f5a34'], [3.4, 'titik', '#ffffff', '#33262b'], [5, 'kotak', 0, '#fff6dc'], [4, 'bintang', 2, '#ffd24a']],
    warna: [['#ffd24a', '#ffe76b', '#2a55c9'], ['#8ed08a', '#ffe76b', '#d8433a'], ['#ff9db5', '#ffe76b', '#5b3fa8']],
    hiasan: [['bintangbesar', 800, 110, 230, 14], ['robot', 130, 640, 290, -6], ['gasing', 780, 700, 240, 10], ['mobilan', 760, 1430, 270, -4], ['balok', 125, 1420, 230, -8], ['beruang', 130, 2160, 270, 0], ['dino', 780, 2140, 270, 0]], teks: 'MAIN YUK', font: 'gembul', ukuran: 128, lebar: .58, teksY: 2235 },
  { id: 'pahlawan-super', nama: 'Pahlawan Super', layout: 'strip3', pola: 'lapis', radius: 14, tepi: [['#33262b', 60], ['#ffffff', 40]], slots: [[150, 105, 600, 560], [150, 825, 600, 560], [150, 1545, 600, 560]], logo: '#e23b3b',
    lapis: [[7, 'sinar', 0, '#ffd24a'], [3, 'kota', '#8fd3f0', '#33426e'], [6, 'komik', '#fff3c4', 2], [3, 'kota', '#ff9d5c', '#4b2f6b'], [6, 'sinar', 2, '#8fd3f0']],
    warna: [['#ffb52e', '#ffe76b', '#2f63d6'], ['#ff7d6b', '#ffe76b', '#7b4bd1'], ['#7ed6a5', '#ffe76b', '#d8433a']],
    hiasan: [['duar', 790, 130, 270, 8], ['#DUAR!', 790, 134, 66, -10], ['jagoan-oren', 135, 660, 330, -6], ['jagoan-shiba', 775, 1400, 330, 6], ['duar', 120, 1470, 230, -8], ['#CIAT!', 120, 1474, 58, -12], ['jagoan-panda', 130, 2130, 330, 0], ['bolt', 795, 2110, 190, 12]], teks: 'TIM JAGOAN', font: 'gembul', ukuran: 120, lebar: .66, teksY: 2235 },
  { id: 'sekolah-sihir', nama: 'Sekolah Sihir', layout: 'strip3', pola: 'lapis', bentuk: 'gerbang', radius: 0, tepi: [['#33262b', 66], ['#ffd24a', 48], ['#7a4a2c', 26]], slots: [[150, 105, 600, 560], [150, 825, 600, 560], [150, 1545, 600, 560]], logo: '#5b3fa8',
    lapis: [[7, 'langit', 0, '#ffe27a'], [4, 'bata', '#8b84ad', '#5d5680'], [5, 'langit', 2, '#ffe9a8'], [3, 'tegak', '#7a2c4c', '#a13d63'], [5, 'bata', '#8b84ad', '#5d5680']],
    warna: [['#2f2a63', '#ffe27a', '#43377f'], ['#15474f', '#ffe27a', '#1f6a6b'], ['#4c1f3d', '#ffe27a', '#7a3560']],
    hiasan: [['bulan', 110, 130, 220, -8], ['tongkatsihir', 800, 130, 210, 0], ['sihir-hitam', 775, 640, 330, 5], ['burunghantu', 125, 700, 260, -4], ['ramuan', 130, 1440, 240, -8], ['kastil', 790, 1420, 260, 0], ['burunghantu', 770, 2150, 260, 0], ['tongkatsihir', 120, 2150, 220, -30]], teks: 'SIHIR!', font: 'gembul', ukuran: 128, lebar: .56, teksY: 2235 },
  { id: 'bajak-laut', nama: 'Bajak Laut', layout: 'story3', pola: 'lapis', radius: 26, tepi: [['#33262b', 60], ['#c98a4a', 44], ['#8f5a34', 14]], slots: [[130, 170, 820, 610], [130, 990, 380, 420], [570, 990, 380, 420]], logo: '#d8433a',
    lapis: [[3, 'garis', '#fff6e0', 2], [5, 'ombak', 0, '#bfe8f5'], [4, 'papan', '#c98a4a', '#8f5a34'], [5, 'ombak', '#2a7fb8', '#5fb4dd']],
    warna: [['#5fc1de', '#ffe76b', '#d8433a'], ['#7ed6b5', '#ffe76b', '#2f63d6'], ['#ffb98a', '#ffe76b', '#7b4bd1']],
    hiasan: [['kapal', 920, 180, 280, 6], ['bajak-beruang', 170, 800, 370, -5], ['bajak-kucing', 890, 840, 330, 5], ['gurita', 540, 1480, 260, 0], ['peti', 165, 1660, 290, -4], ['kepiting', 930, 1690, 240, 6]], teks: 'HARTA KITA', font: 'gembul', ukuran: 124, lebar: .5, teksY: 1700 },
  { id: 'juara-balap', nama: 'Juara Balap', layout: 'strip4', pola: 'lapis', radius: 40, tepi: [['#33262b', 62], ['#ffffff', 46], ['#e23b3b', 22]], slots: [[160, 105, 580, 470], [160, 715, 580, 470], [160, 1325, 580, 470], [160, 1935, 580, 470]], logo: '#e23b3b',
    lapis: [[2, 'catur', '#ffffff', '#33262b'], [5, 'miring', 0, '#ffffff'], [4, 'polos', '#4d5262', 0], [2, 'catur', '#ffffff', '#33262b'], [5, 'zigzag', 2, '#ffd24a'], [4, 'polos', '#4d5262', 0], [2, 'catur', '#ffffff', '#33262b'], [3, 'polos', 0, 0]],
    warna: [['#f0503c', '#ffe76b', '#2f63d6'], ['#2f8fd6', '#ffe76b', '#e8506b'], ['#35a46a', '#ffe76b', '#ff8a3d']],
    hiasan: [['bendera', 800, 130, 240, 8], ['pembalap-panda', 120, 580, 290, -5], ['mobilbalap', 755, 670, 290, 0], ['pembalap-bebek', 780, 1240, 280, 5], ['piala', 115, 1300, 230, -8], ['mobilbalap', 150, 1920, 290, 0], ['bendera', 800, 1900, 220, 8], ['piala', 785, 2520, 230, 6], ['pembalap-panda', 120, 2490, 280, 0]], teks: 'JUARA 1', font: 'gembul', ukuran: 125, lebar: .52, teksY: 2560 },
  { id: 'dasar-laut', nama: 'Dasar Laut', layout: 'grid', pola: 'lapis', bentuk: 'renda', radius: 0, tepi: [['#33262b', 42], ['#ffffff', 28]], slots: [[150, 170, 560, 560], [890, 170, 560, 560], [150, 960, 560, 560], [890, 960, 560, 560]], logo: '#1f6fae',
    lapis: [[3, 'ombak', '#8fdcf0', '#d8f5fb'], [7, 'gelembung', 0, '#bfeefa'], [6, 'gelembung', 2, '#8fdcf0'], [3, 'titik', '#ffe0a0', '#f3c675']],
    warna: [['#3fb4dc', '#ffe76b', '#1f7fb8'], ['#5fcfc0', '#ffe76b', '#2a8f9c'], ['#b49af0', '#ffe76b', '#7b5fd0']],
    hiasan: [['gurita', 800, 840, 400, 0], ['ikan', 180, 850, 280, -6], ['uburubur', 1430, 850, 290, 8], ['kepiting', 200, 1720, 300, -4], ['ikan', 1390, 1690, 280, 10], ['ikan', 800, 130, 210, 0]], teks: 'BLUB BLUB', font: 'gembul', ukuran: 160, lebar: .56, teksY: 1720 },
  { id: 'kerajaan-naga', nama: 'Kerajaan Naga', layout: 'story1', pola: 'lapis', bentuk: 'gerbang', radius: 0, tepi: [['#33262b', 74], ['#ffd24a', 56], ['#e8506b', 24]], slots: [[180, 260, 720, 1080]], logo: '#d8433a',
    lapis: [[9, 'sinar', 0, '#ffffff'], [6, 'bata', 2, '#6d5f94'], [4, 'tegak', '#d8433a', '#b8322c']],
    warna: [['#9ed8f2', '#ffe76b', '#a79bd0'], ['#ffc6d4', '#ffe76b', '#8fb8d8'], ['#ffe09a', '#ffe76b', '#9cc49a']],
    hiasan: [['kastil', 150, 330, 330, -5], ['mahkota', 540, 170, 250, 0], ['kastil', 930, 330, 330, 5], ['naga', 895, 1290, 440, 5], ['raja-kelinci', 175, 1310, 400, -4]], teks: 'YANG MULIA', font: 'gembul', ukuran: 150, lebar: .74, teksY: 1660 },
  { id: 'pesta-monster', nama: 'Pesta Monster', layout: 'polaroid', pola: 'lapis', bentuk: 'plakat', radius: 0, tepi: [['#33262b', 80], ['#7ed67e', 62], ['#ff7fa8', 36], ['#ffd24a', 18]], slots: [[210, 170, 980, 1000]], logo: '#7b4bd1',
    lapis: [[5, 'zigzag', 0, '#ffffff'], [5, 'titik', 2, '#ffd24a'], [4, 'miring', '#5b3fa8', '#7b5fd0']],
    warna: [['#ff9d5c', '#ffe76b', '#4fb7d9'], ['#7ed6a5', '#ffe76b', '#e8506b'], ['#ffd24a', '#ffe76b', '#35a46a']],
    hiasan: [['monsterungu', 190, 1130, 440, -5], ['monsterbulu', 1210, 1130, 450, 5], ['monsterbiru', 1240, 200, 330, 10], ['#GRR!', 170, 190, 120, -14]], teks: 'PESTA MONSTER', font: 'gembul', ukuran: 170, lebar: .8, teksY: 1445 },
  // Teman hewan
  { id: 'geng-kutub', nama: 'Geng Kutub', layout: 'strip3', pola: 'salju', radius: 50, tepi: TEPI, lebar: .44,
    warna: [['#8ecbea', '#1f3f66', '#ffffff'], ['#d8475c', '#ffffff', '#ffffff'], ['#2f7d62', '#ffffff', '#ffffff'], ['#33456e', '#ffffff', '#ffffff']],
    hiasan: [['intip-kutub', 690, 750, 270, 0], ['intip-pinguin', 210, 1430, 260, 0], ['rusa', 135, 2215, 250, 0], ['kutub', 765, 2215, 250, 0]], teks: 'Geng Natal', font: 'gembul', ukuran: 84 },
  { id: 'peluk-rusa', nama: 'Peluk Rusa', layout: 'story1', pola: 'peluk', hewan: 'rusa', radius: 80, tepi: TEPI, slots: [[140, 520, 800, 960]],
    warna: [['#d8475c', '#ffffff', '#f08a94'], ['#2f7d62', '#ffffff', '#5da388'], ['#a9d8ee', '#1f3f66', '#ffffff']],
    hiasan: [['kepala-rusa', 540, 345, 610, 0], ['tangan-rusa', 120, 980, 210, 14], ['tangan-rusa', 960, 980, 210, 166], ['kaki-rusa', 230, 1530, 230, -10], ['kaki-rusa', 850, 1530, 230, 10], ['bow', 540, 1500, 230, 0]], teks: 'Peluk Natal', font: 'gembul', ukuran: 112, teksY: 1730 },
  { id: 'kucing-kompak', nama: 'Kucing Kompak', layout: 'grid', pola: 'tapak', radius: 70, tepi: TEPI, slots: [[90, 230, 680, 640], [830, 230, 680, 640], [90, 1030, 680, 640], [830, 1030, 680, 640]],
    warna: [['#8fc7ea', '#24405f', '#a9d6f2'], ['#ffd873', '#5a3d14', '#ffe59d'], ['#a8d8b0', '#24503a', '#c0e6c6'], ['#f9b8b0', '#6b2f33', '#fccdc6']],
    hiasan: [['intip-oren', 430, 225, 330, 0], ['intip-abu', 1170, 225, 330, 0], ['intip-hitam', 430, 1025, 330, 0], ['intip-belang', 1170, 1025, 330, 0]], teks: 'geng meong', font: 'gembul', ukuran: 110, teksY: 1775 },
  { id: 'kapibara-santai', nama: 'Kapibara Santai', layout: 'strip4', pola: 'ombak', radius: 60, tepi: TEPI, lebar: .46,
    warna: [['#a5dccb', '#23504a', '#e6f8ef'], ['#ffd28a', '#69401a', '#fff0d0'], ['#9fcdf0', '#1f4468', '#e4f3ff']],
    hiasan: [['intip-kapibara', 220, 665, 270, 0], ['intip-kapibara', 680, 1260, 270, 0], ['intip-kapibara', 220, 1855, 270, 0], ['kapibara', 140, 2580, 250, 0], ['bebek', 775, 2590, 210, 0]], teks: 'santai dulu', font: 'gembul', ukuran: 90 },
  { id: 'kodok-hujan', nama: 'Kodok Hujan', layout: 'strip3', pola: 'hujan', radius: 60, tepi: TEPI, lebar: .44,
    warna: [['#cfe9f5', '#2f5a34', '#a4d3ea'], ['#d5ecb8', '#2f5a34', '#b7dc92'], ['#ffe9a8', '#5a4a14', '#ffd968']],
    hiasan: [['intip-kodok', 225, 750, 270, 0], ['intip-kodok', 675, 1430, 270, 0], ['cloud', 760, 90, 250, 6], ['kodok', 140, 2230, 230, 0], ['daunhujan', 770, 2200, 230, 8]], teks: 'krok krok', font: 'gembul', ukuran: 88 },
  { id: 'peluk-shiba', nama: 'Peluk Shiba', layout: 'story1', pola: 'peluk', hewan: 'shiba', radius: 80, tepi: TEPI, slots: [[140, 520, 800, 960]],
    warna: [['#8fc7ea', '#24405f', '#a9d6f2'], ['#a8d8b0', '#24503a', '#c0e6c6'], ['#ffdf8f', '#5a3d14', '#ffeab5']],
    hiasan: [['kepala-shiba', 540, 345, 610, 0], ['tangan-shiba', 120, 980, 210, 14], ['tangan-shiba', 960, 980, 210, 166], ['kaki-shiba', 230, 1530, 230, -10], ['kaki-shiba', 850, 1530, 230, 10], ['tulang', 540, 1520, 220, 0]], teks: 'anak baik', font: 'gembul', ukuran: 116, teksY: 1730 },
  { id: 'roti-sarapan', nama: 'Roti Sarapan', layout: 'grid', pola: 'catur', radius: 0, bentuk: 'roti', tepi: [['#4b332e', 74], ['#c98545', 60], ['#ffedc9', 28]], slots: [[110, 110, 650, 700], [840, 110, 650, 700], [110, 910, 650, 700], [840, 910, 650, 700]],
    warna: [['#fff3d0', '#5a3420', '#ffd873'], ['#eaf5fc', '#24405f', '#a9d6f2'], ['#fdeeea', '#6b2f33', '#f9b8b0'], ['#eef7e6', '#24503a', '#b5dcae']],
    hiasan: [['telur', 800, 860, 300, -8], ['susu', 190, 1770, 260, -8], ['beruang', 1400, 1770, 270, 0]], teks: 'sarapan yuk', font: 'gembul', ukuran: 116, teksY: 1770, lebar: .56 },
  { id: 'dino-rawr', nama: 'Dino Rawr', layout: 'story3', pola: 'awan', radius: 60, tepi: TEPI, slots: [[90, 270, 900, 620], [90, 1040, 430, 480], [560, 1040, 430, 480]], lebar: .5,
    warna: [['#ffd873', '#24503a', '#ffe7a6'], ['#a5dff0', '#1f4a5c', '#dcf4fb'], ['#ffb98f', '#5e2c1b', '#ffd3b8']],
    hiasan: [['intip-dino', 540, 265, 340, 0], ['intip-dino', 305, 1035, 230, 0], ['intip-bebek', 775, 1035, 230, 0], ['dino', 145, 1700, 280, 0], ['telur', 945, 1720, 210, 8]], teks: 'RAWR!', font: 'gembul', ukuran: 150, teksY: 1700 },
  { id: 'bebek-mandi', nama: 'Bebek Mandi', layout: 'strip3', pola: 'ombak', radius: 0, bentuk: 'renda', tepi: [['#4b332e', 36], ['#ffffff', 24]], slots: [[118, 118, 664, 560], [118, 818, 664, 560], [118, 1518, 664, 560]], lebar: .44,
    warna: [['#8fd0ee', '#1f4468', '#ffffff'], ['#ffc9b0', '#6e3324', '#ffffff'], ['#b5e2c4', '#24503a', '#ffffff']],
    hiasan: [['intip-bebek', 690, 785, 250, 0], ['intip-bebek', 210, 1485, 250, 0], ['bebek', 145, 2255, 240, -4], ['bebek', 770, 2275, 200, 6]], teks: 'wek wek!', font: 'gembul', ukuran: 92, teksY: 2235 },
  { id: 'misi-bulan', nama: 'Misi Bulan', layout: 'strip4', pola: 'angkasa', radius: 70, tepi: [['#ffffff', 26]], lebar: .46,
    warna: [['#2c3566', '#ffffff', '#ffe27a'], ['#4a3a7c', '#ffffff', '#ffd0ea'], ['#1f5560', '#ffffff', '#c9f5e4']],
    hiasan: [['intip-hitam', 210, 1260, 250, 0], ['planet', 780, 640, 250, 0], ['roket', 770, 1830, 260, 0], ['astro', 140, 2570, 260, 0], ['planet', 785, 2570, 200, 0], ['star', 100, 90, 150, -12]], teks: 'misi bulan', font: 'gembul', ukuran: 90 },
  { id: 'main-game', nama: 'Main Game', layout: 'story1', pola: 'konsol', radius: 24, slots: [[150, 200, 780, 780]],
    warna: [['#8fd6c4', '#33293f', '#ff7d6b'], ['#ffd873', '#33293f', '#6cb7f0'], ['#b9b2f2', '#33293f', '#ff8fb0'], ['#e9e6ee', '#33293f', '#e8506b']],
    hiasan: [['heart', 185, 1052, 74, 0], ['heart', 270, 1052, 74, 0], ['heart', 355, 1052, 74, 0], ['intip-oren', 800, 985, 230, 0], ['star', 895, 1052, 78, 0]], teks: 'PLAYER 1 & 2', font: 'piksel', ukuran: 100, teksY: 1205 },
  { id: 'beruang', nama: 'Peluk Beruang', layout: 'story1', pola: 'peluk', hewan: 'beruang', radius: 80, tepi: TEPI, slots: [[140, 520, 800, 960]],
    warna: [['#a8d8b0', '#24503a', '#c0e6c6'], ['#f9b8b0', '#6b2f33', '#fccdc6'], ['#8fc7ea', '#24405f', '#a9d6f2']],
    hiasan: [['kepala-beruang', 540, 345, 610, 0], ['tangan-beruang', 120, 980, 210, 14], ['tangan-beruang', 960, 980, 210, 166], ['kaki-beruang', 230, 1530, 230, -10], ['kaki-beruang', 850, 1530, 230, 10], ['heart', 540, 1510, 170, 0]], teks: 'geng gemas', font: 'gembul', ukuran: 116, teksY: 1730 },
];

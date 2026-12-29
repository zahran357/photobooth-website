# Jepretin

Website photobooth gratis. Pilih template, ambil atau upload foto, hias, lalu download PNG.
Tanpa login dan tanpa database. Semua foto diproses di perangkat pengguna.

## Yang sering diubah

| Mau apa | Buka file |
| --- | --- |
| Ganti nama atau tema website | `js/config.js` (nama untuk pratinjau link ada di `index.html`) |
| Ganti logo atau ruangan di belakang Rexy | `img/logo.svg`, `img/ruang.svg` |
| Tambah tema warna website | `js/themes.js` |
| Tambah atau ubah template | `js/templates.js` |
| Karakter dan benda untuk menu stiker | `js/dunia.js` |
| Rexybraw 3D di bagian atas (memakai three.js, lisensi MIT) | `js/rexy.js`, `js/three.min.js` |
| Gambar Rexybraw untuk stiker | `img/rexy-*.png` |
| Karakter lompat, undian, suara, dan daftar ide gaya | `js/hidup.js` |
| Susunan untuk 1 sampai 6 foto | `js/jumlah.js` |
| Pemandangan dan gaya judul template kota | `js/kota.js` |
| Stiker kota | `js/stikerkota.js` |
| Gambar kota dan kampus untuk latar halaman depan | `js/lanskap.js` |
| Gerak latar, kembang api, dan tali lampu | `js/suasana.js` |
| Fitur "Lihat wajahmu di semua template" | `js/wajah.js` |
| Gambar yang muncul saat link dibagikan | `img/pratinjau.jpg` |
| Bingkai dan gaya judul template Gen Z | `js/genz.js` |
| Stiker Gen Z dan stiker kata-kata | `js/stikergenz.js` |
| Latar bagian Gen Z, pilihan mood warna, dan ide caption | `js/pesta.js` |
| Pemandangan template kampus | `js/kampus.js` |
| Mahasiswa, lambang, dan ikon kampus | `js/stikerkampus.js` |
| Stiker mainan dan luar angkasa | `js/stikermainan.js` |
| Fitur stiker buatan sendiri | `js/stikerku.js` |
| Statistik pengunjung dan halaman laporannya | `js/statistik.js`, `js/laporan.js`, `laporan.html` |
| Tambah stiker | `js/stickers.js` |
| Tambah pola latar atau filter | `js/render.js` |
| Efek kamera seperti swirl, tenggelam, dan blink blink | `js/efek.js` |
| Efek muka interaktif, kata-kata ramalan, red flag, dan pilihan | `js/muka.js` |
| Pembaca muka MediaPipe 0.10.14 (Apache 2.0), jalan di perangkat pengunjung | `pustaka/muka/` |

## Mencoba di komputer

Jalankan `python3 -m http.server` di folder ini, lalu buka `http://localhost:8000`.
Kamera hanya jalan di `localhost` atau alamat `https`.

Font memakai lisensi SIL OFL, lihat `fonts/LICENSE-OFL.txt`. Semua stiker digambar khusus untuk proyek ini.

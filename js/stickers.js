// STIKER. Semua digambar sendiri dalam SVG, kotak 200 x 200.
// Tambah stiker: tulis isi SVG-nya di sini, otomatis muncul di menu Stiker.
(function () {
  const star5 = (cx, cy, R, r, n = 5) => Array.from({ length: n * 2 }, (_, i) => {
    const a = -Math.PI / 2 + i * Math.PI / n, q = i % 2 ? r : R;
    return (cx + q * Math.cos(a)).toFixed(1) + ',' + (cy + q * Math.sin(a)).toFixed(1);
  }).join(' ');
  const face = (x, y, s = 1, c = '#3b2130') =>
    `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-16" r="5" fill="${c}"/><circle cx="16" r="5" fill="${c}"/><path d="M-9 8q9 10 18 0" fill="none" stroke="${c}" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="-28" cy="10" rx="8" ry="5" fill="#ff8f9c" opacity=".7"/><ellipse cx="28" cy="10" rx="8" ry="5" fill="#ff8f9c" opacity=".7"/></g>`;
  const arm = Array.from({ length: 6 }, (_, i) => `<path transform="rotate(${i * 60} 100 100)" d="M100 100V22M100 48l-17-15M100 48l17-15M100 72l-13-11M100 72l13-11"/>`).join('');
  const petals = (n, c, rx, ry, d) => Array.from({ length: n }, (_, i) => `<ellipse cx="100" cy="${100 - d}" rx="${rx}" ry="${ry}" fill="${c}" transform="rotate(${i * 360 / n} 100 100)"/>`).join('');

  JP.stickers = {
    // Natal
    tree: `<rect x="86" y="158" width="28" height="30" rx="4" fill="#8a5232"/><path d="M100 26 146 82H124L160 126H134L174 168H26L66 126H40L76 82H54Z" fill="#1f7a56" stroke="#1f7a56" stroke-width="8" stroke-linejoin="round"/><path d="M66 90q34 20 66-2M48 136q52 24 100-4" fill="none" stroke="#f9d77e" stroke-width="6" stroke-linecap="round"/><circle cx="96" cy="70" r="8" fill="#e23b57"/><circle cx="76" cy="116" r="8" fill="#ffd9d6"/><circle cx="122" cy="114" r="8" fill="#e23b57"/><circle cx="60" cy="157" r="8" fill="#e23b57"/><circle cx="104" cy="155" r="8" fill="#f4b23e"/><circle cx="142" cy="156" r="8" fill="#ffd9d6"/><polygon points="${star5(100, 24, 22, 10)}" fill="#f4b23e" stroke="#f4b23e" stroke-width="4" stroke-linejoin="round"/>`,
    bow: `<path d="M92 104 58 184 82 174 96 190 106 112ZM108 104 142 184 118 174 104 190 94 112Z" fill="#a5122f"/><path d="M96 90C70 40 24 38 18 60c-6 24-2 56 10 66 16 12 50-4 68-24ZM104 90c26-50 72-52 78-30 6 24 2 56-10 66-16 12-50-4-68-24Z" fill="#d42a4b"/><path d="M88 92C66 74 48 72 38 78M88 100c-20 8-34 10-46 8M112 92c22-18 40-20 50-14M112 100c20 8 34 10 46 8" fill="none" stroke="#8f0f28" stroke-width="5" stroke-linecap="round"/><rect x="80" y="76" width="40" height="42" rx="13" fill="#e8506b"/>`,
    cane: `<g fill="none" stroke-linecap="round"><path d="M78 180V72a34 34 0 0 1 68 0v14" stroke="#ffdcdc" stroke-width="30"/><path d="M78 180V72a34 34 0 0 1 68 0v14" stroke="#d42a4b" stroke-width="30" stroke-dasharray="17 23" stroke-linecap="butt"/></g><path d="M78 128q-30-26-38-4 0 18 38 12 38 6 38-12-8-22-38 4Z" fill="#1f7a56"/><circle cx="78" cy="131" r="9" fill="#14513c"/>`,
    snowflake: `<g fill="none" stroke="#8cc9e8" stroke-width="10" stroke-linecap="round" stroke-linejoin="round">${arm}</g><circle cx="100" cy="100" r="11" fill="#e8f6fd"/>`,
    snowman: `<circle cx="100" cy="140" r="50" fill="#f3f8fb"/><circle cx="100" cy="76" r="37" fill="#fff"/><path d="M148 122l34-26M52 122 18 100M174 102l2-16" stroke="#8a5232" stroke-width="7" stroke-linecap="round"/><path d="M66 100q34 20 68 0v16q-34 18-68 0Z" fill="#d42a4b"/><path d="M112 114l18 40 15-9-16-36Z" fill="#a5122f"/><rect x="58" y="38" width="84" height="11" rx="5" fill="#2b2f45"/><rect x="72" y="6" width="56" height="38" rx="5" fill="#2b2f45"/><rect x="72" y="28" width="56" height="10" fill="#f4b23e"/><circle cx="87" cy="70" r="5" fill="#2b2f45"/><circle cx="113" cy="70" r="5" fill="#2b2f45"/><path d="M99 77l34 9-34 6Z" fill="#f28a30"/><circle cx="96" cy="138" r="5" fill="#2b2f45"/><circle cx="96" cy="160" r="5" fill="#2b2f45"/>`,
    gift: `<rect x="32" y="86" width="136" height="98" rx="8" fill="#1f7a56"/><rect x="24" y="64" width="152" height="34" rx="8" fill="#2c9a6f"/><rect x="86" y="64" width="28" height="120" fill="#ffd9d6"/><path d="M98 62C70 20 40 18 40 40c0 18 32 24 58 24ZM102 62c28-42 58-44 58-22 0 18-32 24-58 24Z" fill="none" stroke="#ffd9d6" stroke-width="13" stroke-linejoin="round"/>`,
    gingerbread: `<g fill="none" stroke="#b8692f" stroke-width="42" stroke-linecap="round" stroke-linejoin="round"><path d="M40 104H160M100 100v26M100 126 70 170M100 126l30 44"/></g><circle cx="100" cy="56" r="42" fill="#b8692f"/><g fill="none" stroke="#fff3e6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M34 92l7 7-7 7 7 7M166 92l-7 7 7 7-7 7M56 166l10-2 4 10 10-2M144 166l-10-2-4 10-10-2M86 74q14 12 28 0"/></g><circle cx="85" cy="54" r="6" fill="#fff3e6"/><circle cx="115" cy="54" r="6" fill="#fff3e6"/><circle cx="100" cy="106" r="7" fill="#d42a4b"/><circle cx="100" cy="130" r="7" fill="#1f7a56"/>`,
    santahat: `<path d="M32 140C40 60 90 24 130 36c30 10 44 40 46 66l-26-22c6 22 8 40 8 60Z" fill="#d42a4b"/><path d="M150 80c-10-14-24-20-38-20" fill="none" stroke="#a5122f" stroke-width="6" stroke-linecap="round"/><rect x="18" y="130" width="152" height="42" rx="21" fill="#fffaf6"/><circle cx="176" cy="112" r="20" fill="#fffaf6"/>`,
    bauble: `<path d="M100 14a13 13 0 1 1-1 0" fill="none" stroke="#c98a1f" stroke-width="6"/><rect x="82" y="36" width="36" height="22" rx="5" fill="#f4b23e"/><circle cx="100" cy="118" r="66" fill="#d42a4b"/><path d="M36 104q32 20 64 0t64 0v28q-32 20-64 0t-64 0Z" fill="#ffd9d6"/><path d="M56 84q10-18 28-22" stroke="#ff8fa0" stroke-width="8" stroke-linecap="round" fill="none"/>`,
    holly: `<path d="M98 104C80 110 74 90 60 98 56 78 40 82 24 66 48 60 44 44 66 52 74 40 88 48 88 62c14 6 14 24 10 42ZM102 104c18 6 24-14 38-6 4-20 20-16 36-32-24-6-20-22-42-14-8-12-22-4-22 10-14 6-14 24-10 42Z" fill="#1f7a56"/><path d="M36 68 94 100M164 68l-58 32" stroke="#14513c" stroke-width="4"/><circle cx="80" cy="120" r="20" fill="#d42a4b"/><circle cx="120" cy="120" r="20" fill="#c21f3f"/><circle cx="100" cy="146" r="20" fill="#e8506b"/><circle cx="74" cy="114" r="5" fill="#ffd9d6"/>`,
    bell: `<path d="M100 30c36 0 44 34 46 66 2 26 12 36 24 48H30c12-12 22-22 24-48 2-32 10-66 46-66Z" fill="#f4b23e"/><rect x="24" y="138" width="152" height="18" rx="9" fill="#d9912a"/><circle cx="100" cy="166" r="15" fill="#a86414"/><path d="M76 62q-8 16-8 40" stroke="#fde2a4" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M100 34C78 2 46 12 54 26c6 12 28 14 46 8 18 6 40 4 46-8 8-14-24-24-46 8Z" fill="#d42a4b"/>`,
    // Umum
    heart: `<path d="M100 172C28 122 18 86 24 62c10-36 58-38 76-4 18-34 66-32 76 4 6 24-4 60-76 110Z" fill="#f0436b"/><path d="M46 74q4-18 22-20" stroke="#ffc2d0" stroke-width="9" stroke-linecap="round" fill="none"/>`,
    star: `<polygon points="${star5(100, 106, 78, 40)}" fill="#f9c440" stroke="#f9c440" stroke-width="18" stroke-linejoin="round"/>${face(100, 104, .9)}`,
    sparkle: `<path d="M100 10C108 74 126 92 190 100 126 108 108 126 100 190 92 126 74 108 10 100 74 92 92 74 100 10Z" fill="#b9a4ff"/><path d="M100 52C104 86 114 96 148 100 114 104 104 114 100 148 96 114 86 104 52 100 86 96 96 86 100 52Z" fill="#f1ecff"/>`,
    smiley: `<circle cx="100" cy="100" r="80" fill="#ffd84d"/><ellipse cx="74" cy="80" rx="9" ry="16" fill="#2b2530"/><ellipse cx="126" cy="80" rx="9" ry="16" fill="#2b2530"/><path d="M54 114q46 56 92 0" fill="none" stroke="#2b2530" stroke-width="9" stroke-linecap="round"/>`,
    flower: `${petals(6, '#ff9ec1', 27, 36, 46)}<circle cx="100" cy="100" r="28" fill="#ffd84d"/>`,
    daisy: `${petals(10, '#ffffff', 15, 38, 48)}<circle cx="100" cy="100" r="25" fill="#f4b23e"/>`,
    butterfly: `<path d="M98 100C70 34 18 26 18 62c0 30 34 42 80 42ZM102 100c28-66 80-74 80-38 0 30-34 42-80 42Z" fill="#6cb7ff"/><path d="M98 102C54 100 32 126 44 152c14 26 48 0 54-46ZM102 102c44-2 66 24 54 50-14 26-48 0-54-46Z" fill="#b9a4ff"/><circle cx="50" cy="66" r="12" fill="#fff"/><circle cx="150" cy="66" r="12" fill="#fff"/><path d="M100 72v72M100 74 84 46M100 74l16-28" stroke="#3b2a5e" stroke-width="8" stroke-linecap="round"/>`,
    disc: `<circle cx="100" cy="100" r="82" fill="#cfd6ee"/><path d="M100 100 34 52a82 82 0 0 1 44-31ZM100 100l66 48a82 82 0 0 1-44 31Z" fill="#ffb7dc"/><path d="M100 100 78 21a82 82 0 0 1 40-1ZM100 100l22 79a82 82 0 0 1-40 1Z" fill="#a5e6f5"/><circle cx="100" cy="100" r="28" fill="#eef1fb" stroke="#aab4d6" stroke-width="5"/><circle cx="100" cy="100" r="11" fill="#7f8bb5"/>`,
    bolt: `<path d="M118 14 42 112h46L74 186l84-104h-50Z" fill="#f9c440" stroke="#f9c440" stroke-width="10" stroke-linejoin="round"/>`,
    strawberry: `<path d="M100 184C44 160 22 108 36 76c12-26 40-26 64-18 24-8 52-8 64 18 14 32-8 84-64 108Z" fill="#ee3f55"/><path d="M100 62C82 84 66 80 56 66 48 60 60 50 74 50L88 46 92 22h14l4 24 16 4c14 0 26 10 18 16-10 14-26 18-44-4Z" fill="#3f9b55"/><g fill="#ffe3a0"><ellipse cx="66" cy="102" rx="4" ry="7"/><ellipse cx="100" cy="96" rx="4" ry="7"/><ellipse cx="134" cy="102" rx="4" ry="7"/><ellipse cx="82" cy="126" rx="4" ry="7"/><ellipse cx="118" cy="126" rx="4" ry="7"/><ellipse cx="100" cy="152" rx="4" ry="7"/></g>`,
    cherry: `<path d="M64 126Q78 62 128 26 134 78 142 122" fill="none" stroke="#3f7a3f" stroke-width="8" stroke-linecap="round"/><path d="M128 28q34-14 52 12-30 18-52-12Z" fill="#58a55c"/><circle cx="60" cy="146" r="35" fill="#d92341"/><circle cx="142" cy="146" r="35" fill="#ee3f55"/><path d="M40 138q4-12 14-14M122 138q4-12 14-14" stroke="#ffc2d0" stroke-width="7" stroke-linecap="round" fill="none"/>`,
    bear: `<circle cx="46" cy="56" r="28" fill="#a86f43"/><circle cx="154" cy="56" r="28" fill="#a86f43"/><circle cx="46" cy="56" r="14" fill="#f2c9a1"/><circle cx="154" cy="56" r="14" fill="#f2c9a1"/><ellipse cx="100" cy="110" rx="78" ry="70" fill="#b98052"/><ellipse cx="100" cy="132" rx="34" ry="26" fill="#f6dcc0"/><circle cx="66" cy="100" r="7" fill="#3b2130"/><circle cx="134" cy="100" r="7" fill="#3b2130"/><ellipse cx="100" cy="120" rx="11" ry="8" fill="#3b2130"/><path d="M88 138q12 10 24 0" fill="none" stroke="#3b2130" stroke-width="5" stroke-linecap="round"/><ellipse cx="46" cy="124" rx="12" ry="8" fill="#ff9d9d" opacity=".7"/><ellipse cx="154" cy="124" rx="12" ry="8" fill="#ff9d9d" opacity=".7"/>`,
    cat: `<path d="M34 24 84 52H116L166 24 176 104a76 68 0 0 1-152 0Z" fill="#5b5566" stroke="#5b5566" stroke-width="8" stroke-linejoin="round"/><path d="M44 44l22 14-18 16ZM156 44l-22 14 18 16Z" fill="#ffb3c4"/>${face(100, 108, 1.45, '#fff8f5')}<path d="M6 108l30 5M8 136l30-6M194 108l-30 5M192 136l-30-6" stroke="#5b5566" stroke-width="5" stroke-linecap="round"/>`,
    cloud: `<path d="M52 158a36 36 0 0 1-4-72 50 50 0 0 1 94-14 43 43 0 0 1 8 86Z" fill="#d8ecfb"/>${face(98, 112, 1)}`,
    balloon: `<path d="M100 146q-16 24 4 44" stroke="#7b6a86" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="100" cy="76" rx="56" ry="66" fill="#ff7e6b"/><path d="M90 150l10-12 10 12Z" fill="#e35d4b"/><path d="M66 62q6-24 24-28" stroke="#ffd2ca" stroke-width="9" stroke-linecap="round" fill="none"/>`,
    cake: `<rect x="94" y="30" width="12" height="42" rx="4" fill="#7ccfe0"/><path d="M100 4q14 16 0 26-14-10 0-26Z" fill="#f9a13c"/><rect x="48" y="70" width="104" height="54" rx="10" fill="#ffc7d6"/><rect x="24" y="116" width="152" height="62" rx="10" fill="#f7a1ba"/><path d="M48 82q0-14 12-14h80q12 0 12 14c0 20-16 20-20 4-4 22-22 22-26 2-4 22-26 22-28 0-6 16-30 14-30-6ZM24 128q0-14 12-14h128q12 0 12 14c0 22-22 22-26 4-4 24-28 24-32 2-4 22-32 22-36 0-4 22-28 20-30-4-4 20-28 20-28-2Z" fill="#fffaf0"/><rect x="14" y="174" width="172" height="12" rx="6" fill="#7ccfe0"/>`,
    partyhat: `<path d="M100 28 162 170q-62 22-124 0Z" fill="#6a5be0"/><path d="M84 66q20 12 34 2l10 24q-28 16-56 0ZM60 120q42 20 82 0l10 24q-52 22-102 0Z" fill="#ffd84d"/><circle cx="100" cy="28" r="18" fill="#ff7e6b"/>`,
    gradcap: `<path d="M52 98v44q48 32 96 0V98Z" fill="#1c2747"/><path d="M100 40 192 84 100 130 8 84Z" fill="#2b3a67"/><path d="M100 84 164 98V142" fill="none" stroke="#f4b23e" stroke-width="7" stroke-linecap="round"/><path d="M156 140h16l6 36h-28Z" fill="#f4b23e"/><circle cx="100" cy="84" r="7" fill="#f4b23e"/>`,
    diploma: `<g transform="rotate(-18 100 100)"><rect x="18" y="70" width="164" height="60" rx="10" fill="#fbf0d5"/><ellipse cx="182" cy="100" rx="13" ry="30" fill="#e4cf9f"/><ellipse cx="182" cy="100" rx="6" ry="15" fill="#fbf0d5"/><path d="M88 128 78 172l18-8 12 14 6-50Z" fill="#a5122f"/><rect x="82" y="68" width="30" height="64" fill="#d42a4b"/></g>`,
    laurel: `<g fill="#c99a35">${[0, 1, 2, 3, 4, 5].map(i => { const a = 100 + i * 27, r = a * Math.PI / 180, x = 72 * Math.cos(r), y = 72 * Math.sin(r); return [-1, 1].map(s => `<ellipse cx="${(100 - s * x).toFixed(1)}" cy="${(100 + y).toFixed(1)}" rx="11" ry="23" transform="rotate(${s * -(a - 150)} ${(100 - s * x).toFixed(1)} ${(100 + y).toFixed(1)})"/>`).join(''); }).join('')}</g><polygon points="${star5(100, 98, 30, 13)}" fill="#f4b23e"/>`,
    shades: `<path d="M12 74h176" stroke="#1d1a26" stroke-width="13" stroke-linecap="round"/><path d="M18 74h74q2 56-36 56T18 74ZM108 74h74q0 56-38 56t-36-56Z" fill="#1d1a26"/><path d="M34 88l22 28M124 88l22 28" stroke="#6f6a86" stroke-width="8" stroke-linecap="round"/>`,
  };
  // Stiker khusus hiasan bingkai, tidak tampil di menu
  JP.stickerHidden = [];

  // Stiker berupa file gambar (isinya alamat file) dipakai langsung, sisanya gambar SVG
  JP.stickerURL = id => /^(img\/|data:)/.test(JP.stickers[id]) ? JP.stickers[id] : 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="480" viewBox="0 0 200 200">${JP.stickers[id]}</svg>`);
  const imgs = {}, cut = {};
  JP.loadStickers = () => Promise.all(Object.keys(JP.stickers).map(id => new Promise((ok, no) => {
    const im = new Image();
    im.onload = () => { imgs[id] = im; ok(); };
    im.onerror = () => no(new Error('Stiker gagal dimuat: ' + id));
    im.src = JP.stickerURL(id);
  })));
  // Mendaftarkan stiker buatan pengguna
  JP.daftarStiker = (id, url) => new Promise((ok, no) => { const im = new Image(); im.onload = () => { imgs[id] = im; JP.stickers[id] = url; JP.stickerHidden.push(id); ok(); }; im.onerror = no; im.src = url; });
  JP.stickerImg = id => imgs[id];
  // Versi dengan pinggiran putih seperti stiker sungguhan
  JP.stickerCut = id => {
    if (cut[id]) return cut[id];
    const S = 520, m = 22, w = 13, c = document.createElement('canvas'), t = document.createElement('canvas');
    c.width = c.height = t.width = t.height = S;
    const x = c.getContext('2d'), y = t.getContext('2d');
    y.drawImage(imgs[id], m, m, S - 2 * m, S - 2 * m);
    y.globalCompositeOperation = 'source-in'; y.fillStyle = '#fff'; y.fillRect(0, 0, S, S);
    for (let i = 0; i < 28; i++) { const a = i * Math.PI / 14; x.drawImage(t, Math.cos(a) * w, Math.sin(a) * w); }
    x.drawImage(imgs[id], m, m, S - 2 * m, S - 2 * m);
    return (cut[id] = c);
  };
})();

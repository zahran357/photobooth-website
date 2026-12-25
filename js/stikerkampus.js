// STIKER KAMPUS. Mahasiswa berjaket almamater dan benda di kampus, tanpa logo kampus. Kotak 200 x 200.
(function () {
  const G = '#2a2030', a = (isi, l = 5) => `<g stroke="${G}" stroke-width="${l}" stroke-linejoin="round" stroke-linecap="round">${isi}</g>`;
  const anggota = (d, k, l = 19) => `<path d="${d}" fill="none" stroke="${G}" stroke-width="${l + 10}"/><path d="${d}" fill="none" stroke="${k}" stroke-width="${l}"/>`;
  const RAMBUT = {
    pendek: k => ['', `<path d="M64 60q-8-46 36-48 44 2 36 48-6-18-16-24-24 8-44 0-8 6-12 24z" fill="${k}"/>`],
    ikal: k => [`<path d="M58 66q-14-16 0-28 0-20 20-22 12-14 30-6 20-4 26 14 16 8 10 24 8 10-2 20z" fill="${k}"/>`, `<path d="M66 52q4-22 34-22t34 22q-10-8-20-6-8-8-16-2-10-6-16 2-8-2-16 6z" fill="${k}"/>`],
    panjang: k => [`<path d="M60 50Q40 120 58 134h84q18-14-2-84z" fill="${k}"/>`, `<path d="M64 60q-6-46 36-48 42 2 36 48-8-22-32-28-14 20-40 28z" fill="${k}"/>`],
    kuncir: k => [`<path d="M132 34q44-2 40 48 0 20-14 26 2-30-26-46z" fill="${k}"/>`, `<path d="M64 62q-6-48 36-50 42 2 36 50-4-16-12-22-26 14-46 4-10 6-14 18z" fill="${k}"/><path d="M130 30l10 14" stroke="#ff6f8f" stroke-width="9"/>`],
    hijab: k => [`<path d="M56 60Q44 128 62 134h76q18-6 6-74z" fill="${k}"/>`, `<path d="M58 96Q46 10 100 8q54 2 42 88-10 20-42 22-32-2-42-22zM100 30q-30 0-29 32 2 28 29 30 27-2 29-30 1-32-29-32z" fill="${k}" fill-rule="evenodd"/>`],
  };
  const POSE = {
    lambai: [['M70 112L42 130 50 158', 50, 160], ['M130 112L160 88 158 50', 158, 46]],
    buku: [['M70 112L48 136 92 146', 94, 146], ['M130 112L152 136 108 146', 106, 146]],
    pinggang: [['M70 112L44 132 72 150', 72, 150], ['M130 112L156 132 128 150', 128, 150]],
    damai: [['M70 112L40 106 44 70', 44, 66], ['M130 112L156 134 150 160', 150, 162]],
  };
  const anak = (jaket, rambut, warnaRambut, kulit, pose, celana = '#3d4663') => {
    const [belakang, depan] = RAMBUT[rambut](warnaRambut), [kiri, kanan] = POSE[pose];
    return a(`${belakang}${anggota('M88 156V182', celana, 20)}${anggota('M112 156V182', celana, 20)}<path d="M72 184h24v11H66q-2-9 6-11zM104 184h24q8 2 6 11h-30z" fill="#fff"/>
      <path d="M66 104q34-16 68 0l6 62H60z" fill="${jaket}"/><path d="M86 98l14 40 14-40q-14-6-28 0z" fill="#fff"/><path d="M86 98l-10 14 24 32 24-32-10-14" fill="none"/><path d="M100 144v22" stroke-width="4"/><path d="M112 128h14v14h-14z" fill="#fff" fill-opacity=".35" stroke-width="3"/>
      ${anggota(kiri[0], jaket)}<circle cx="${kiri[1]}" cy="${kiri[2]}" r="10" fill="${kulit}"/>${anggota(kanan[0], jaket)}${pose === 'buku' ? '<path d="M78 126h46v36H78z" fill="#ff7d5f"/><path d="M88 126v36" stroke-width="4"/>' : ''}<circle cx="${kiri[1]}" cy="${kiri[2]}" r="10" fill="${kulit}"/><circle cx="${kanan[1]}" cy="${kanan[2]}" r="10" fill="${kulit}"/>${pose === 'damai' ? `<path d="M39 60L31 42M48 58l5-20" stroke-width="13"/><path d="M39 60L31 42M48 58l5-20" stroke="${kulit}" stroke-width="6"/>` : ''}
      <path d="M66 58q0-34 34-34t34 34q0 40-34 42-34-2-34-42z" fill="${kulit}"/>${depan}<g fill="${G}" stroke="none"><circle cx="86" cy="66" r="5.5"/><circle cx="114" cy="66" r="5.5"/></g><path d="M92 79q8 8 16 0" fill="none" stroke-width="4"/><g fill="#ff7f8a" opacity=".65" stroke="none"><ellipse cx="77" cy="77" rx="6" ry="4"/><ellipse cx="123" cy="77" rx="6" ry="4"/></g>`);
  };
  const H = '#2f2430', C = '#6b3d2a';
  const roda = (x, y, r = 17) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2f2b36"/><circle cx="${x}" cy="${y}" r="${r * .45}" fill="#d9dce3" stroke-width="4"/>`;
  const gigi = (n, R, r, lebar, k) => `${Array.from({ length: n }, (_, i) => `<path transform="rotate(${i * 360 / n} 100 100)" d="M${100 - lebar} ${100 - r}L${100 - lebar * .7} ${100 - R}h${lebar * 1.4}l${lebar * .3} ${R - r}z" fill="${k}"/>`).join('')}<circle cx="100" cy="100" r="${r + 1}" fill="${k}"/>`;
  const kampus = {
    'mhs-kuning': anak('#ffcf1f', 'pendek', H, '#e8b088', 'lambai'), 'mhs-kuning2': anak('#ffcf1f', 'hijab', '#f3e3cf', '#f0c3a0', 'buku', '#5b4a7a'),
    'mhs-cokelat': anak('#c2a678', 'ikal', C, '#d99a6c', 'damai'), 'mhs-cokelat2': anak('#c2a678', 'panjang', H, '#f3c8a6', 'buku'),
    'mhs-biru': anak('#25407f', 'pendek', C, '#eab58e', 'damai'), 'mhs-biru2': anak('#25407f', 'kuncir', H, '#d99a6c', 'lambai'), 'mhs-biru3': anak('#25407f', 'hijab', '#9fd0e8', '#f0c3a0', 'pinggang', '#6b4a5a'),
    'mhs-hijau': anak('#2f8f5a', 'ikal', H, '#c98a5e', 'lambai'), 'mhs-hijau2': anak('#2f8f5a', 'hijab', '#ffd6df', '#f0c3a0', 'buku', '#5b4a7a'),
    'mhs-kobalt': anak('#1f5fd0', 'pendek', H, '#d99a6c', 'pinggang'), 'mhs-kobalt2': anak('#1f5fd0', 'panjang', C, '#f3c8a6', 'damai'),
    bikun: a(`<path d="M12 62q0-16 16-16h140q18 0 22 40v52H12z" fill="#ffcf1f"/><path d="M12 112h178v14H12z" fill="#2f6fc4"/><path d="M24 60h32v34H24zM64 60h32v34H64zM104 60h32v34h-32z" fill="#cdeffa"/><path d="M146 58h20q12 2 16 34v40h-36z" fill="#cdeffa"/><path d="M146 94h38" stroke-width="4"/><circle cx="40" cy="80" r="9" fill="#f0c3a0" stroke-width="4"/><circle cx="80" cy="80" r="9" fill="#d99a6c" stroke-width="4"/><circle cx="120" cy="80" r="9" fill="#e8b088" stroke-width="4"/><path d="M182 116h10v10h-10z" fill="#fff8d8" stroke-width="4"/>${roda(50, 142, 19)}${roda(150, 142, 19)}`),
    sepeda: a('<circle cx="46" cy="136" r="34" fill="none" stroke-width="9"/><circle cx="154" cy="136" r="34" fill="none" stroke-width="9"/><g stroke-width="15" fill="none"><path d="M46 136L78 84h54L98 136zM78 84l20 52M132 84l22 52M132 84l-6-28h22M70 66h24M78 84l-4-18"/></g><g stroke="#3fb58a" stroke-width="7" fill="none"><path d="M46 136L78 84h54L98 136zM78 84l20 52M132 84l22 52M132 84l-6-28"/></g><path d="M62 60h36l-8 12H66z" fill="#7a4a2a"/><path d="M138 64h36l-6 30h-24z" fill="#e8b277"/><path d="M144 62q6-18 14-2 10-14 12 2" fill="#ff7f9f"/><circle cx="98" cy="136" r="9" fill="#ffd24a"/>'),
    topitoga: a('<path d="M54 98v42q46 30 92 0V98z" fill="#33304a"/><path d="M100 46L188 88l-88 42L12 88z" fill="#45406a"/><path d="M100 88l62 18v40" fill="none" stroke="#ffc62e" stroke-width="7"/><path d="M152 144h20l4 30h-28z" fill="#ffc62e"/><circle cx="100" cy="88" r="7" fill="#ffc62e"/>'),
    tumpukbuku: a('<path d="M22 146h150v34H22q-10-17 0-34z" fill="#3b8fd6"/><path d="M30 152h142v22H30z" fill="#fff"/><path d="M40 108h140v36H40q-10-18 0-36z" fill="#ff6a4f"/><path d="M48 115h132v22H48z" fill="#fff"/><path d="M28 74h132v32H28q-10-16 0-32z" fill="#ffc62e"/><path d="M36 80h124v20H36z" fill="#fff"/><path d="M104 30q26-8 30 16 0 24-26 28-26-2-28-26 2-22 24-18z" fill="#e8403f"/><path d="M106 32q0-16 10-22" fill="none"/><path d="M112 20q18-14 26 0-14 10-26 0z" fill="#5fb85a"/>'),
    gir: a(gigi(10, 88, 66, 17, '#ffb52e') + '<circle cx="100" cy="100" r="44" fill="#fff3d0"/><circle cx="100" cy="100" r="18" fill="#2f86d6"/><path d="M100 82V58M100 118v24M82 100H58M118 100h24" stroke-width="9"/>'),
    tunas: a('<path d="M50 130h100l-14 60H64z" fill="#d9743f"/><path d="M42 116h116v22H42z" fill="#e88a52"/><path d="M100 116Q96 80 100 50" fill="none" stroke-width="16"/><path d="M100 116Q96 80 100 50" fill="none" stroke="#4fae55" stroke-width="7"/><path d="M100 74Q50 80 34 32q58-8 66 42zM100 58q4-46 62-44-4 50-62 44z" fill="#7ed05a"/>'),
    payung: a('<path d="M100 28v134q0 24 22 24 18 0 18-18" fill="none" stroke-width="16"/><path d="M100 28v134q0 24 22 24 18 0 18-18" fill="none" stroke="#c98a4a" stroke-width="7"/><path d="M12 108Q20 24 100 22t88 86q-14-14-30 0-14-14-29 0-14-14-29 0-14-14-29 0-14-14-29 0-16-14-30 0z" fill="#ff6a6a"/><path d="M71 108Q72 50 100 22q28 28 29 86-14-14-29 0-14-14-29 0z" fill="#fff0d0"/>'),
    pesawatkertas: a('<path d="M12 96L188 20 128 168 92 122z" fill="#fff"/><path d="M188 20L92 122l-4 50 26-26z" fill="#cfe0f2"/><path d="M12 96L188 20 78 110z" fill="#eaf3fc"/>'),
  };
  JP.stickers = { ...kampus, ...JP.stickers };
})();

// EFEK KAMERA. Swirl, tenggelam, kamera jadul, blink blink, dan lainnya. Dihitung kartu grafis (WebGL) di perangkat pengunjung,
// jadi bisa tampil langsung di kamera. Rumus yang sama dipakai untuk foto akhir, supaya hasilnya sama dengan yang terlihat.
//
// Menambah efek: tambah satu baris di DAFTAR. nama: tulisan tombolnya, k: kekuatan awal (0 sampai 1), gerak: true kalau bergerak di kamera,
// titik: true kalau pusatnya bisa dipindah, isi: rumusnya. Yang bisa dipakai di dalam rumus:
//   p      posisi dari pusat efek, sisi pendek foto panjangnya 1, y ke bawah
//   k, t   kekuatan dan waktu
//   F(p)   warna foto di titik p, B(p) warna foto yang sudah diburamkan
(function () {
  const UMUM = `
    precision highp float; varying vec2 v; uniform sampler2D foto, buram; uniform vec2 C, R; uniform float k, t, balik; uniform vec4 A[4], E[4], G[4];
    vec2 ke(vec2 p){ vec2 u = p / R + C; u = 1. - abs(1. - mod(u, 2.)); if (balik > .5) u.x = 1. - u.x; return u; }
    vec3 F(vec2 p){ return texture2D(foto, ke(p)).rgb; }
    vec3 B(vec2 p){ vec2 e = vec2(.018, 0.); return (texture2D(buram, ke(p + e.xy)).rgb + texture2D(buram, ke(p - e.xy)).rgb + texture2D(buram, ke(p + e.yx)).rgb + texture2D(buram, ke(p - e.yx)).rgb) * .25; }
    float acak(vec2 a){ return fract(sin(dot(a, vec2(12.9898, 78.233))) * 43758.5453); }
    float terang(vec3 c){ return dot(c, vec3(.3, .59, .11)); }
    mat2 putar(float a){ float s = sin(a), c = cos(a); return mat2(c, -s, s, c); }
    float bintik(vec2 p){ return acak(floor(p * 620.) + floor(t * 12.)) - .5; }
    float halus(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(acak(i), acak(i + vec2(1, 0)), f.x), mix(acak(i + vec2(0, 1)), acak(i + vec2(1, 1)), f.x), f.y); }
    vec3 jenuh(vec3 c, float n){ return mix(vec3(terang(c)), c, n); }
    // Warna film lama: hitamnya memudar, warnanya menghangat, pinggirnya gelap, ada kebocoran cahaya, debu, dan goresan
    vec3 film(vec2 p, float n){
      float r = length(p); vec2 g = p * .006 * r * n; vec3 c = vec3(F(p + g).r, F(p).g, F(p - g).b); c = mix(c, B(p), .1 * n);
      vec3 w = jenuh(c, .74) * vec3(1.03, .9, .8) + vec3(.1, .055, .06); w = mix(w, w * w * (3. - 2. * w), .35); c = mix(c, w, n);
      float bocor = smoothstep(.6, .0, length((p - vec2(.47, -.3)) * vec2(1.7, .7)) + .1 * halus(p * 3.)) + .6 * smoothstep(.42, .0, length((p - vec2(-.44, .5)) * vec2(1.3, .8)));
      c = 1. - (1. - c) * (1. - bocor * vec3(1., .3, .08) * .95 * n);
      c *= 1. - .62 * n * smoothstep(.32, .84, r);
      vec2 s = p * 17., i = floor(s); float a = acak(i + 3.); if (a > .93) c += .5 * n * smoothstep(.09, .02, length(fract(s) - vec2(acak(i + 7.), acak(i + 9.)) * .8 - .1));
      vec2 h = vec2(p.x * 9., floor(p.y * 1.4 + 2.)); if (acak(floor(h) + 21.) > .8) c += .22 * n * smoothstep(.016, .004, abs(fract(h.x) - .5 - .03 * sin(p.y * 5.)));
      return c + bintik(p) * .13 * n;
    }
    // Kelip bintang di bagian foto yang terang. n: kekuatan, w: warna dasarnya
    vec3 kelip(vec2 p, float n, vec3 w){
      vec3 h = vec3(0.);
      for (int l = 0; l < 2; l++) { float z = l == 0 ? 4.6 : 9.5; vec2 s = p * z + float(l) * 7.3, i0 = floor(s);
        for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) {
          vec2 i = i0 + vec2(x, y), a = i + .2 + .6 * vec2(acak(i + 1.7), acak(i + 5.1)); float q = terang(F((a - float(l) * 7.3) / z)), e = acak(i + 11.);
          if (e > .1 + .5 * n * smoothstep(.35, .85, q) + .12 * n) continue;
          float u = (.5 + .5 * acak(i + 2.3)) * (.75 + .25 * sin(t * (2.5 + 4. * e) + e * 40.)) * (.55 + .45 * smoothstep(.3, .8, q)) * (.6 + .5 * n); vec2 d = abs(s - a) / u;
          float j = d.x + d.y, sinar = .012 / (d.x * d.y * 26. + .012 + j * j * .55), inti = smoothstep(.17, .0, length(d));
          float b = (sinar * .9 + inti + .13 * smoothstep(.55, 0., length(d))) * smoothstep(1., .55, max(d.x, d.y));
          h += b * mix(w, .6 + .4 * cos(6.28 * (e * 6. + vec3(0., .33, .67))), .3);
        } }
      return h;
    }`;

  const DAFTAR = {
    swirl: { nama: 'Swirl', k: .5, titik: true, isi: `
      float r = length(p), a = max(0., 1. - r / .5); return F(putar(8. * k * a * a) * p);` },
    tenggelam: { nama: 'Tenggelam', k: .6, titik: true, gerak: true, isi: `
      float y0 = mix(.46, -.66, k), d = p.y - y0 - .014 * sin(p.x * 13. + t * 2.) - .008 * sin(p.x * 29. - t * 3.);
      if (d < 0.) { vec3 c = F(p); return mix(c, c * vec3(.86, 1.02, 1.08) + .03, smoothstep(-.25, 0., d)); }
      vec2 q = p; q.x += .017 * sin(p.y * 21. + t * 2.1) + .008 * sin(p.y * 46. - t * 1.6); q.y += .012 * sin(p.x * 17. + t * 1.5); q *= .95;
      vec3 c = mix(F(q), B(q), .12); float s = smoothstep(0., 1.05, d); c = mix(c * vec3(.5, .97, 1.12), vec3(.0, .26, .44), .2 + .42 * s);
      vec2 u = p * 5.; float a = 0.; for (int i = 0; i < 3; i++) { u = putar(1.1) * u * 1.25 + vec2(t * .35, 2.); u += .75 * vec2(sin(u.y * 1.3 + t), cos(u.x * 1.2 - t * .8)); a += pow(1. - abs(sin(u.x) * cos(u.y * .9)), 5.) * .5; }
      c += vec3(.55, .95, 1.) * a * a * .3 * (1. - s * .8); c += vec3(.35, .75, .85) * .3 * (1. - s) * smoothstep(.55, .95, halus(vec2(p.x * 5. + p.y * 1.6 + t * .15, 1.)));
      for (int l = 0; l < 2; l++) { float z = l == 0 ? 6. : 12.; vec2 g = vec2(p.x, p.y + t * (.09 + .05 * float(l))) * z, i = floor(g); float e = acak(i + 4. + float(l) * 9.); if (e < .27) { vec2 o = fract(g) - .3 - .4 * vec2(acak(i + 2.), acak(i + 6.)); o.x += .05 * sin(t * 2. + e * 50.); float r = length(o), m = .07 + .45 * e; c += .5 * smoothstep(.035, 0., abs(r - m)) + .1 * step(r, m) + .8 * smoothstep(.05, 0., length(o + m * .4)); } }
      return c + .75 * smoothstep(.013, .0, d) + .22 * smoothstep(.07, .0, d);` },
    jadul: { nama: 'Kamera jadul', k: .75, isi: `return film(p, .25 + k);` },
    blinkjadul: { nama: 'Blink vintage', k: .6, gerak: true, isi: `
      vec3 c = film(p, .35 + .5 * k); c = mix(c, c * vec3(1.06, .97, 1.02) + vec3(.05, .01, .04), k); vec3 b = B(p); c = 1. - (1. - c) * (1. - b * b * .3 * k); return c + kelip(p, .35 + k, vec3(1., .93, .74));` },
    blink: { nama: 'Blink blink', k: .6, gerak: true, isi: `
      vec3 b = B(p), c = 1. - (1. - F(p)) * (1. - b * b * .45 * k); c = c * vec3(1.02, .98, 1.04) + vec3(.03, .0, .035) * k; return c + kelip(p, .35 + k, vec3(1.));` },
    fisheye: { nama: 'Fisheye', k: .7, isi: `
      float r = length(p) / .5; vec2 q = p * mix(1., .4 + .52 * r * r, k); float e = .003 + .008 * k * r; vec3 c = vec3(F(q * (1. + e)).r, F(q).g, F(q * (1. - e)).b);
      return c * (1. - .35 * k * smoothstep(.55, 1.1, r)) * (1. - k * smoothstep(1.1, 1.17, r) / max(k, .01));` },
    sekalipakai: { nama: 'Flash film', k: .6, isi: `
      float r = length(p); vec3 c = F(p); c = mix(c, B(p), .08); c = pow(c, vec3(1. + .25 * k)); c *= mix(1., mix(1.55, .4, smoothstep(.1, .78, r)), k); float l = terang(c);
      c += k * mix(vec3(-.02, .05, .07), vec3(.0, .015, .03), smoothstep(.1, .8, l)); c = mix(c, c * c * (3. - 2. * c), .3 * k); return jenuh(c, 1. - .22 * k) + bintik(p) * .13 * k;` },
    gembul: { nama: 'Muka gembul', k: .6, titik: true, isi: `
      vec2 q = p - vec2(0., .06); float r = length(q * vec2(.86, 1.12)) / .42; return F(q * (1. - vec2(1.05, .6) * k * (1. - smoothstep(0., 1., r))) + vec2(0., .06));` },
    ciut: { nama: 'Muka ciut', k: .55, titik: true, isi: `
      float r = length(p) / .48; return F(p * (1. + 2.4 * k * (1. - smoothstep(0., 1., r))));` },
    kacaajaib: { nama: 'Kaca ajaib', k: .5, titik: true, gerak: true, isi: `
      float g = t * .8; vec2 q = p; q.x *= 1. + .8 * k * sin(p.y * 8.5 + 1.2 + g); q.y += .08 * k * sin(p.y * 11. - g) ; q.x += .05 * k * sin(p.y * 16. + g * 1.4); return F(q);` },
    kembar: { nama: 'Kembar', k: .5, titik: true, isi: `return F(vec2(abs(p.x) + (.5 - k) * .5, p.y));` },
    prisma: { nama: 'Prisma', k: .55, titik: true, isi: `
      float r = length(p); vec3 c = F(p), s = vec3(0.); for (int i = 0; i < 3; i++) { float a = float(i) * 2.0944 + .5; vec2 o = (.1 + .28 * k) * vec2(cos(a), sin(a)); s += F(p - o) * (1. + .45 * cos(a + vec3(0., 2.1, 4.2))) / 3.; }
      return mix(c, s * 1.08, .82 * smoothstep(.13, .36, r) * min(1., .5 + k));` },
    glow: { nama: 'Glow pastel', k: .6, isi: `
      vec3 b = B(p), c = F(p); c = 1. - (1. - c) * (1. - b * .55 * k); float a = p.y * .9 + p.x * .5 + .5; vec3 w = mix(mix(vec3(1., .62, .85), vec3(.72, .7, 1.), smoothstep(0., .5, a)), vec3(.6, .95, .92), smoothstep(.5, 1., a));
      c = mix(c, 1. - (1. - c) * (1. - w * .4), k); return mix(c, mix(vec3(terang(c)), c, .85) * .94 + .06, k);` },
    goyang: { nama: 'Blur goyang', k: .5, titik: true, isi: `
      vec3 s = vec3(0.); float n = 0., r = length(p), m = k * .42 * smoothstep(.1, .62, r), g = acak(floor(p * 500.)); for (int i = 0; i < 18; i++) { float a = (float(i) + g) / 18., w = 1. - .5 * a; s += F(putar(a * m * .28) * p * (1. - a * m)) * w; n += w; }
      return s / n * (1. + .06 * k);` },
    handycam: { nama: 'Handycam', k: .6, gerak: true, isi: `
      float b = floor(p.y * 240.), j = (acak(vec2(b, floor(t * 12.))) - .5) * .006 * k, z = smoothstep(.03, 0., abs(p.y - .36 - .02 * sin(t))); vec2 q = p + vec2(j + z * .05 * k * (acak(vec2(b, 3.)) - .2), 0.); float e = .012 * k;
      vec3 c = F(q), a = (F(q + vec2(e, 0.)) + F(q + vec2(e * 2., 0.))) * .5, d = F(q - vec2(e, 0.)); c = mix(c, vec3(a.r, c.g, d.b), .85 * k) ; c = jenuh(c, 1. - .22 * k) * vec3(.98, 1., 1.05) + vec3(.03, .035, .06) * k;
      c *= 1. - .2 * k * step(.5, fract(p.y * 120.)); c += z * .25 * k * acak(vec2(floor(p.x * 90.), b)); return c + bintik(p * .6) * .2 * k;` },
    nostalgia: { nama: '2016 vibes', k: .6, isi: `
      vec3 c = F(p); c = mix(c, c * c * (3. - 2. * c), .55 * k); c = jenuh(c, 1. + .75 * k); c = mix(c, c * vec3(1.07, 1., .94) + vec3(.04, .01, .07), k); return c * (1. - .4 * k * smoothstep(.4, .9, length(p)));` },
    termal: { nama: 'Kamera panas', k: .8, isi: `
      float l = clamp(terang(mix(F(p), B(p), .25)) * 1.1, 0., 1.); vec3 w = mix(vec3(.04, .0, .3), vec3(.5, .0, .75), smoothstep(.0, .25, l)); w = mix(w, vec3(1., .16, .3), smoothstep(.22, .48, l)); w = mix(w, vec3(1., .7, .05), smoothstep(.45, .7, l)); w = mix(w, vec3(1., 1., .8), smoothstep(.7, 1., l)); return mix(F(p), w, min(1., k * 1.25));` },
  };

  let gl = null, kanvas = null, gagal = false, texFoto, texBuram; const program = {}, kecil = document.createElement('canvas'), sedang = document.createElement('canvas');
  const tekstur = () => { const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(([a, b]) => gl.texParameteri(gl.TEXTURE_2D, a, b)); return x; };
  function siap() {
    if (gl && !gl.isContextLost()) return true; if (gagal) return false;
    try {
      kanvas = document.createElement('canvas'); gl = kanvas.getContext('webgl', { alpha: false, antialias: false, depth: false }); if (!gl) throw 0;
      Object.keys(program).forEach(n => delete program[n]); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      texFoto = tekstur(); texBuram = tekstur(); return true;
    } catch (_) { gagal = true; gl = null; return false; }
  }
  function buatProgram(id) {
    if (program[id]) return program[id];
    const rakit = (jenis, isi) => { const s = gl.createShader(jenis); gl.shaderSource(s, isi); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(`Efek ${id}: ${gl.getShaderInfoLog(s)}`); return s; };
    const p = gl.createProgram(); gl.attachShader(p, rakit(gl.VERTEX_SHADER, 'attribute vec2 a; varying vec2 v; void main(){ v = vec2(a.x + 1., 1. - a.y) * .5; gl_Position = vec4(a, 0., 1.); }'));
    gl.attachShader(p, rakit(gl.FRAGMENT_SHADER, `${UMUM}\nvec3 efek(vec2 p){ ${DAFTAR[id].isi || 'return F(p);'} }\nvoid main(){ gl_FragColor = vec4(clamp(efek((v - C) * R), 0., 1.), 1.); }`)); gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p);
    const u = {}; ['foto', 'buram', 'C', 'R', 'k', 't', 'balik', 'A', 'E', 'G'].forEach(n => { u[n] = gl.getUniformLocation(p, n); }); return program[id] = { p, u };
  }
  const ukuran = s => [s.videoWidth || s.naturalWidth || s.width, s.videoHeight || s.naturalHeight || s.height];

  // Menggambar sumber dengan efek dan mengembalikan kanvas bersama. Isinya harus langsung disalin karena dipakai lagi
  function gambar(sumber, id, { k = DAFTAR[id].k, x = .5, y = .5, t = 1.7, balik = false, maks = 1920, muka = [] } = {}) {
    if (!siap()) return null; if (DAFTAR[id].muka) x = y = .5; const [W, H] = ukuran(sumber); if (!W || !H) return null;
    const z = Math.min(1, maks / Math.max(W, H)), w = Math.max(1, Math.round(W * z)), h = Math.max(1, Math.round(H * z)), m = Math.min(w, h); if (kanvas.width !== w || kanvas.height !== h) { kanvas.width = w; kanvas.height = h; }
    const { p, u } = buatProgram(id); gl.viewport(0, 0, w, h); gl.useProgram(p);
    // Versi kecil dari fotonya dipakai sebagai versi buram. Diperkecil dua kali supaya halus
    [[sedang, 160, sumber], [kecil, 36, sedang]].forEach(([c, n, dari]) => { c.width = Math.max(1, Math.round(n * w / m)); c.height = Math.max(1, Math.round(n * h / m)); const q = c.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(dari, 0, 0, c.width, c.height); });
    [[texFoto, sumber, u.foto], [texBuram, kecil, u.buram]].forEach(([tex, isi, n], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, isi); gl.uniform1i(n, i); });
    gl.uniform2f(u.C, x, y); gl.uniform2f(u.R, w / m, h / m); gl.uniform1f(u.k, k); gl.uniform1f(u.t, t % 600); gl.uniform1f(u.balik, balik ? 1 : 0); if (DAFTAR[id].muka) { const a = JP.muka.angka(muka, w, h); ['A', 'E', 'G'].forEach(n => u[n] && gl.uniform4fv(u[n], a[n])); } gl.drawArrays(gl.TRIANGLES, 0, 3);
    return gl.isContextLost() ? null : kanvas;
  }
  // f: { id, k, x, y, t, s }, s keadaan permainan efek muka. Mengembalikan kanvas baru, atau sumbernya sendiri kalau efeknya tidak bisa dipakai. Dicoba dua kali karena HP kadang menutup WebGL saat browser ditinggal
  function terapkan(sumber, f, maks) {
    if (!f || !DAFTAR[f.id]) return sumber; let g = null; const M = DAFTAR[f.id].muka ? JP.muka.dari(sumber) : [], o = { ...f, maks, muka: M }; try { g = gambar(sumber, f.id, o) || gambar(sumber, f.id, o); } catch (e) { console.error(e); } if (!g) return sumber;
    const c = document.createElement('canvas'); c.width = g.width; c.height = g.height; const q = c.getContext('2d'); q.drawImage(g, 0, 0); if (DAFTAR[f.id].muka) try { JP.muka.lukis(q, c.width, c.height, f, M); } catch (e) { console.error(e); } return c;
  }
  JP.efek = { DAFTAR, ada: siap, gambar, terapkan, kunci: f => f ? [f.id, f.k, f.x, f.y, f.t, f.m || 0, JSON.stringify(f.s || 0)].join() : '' };
})();

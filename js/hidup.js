// BAGIAN YANG BERGERAK: karakter di halaman depan, undian template, suara, dan ide gaya.
(function () {
  const diam = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const buat = (tag, kelas) => { const e = document.createElement(tag); if (kelas) e.className = kelas; return e; };
  const salin = (asal, tinggi) => { const c = buat('canvas'); c.height = tinggi; c.width = Math.round(asal.width / asal.height * tinggi); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(asal, 0, 0, c.width, c.height); return c; };

  // Karakter yang berdiri di halaman depan. Bisa ditarik, dilempar, dan diketuk supaya melompat
  const TEMAN = ['jagoan-oren', 'naga', 'bajak-beruang', 'monsterungu', 'sihir-hitam'];
  function teman(kepala) {
    const wadah = buat('div'); wadah.id = 'teman'; wadah.setAttribute('aria-hidden', 'true'); kepala.append(wadah);
    let W, H, S, kiri, jalan = 0, lalu = 0; const lebarLayar = matchMedia('(min-width:760px)');
    const semua = TEMAN.map((id, n) => { const e = buat('img'); e.src = JP.stickerCut(id).toDataURL(); e.draggable = false; e.alt = ''; wadah.append(e); return { e, n, x: 0, y: 0, vx: 0, vy: 0, r: 0, vr: 0, pegang: false, tidur: false }; });
    const pasang = o => { o.e.style.transform = `translate(${o.x}px,${o.y}px) rotate(${o.r}deg)`; };
    function ukur(awal) {
      W = wadah.clientWidth; H = wadah.clientHeight; S = lebarLayar.matches ? 104 : 72;
      const tampak = lebarLayar.matches ? semua.length : 4; kiri = 0;
      semua.forEach((o, n) => {
        o.e.style.width = S + 'px'; o.e.hidden = n >= tampak; if (o.e.hidden) return;
        if (awal) { o.x = kiri + (W - kiri) * (n + .5) / tampak - S / 2; o.y = diam() ? H - S : -S - n * 170; o.vy = 0; }
        else { o.x = Math.min(o.x, W - S); o.y = Math.min(o.y, H - S); }
        o.tidur = false; pasang(o);
      });
      hidupkan();
    }
    function langkah(kini) {
      const d = Math.min(.032, (kini - lalu) / 1000 || .016); lalu = kini; let gerak = false;
      for (const o of semua) {
        if (o.e.hidden || o.tidur) continue; gerak = true; if (o.pegang) continue;
        o.vy += 2600 * d; o.x += o.vx * d; o.y += o.vy * d; o.r += o.vr * d;
        if (o.x < 0) { o.x = 0; o.vx = Math.abs(o.vx) * .6; } if (o.x > W - S) { o.x = W - S; o.vx = -Math.abs(o.vx) * .6; }
        if (o.y >= H - S) {
          o.y = H - S; o.vx *= .72; o.vr = 0; o.r = ((o.r + 180) % 360 + 360) % 360 - 180;
          if (o.vy > 170) o.vy *= -.42; else o.vy = 0;
          o.r *= .72; if (!o.vy && Math.abs(o.vx) < 8 && Math.abs(o.r) < .6) { o.vx = o.r = 0; o.tidur = true; }
        }
        pasang(o);
      }
      jalan = gerak ? requestAnimationFrame(langkah) : 0;
    }
    function hidupkan() { if (!jalan) { lalu = performance.now(); jalan = requestAnimationFrame(langkah); } }
    semua.forEach(o => {
      let awal = null, jejak = [];
      o.e.addEventListener('pointerdown', ev => {
        ev.preventDefault(); o.e.setPointerCapture(ev.pointerId); wadah.append(o.e); awal = { x: ev.clientX, y: ev.clientY, ox: o.x, oy: o.y, geser: false }; jejak = [{ x: ev.clientX, y: ev.clientY, t: ev.timeStamp }];
        o.pegang = true; o.tidur = false; o.vx = o.vy = o.vr = 0; o.e.classList.add('dipegang'); hidupkan();
      });
      o.e.addEventListener('pointermove', ev => {
        if (!awal) return; const dx = ev.clientX - awal.x, dy = ev.clientY - awal.y; if (Math.hypot(dx, dy) > 5) awal.geser = true;
        o.x = Math.min(W - S, Math.max(0, awal.ox + dx)); o.y = Math.min(H - S, Math.max(-S * .4, awal.oy + dy));
        jejak.push({ x: ev.clientX, y: ev.clientY, t: ev.timeStamp }); jejak = jejak.filter(j => ev.timeStamp - j.t < 90);
        o.r = Math.max(-28, Math.min(28, (ev.clientX - jejak[0].x) * .5)); pasang(o);
      });
      const lepas = ev => {
        if (!awal) return; const a = jejak[0], t = Math.max(16, ev.timeStamp - a.t) / 1000, batas = v => Math.max(-1900, Math.min(1900, v));
        if (awal.geser) { o.vx = batas((ev.clientX - a.x) / t); o.vy = batas((ev.clientY - a.y) / t); o.vr = o.vx * .35; }
        else { o.vy = -820; o.vr = (Math.random() < .5 ? -1 : 1) * 570; }
        awal = null; o.pegang = false; o.e.classList.remove('dipegang'); hidupkan();
      };
      o.e.addEventListener('pointerup', lepas); o.e.addEventListener('pointercancel', lepas);
    });
    ukur(true); let tunda; addEventListener('resize', () => { clearTimeout(tunda); tunda = setTimeout(() => { if (wadah.clientWidth) ukur(false); }, 120); });
  }

  // Undian: deretan template meluncur, lalu berhenti di satu pilihan. Ketuk untuk melewati
  function undian(kartu, menang, selesai) {
    if (diam()) return selesai(menang.t);
    const layar = buat('div'), rel = buat('div', 'rel'), nama = buat('p'); layar.id = 'undian'; layar.setAttribute('role', 'status');
    const lain = kartu.filter(k => k !== menang).sort(() => Math.random() - .5), urut = [...lain.slice(0, 13), menang, ...lain.slice(13, 16)];
    const isi = urut.map(k => salin(k.c, 520)); rel.append(...isi); layar.append(rel, nama); document.body.append(layar);
    const tengah = c => innerWidth / 2 - c.offsetLeft - c.offsetWidth / 2, target = isi[13]; let sudah = false;
    const tutup = () => { if (sudah) return; sudah = true; removeEventListener('popstate', batal); layar.remove(); selesai(menang.t); };
    const batal = () => { sudah = true; layar.remove(); };
    addEventListener('popstate', batal, { once: true }); layar.addEventListener('click', tutup);
    const a = rel.animate([{ transform: `translateX(${tengah(isi[0])}px)` }, { transform: `translateX(${tengah(target)}px)` }], { duration: 2100, easing: 'cubic-bezier(.12,.62,.12,1)', fill: 'forwards' });
    a.finished.then(() => { if (sudah) return; nama.textContent = menang.t.nama; target.classList.add('menang'); setTimeout(tutup, 850); }).catch(() => {});
  }

  // Kartu template hidup saat disentuh: karakternya menari, Rexy mengintip, lalu stikernya berhamburan saat dipilih
  function kartu(e, c, t, st, L, pilih) {
    const muka = c.parentNode, rexy = buat('img', 'intipRexy'); rexy.src = 'img/rexy-' + ['cekrek', 'nyaman', 'joget', 'takut'][Math.floor(Math.random() * 4)] + '.png'; rexy.alt = ''; e.prepend(rexy);
    let lapisan = null, pergi = false, jam = 0;
    const gambar = tanpaHiasan => { const x = c.getContext('2d'), b = JP.render(t, { ...st, tanpaHiasan }, c.height / L.h); x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(b, 0, 0); };
    const nyala = () => {
      clearTimeout(jam); if (lapisan || diam()) return; lapisan = buat('span', 'penari'); const k = c.clientHeight / L.h, d = Math.min(devicePixelRatio || 1, 2);
      t.hiasan.filter(h => !h[5]).forEach(([id, x, y, s, r], n) => {
        const w = s * (id[0] === '#' ? id.length * .95 : 1.5), h = s * 1.7, a = buat('canvas'), g = id.startsWith('intip-') ? y - s * .29 : y; a.width = w * k * d; a.height = h * k * d;
        a.style.cssText = `left:${(x - w / 2) / L.w * 100}%;top:${(g - h / 2) / L.h * 100}%;width:${w / L.w * 100}%;height:${h / L.h * 100}%;animation-name:${['tariLompat', 'tariGoyang', 'tariPutar'][n % 3]};animation-delay:${-n * .13}s`;
        const q = a.getContext('2d'); q.imageSmoothingQuality = 'high'; q.scale(k * d, k * d); JP.hias(q, id, w / 2, h / 2, s, r); lapisan.append(a);
      });
      gambar(true); muka.append(lapisan); e.classList.add('hidup');
    };
    const mati = () => { if (!lapisan || pergi) return; e.classList.remove('hidup'); lapisan.remove(); lapisan = null; gambar(false); muka.style.transform = ''; };
    e.addEventListener('pointerenter', ev => { if (ev.pointerType === 'mouse') nyala(); }); e.addEventListener('pointerleave', ev => { if (ev.pointerType === 'mouse') mati(); });
    e.addEventListener('pointerdown', nyala); e.addEventListener('pointercancel', () => { jam = setTimeout(mati, 500); });
    e.addEventListener('focus', () => { if (e.matches(':focus-visible')) nyala(); }); e.addEventListener('blur', mati);
    e.addEventListener('pointermove', ev => { if (!lapisan || ev.pointerType !== 'mouse') return; const r = e.getBoundingClientRect(); muka.style.transform = `perspective(700px) rotateY(${((ev.clientX - r.left) / r.width - .5) * 16}deg) rotateX(${(.5 - (ev.clientY - r.top) / r.height) * 12}deg) scale(1.04)`; });
    // Di HP tidak ada kursor, jadi karakter menari sebentar saat kartunya sampai di tengah layar
    if (!matchMedia('(hover: hover)').matches) new IntersectionObserver(l => { if (l[l.length - 1].isIntersecting) { nyala(); jam = setTimeout(mati, 1900); } else mati(); }, { rootMargin: '-32% 0px -32% 0px' }).observe(muka);
    e.addEventListener('click', ev => {
      if (pergi) return; if (diam()) return pilih(); pergi = true; suara.siap(); suara.bip(520, .09); setTimeout(() => suara.bip(880, .12), 90);
      const r = c.getBoundingClientRect(), ada = ev.clientX || ev.clientY, x = ada ? ev.clientX : r.left + r.width / 2, y = ada ? ev.clientY : r.top + r.height / 2;
      muka.animate([{ scale: 1 }, { scale: .9 }, { scale: 1.08 }, { scale: 1 }], { duration: 380, easing: 'ease-out' }); hambur(t.hiasan.map(h => h[0]).filter(i => i[0] !== '#' && !/^(intip|kepala|tangan|kaki)-/.test(i)), x, y);
      setTimeout(() => { pergi = false; mati(); pilih(); }, 400);
    });
    return () => { mati(); gambar(false); };
  }
  // Stiker berhamburan dari titik yang disentuh
  function hambur(id, x, y) {
    const isi = [...id, 'bintangbesar', 'bolt', 'bintangbesar'];
    for (let n = 0; n < 12; n++) {
      const e = buat('img', 'hambur'), a = -Math.PI * (.08 + .84 * n / 11), v = 130 + Math.random() * 120, u = 34 + Math.random() * 30; e.src = JP.stickerURL(isi[n % isi.length]); e.style.cssText = `left:${x - u / 2}px;top:${y - u / 2}px;width:${u}px`; document.body.append(e);
      const dx = Math.cos(a) * v, dy = Math.sin(a) * v; e.animate([{ transform: 'scale(.3)' }, { transform: `translate(${dx}px,${dy}px) rotate(${dx}deg)`, offset: .4, easing: 'ease-in' }, { transform: `translate(${dx * 1.7}px,${dy + 420}px) rotate(${dx * 3}deg)`, opacity: 0 }], { duration: 950, easing: 'ease-out' }).finished.finally(() => e.remove());
    }
  }

  // Suara dibuat langsung oleh browser, tanpa file
  let audio = null;
  const suara = {
    nyala: true,
    siap() { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; try { audio = audio || new A(); if (audio.state === 'suspended') audio.resume(); } catch (_) { audio = null; } },
    bip(nada = 660, lama = .12) {
      if (!this.nyala || !audio) return; const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
      o.frequency.value = nada; g.gain.setValueAtTime(.16, t); g.gain.exponentialRampToValueAtTime(.001, t + lama); o.connect(g).connect(audio.destination); o.start(t); o.stop(t + lama);
    },
    jepret() {
      if (!this.nyala || !audio) return;
      [0, .09].forEach(mulai => {
        const n = Math.floor(audio.sampleRate * .05), b = audio.createBuffer(1, n, audio.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3;
        const s = audio.createBufferSource(), g = audio.createGain(); s.buffer = b; g.gain.value = .35; s.connect(g).connect(audio.destination); s.start(audio.currentTime + mulai);
      });
    },
  };

  const GAYA = ['Pura-pura kaget', 'Senyum paling lebar', 'Dua jari di pipi', 'Tunjuk ke kamera', 'Tatap jauh ke samping', 'Kembungkan pipi', 'Bikin hati pakai tangan', 'Gaya pahlawan super', 'Muka paling serius', 'Tangan jadi teropong', 'Pura-pura ketawa', 'Topang dagu'];
  const gaya = () => [...GAYA].sort(() => Math.random() - .5);

  JP.hidup = { diam, salin, teman, undian, kartu, suara, gaya };
})();

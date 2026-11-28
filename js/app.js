// ============================================================
// APP.JS — Router, beranda, halaman modul, pengaturan, progres
// ============================================================

const App = (() => {
  const STORAGE_KEY = "tauhid_progress";
  const SETTINGS_KEY = "tauhid_settings";

  // ── Default progress ───────────────────────────────────────
  function defaultProgress() {
    return {
      aqidah: {
        tabelViewed: false,
        kuisPG: { skor: 0, total: 0, wrongIds: [], timestamp: 0 },
        kuisPasangan: { skor: 0, total: 0, errors: 0, timestamp: 0 },
        kuisIsian: { skor: 0, total: 0, wrongIds: [], timestamp: 0 },
        flashcardViewed: 0,
        seringWrong: []
      },
      talim: { viewed: false },
      alat: { viewed: false }
    };
  }

  function getProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        // Merge with defaults for forward compat
        const def = defaultProgress();
        return {
          aqidah: { ...def.aqidah, ...parsed.aqidah },
          talim: { ...def.talim, ...parsed.talim },
          alat: { ...def.alat, ...parsed.alat }
        };
      }
    } catch (e) {}
    return defaultProgress();
  }

  function saveProgress(p) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(p)); } catch (e) {}
  }

  function resetProgress() {
    localStorage.removeItem(STORAGE_KEY);
    showToast("Progres direset");
    navigate("#/");
  }

  // ── Settings ───────────────────────────────────────────────
  function getSettings() {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { darkMode: false, arabSize: 24 };
  }

  function saveSettings(s) {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); } catch (e) {}
  }

  function applySettings() {
    const s = getSettings();
    document.body.classList.toggle("dark", s.darkMode);
    document.documentElement.style.setProperty("--arab-size", s.arabSize + "px");
    const toggle = document.getElementById("toggle-dark");
    if (toggle) toggle.checked = s.darkMode;
    const label = document.getElementById("font-size-label");
    if (label) label.textContent = s.arabSize + "px";
  }

  function setDarkMode(on) {
    const s = getSettings();
    s.darkMode = on;
    saveSettings(s);
    applySettings();
  }

  function changeFontSize(delta) {
    const s = getSettings();
    s.arabSize = Math.max(16, Math.min(40, s.arabSize + delta));
    saveSettings(s);
    applySettings();
  }

  function toggleSettings() {
    const panel = document.getElementById("settings-panel");
    panel.classList.toggle("hidden");
  }

  // ── Toast ──────────────────────────────────────────────────
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    setTimeout(() => el.classList.add("hidden"), 2000);
  }

  // ── Router ─────────────────────────────────────────────────
  function navigate(hash) {
    window.location.hash = hash;
  }

  function getRoute() {
    return window.location.hash || "#/";
  }

  function back() {
    const route = getRoute();
    // Go up one level
    const parts = route.split("/").filter(Boolean);
    if (parts.length <= 1) {
      navigate("#/");
    } else {
      parts.pop();
      navigate(parts.join("/"));
    }
  }

  function renderPage() {
    const route = getRoute();
    const main = document.getElementById("app-main");
    const backBtn = document.getElementById("btn-back");
    const title = document.getElementById("page-title");

    // Close settings when navigating
    document.getElementById("settings-panel").classList.add("hidden");

    // Show/hide back button
    const isHome = route === "#/" || route === "#" || route === "";
    backBtn.classList.toggle("hidden", isHome);

    let html = "";
    let pageTitle = "Belajar Aqidatul Awam";

    if (isHome) {
      html = renderBeranda();
      pageTitle = "Belajar Aqidatul Awam";
    }
    else if (route === "#/aqidah") {
      html = renderAqidahMenu();
      pageTitle = "Aqidatul Awam";
    }
    else if (route === "#/aqidah/tabel") {
      html = renderAqidahTabel();
      pageTitle = "Tabel Sifat";
      markTabelViewed();
    }
    else if (route === "#/aqidah/rasul") {
      html = renderAqidahRasul();
      pageTitle = "Sifat Rasul & Jaiz";
    }
    else if (route === "#/aqidah/hafalan") {
      html = renderAqidahHafalan();
      pageTitle = "Mode Hafalan";
    }
    else if (route === "#/aqidah/flashcard") {
      html = renderAqidahFlashcard();
      pageTitle = "Flashcard";
      markFlashcardViewed();
    }
    else if (route === "#/aqidah/kuis") {
      html = renderKuisMenu();
      pageTitle = "Kuis Aqidah";
    }
    else if (route === "#/aqidah/kuis/pg") {
      html = renderKuisPG();
      pageTitle = "Pilihan Ganda";
    }
    else if (route === "#/aqidah/kuis/pasangan") {
      html = renderKuisPasangan();
      pageTitle = "Cocokkan Pasangan";
    }
    else if (route === "#/aqidah/kuis/isian") {
      html = renderKuisIsian();
      pageTitle = "Kuis Isian";
    }
    else if (route === "#/talim") {
      html = renderTalim();
      pageTitle = "Ta'lim Muta'allim";
      markTalimViewed();
    }
    else if (route === "#/talim/kuis") {
      html = renderKuisTalim();
      pageTitle = "Kuis Ta'lim";
    }
    else if (route === "#/alat") {
      html = renderComingSoon("Ilmu Alat", "Ringkasan nahwu dan sharaf akan ditambahkan setelah bab yang diujikan ditentukan.");
      pageTitle = "Ilmu Alat";
    }
    else {
      html = renderBeranda();
      pageTitle = "Belajar Aqidatul Awam";
    }

    title.textContent = pageTitle;
    main.innerHTML = `<div class="fade-in">${html}</div>`;

    // Scroll ke atas
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // ── Beranda ────────────────────────────────────────────────
  function renderBeranda() {
    const p = getProgress();

    // Hitung progres aqidah (berdasarkan fitur yang sudah dipakai)
    let aqidahDone = 0;
    let aqidahTotal = 5; // tabel, hafalan(implicit), flashcard, pg, pasangan/isian
    if (p.aqidah.tabelViewed) aqidahDone++;
    if (p.aqidah.flashcardViewed > 0) aqidahDone++;
    if (p.aqidah.kuisPG.total > 0) aqidahDone++;
    if (p.aqidah.kuisPasangan.total > 0) aqidahDone++;
    if (p.aqidah.kuisIsian?.total > 0) aqidahDone++;
    const aqidahPct = Math.round((aqidahDone / aqidahTotal) * 100);

    // Sifat yang sering salah
    const wrongCount = (p.aqidah.seringWrong || []).length;
    const wrongHint = wrongCount > 0
      ? `<div style="font-size:.8rem;color:var(--accent);margin-top:4px">⚠️ ${wrongCount} sifat masih sering salah</div>`
      : "";

    // Progres Ta'lim
    let talimDone = 0;
    if (p.talim?.viewed) talimDone++;
    if (p.talim?.kuis?.total > 0) talimDone++;
    const talimPct = Math.round((talimDone / 2) * 100);
    const talimHint = p.talim?.kuis?.total > 0
      ? `<div style="font-size:.8rem;color:var(--text-light);margin-top:4px">Skor Kuis: ${p.talim.kuis.skor}/${p.talim.kuis.total}</div>`
      : "";

    return `
      <div class="draft-warning">⚠️ DRAF — Isi materi belum dicocokkan dengan kitab di kelas</div>

      <a class="card-link" onclick="App.navigate('#/aqidah')">
        <div class="card">
          <div class="card-icon">📖</div>
          <div class="card-title">Aqidatul Awam</div>
          <div class="card-desc">20 sifat wajib & muhal Allah, sifat rasul, tabel perbandingan, hafalan, dan kuis</div>
          ${wrongHint}
          <div class="progress-bar"><div class="progress-fill" style="width:${aqidahPct}%"></div></div>
        </div>
      </a>

      <a class="card-link" onclick="App.navigate('#/talim')">
        <div class="card">
          <div class="card-icon">📜</div>
          <div class="card-title">Ta'lim Muta'allim</div>
          <div class="card-desc">Ringkasan 13 pasal adab belajar, 6 syarat ilmu, dan kuis pemahaman</div>
          ${talimHint}
          <div class="progress-bar"><div class="progress-fill" style="width:${talimPct}%"></div></div>
        </div>
      </a>

      <a class="card-link" onclick="App.navigate('#/alat')">
        <div class="card">
          <div class="card-icon">✏️</div>
          <div class="card-title">Ilmu Alat</div>
          <div class="card-desc">Ringkasan kaidah nahwu & sharaf — belum diisi</div>
          <div class="progress-bar"><div class="progress-fill" style="width:0%"></div></div>
        </div>
      </a>`;
  }

  // ── Aqidah menu ────────────────────────────────────────────
  function renderAqidahMenu() {
    const p = getProgress();
    const wrongCount = (p.aqidah.seringWrong || []).length;

    return `
      <div class="draft-warning">⚠️ DRAF — Isi belum dicek dengan kitab dan ustadz</div>

      <a class="card-link" onclick="App.navigate('#/aqidah/tabel')">
        <div class="card">
          <div class="card-icon">📋</div>
          <div class="card-title">Tabel Sifat</div>
          <div class="card-desc">Lihat tabel lengkap 20 sifat wajib & muhal beserta arti</div>
        </div>
      </a>

      <a class="card-link" onclick="App.navigate('#/aqidah/rasul')">
        <div class="card">
          <div class="card-icon">🌙</div>
          <div class="card-title">Sifat Rasul & Jaiz</div>
          <div class="card-desc">Sifat wajib, muhal, dan jaiz rasul, serta sifat jaiz Allah</div>
        </div>
      </a>

      <a class="card-link" onclick="App.navigate('#/aqidah/hafalan')">
        <div class="card">
          <div class="card-icon">🧠</div>
          <div class="card-title">Mode Hafalan</div>
          <div class="card-desc">Tutup kolom muhal atau arti, ketuk untuk membuka jawaban</div>
        </div>
      </a>

      <a class="card-link" onclick="App.navigate('#/aqidah/flashcard')">
        <div class="card">
          <div class="card-icon">🎴</div>
          <div class="card-title">Flashcard</div>
          <div class="card-desc">Kartu bolak-balik: depan sifat wajib, belakang muhal & arti</div>
        </div>
      </a>

      <a class="card-link" onclick="App.navigate('#/aqidah/kuis')">
        <div class="card">
          <div class="card-icon">📝</div>
          <div class="card-title">Kuis</div>
          <div class="card-desc">Pilihan ganda, cocokkan pasangan, dan isian</div>
          ${wrongCount > 0 ? `<div style="font-size:.8rem;color:var(--accent);margin-top:4px">⚠️ ${wrongCount} sifat sering salah — perlu diulang</div>` : ""}
        </div>
      </a>`;
  }

  // ── Tabel Sifat ────────────────────────────────────────────
  function renderAqidahTabel() {
    return `
      <div class="info-box">
        <strong>Tabel 20 Sifat Wajib & Muhal Allah</strong><br>
        Berurutan nomor 1–20 dengan teks Arab, transliterasi, dan arti.
      </div>
      ${Tabel.renderTabelSifat(DATA.sifatAllah)}`;
  }

  function markTabelViewed() {
    const p = getProgress();
    p.aqidah.tabelViewed = true;
    saveProgress(p);
  }

  // ── Sifat Rasul ────────────────────────────────────────────
  function renderAqidahRasul() {
    return Tabel.renderTabelRasul();
  }

  // ── Mode Hafalan ───────────────────────────────────────────
  let currentHafalanMode = "muhal";

  function renderAqidahHafalan() {
    return `
      <div class="info-box">
        <strong>Mode Hafalan</strong><br>
        Pilih kolom yang ingin disembunyikan, lalu ketuk sel untuk membuka jawaban.
      </div>
      <div class="hafalan-controls">
        <button class="btn btn-sm ${currentHafalanMode === 'muhal' ? 'active btn-primary' : 'btn-outline'}" onclick="App.setHafalanMode('muhal')">Tutup Muhal</button>
        <button class="btn btn-sm ${currentHafalanMode === 'arti' ? 'active btn-primary' : 'btn-outline'}" onclick="App.setHafalanMode('arti')">Tutup Arti</button>
        <button class="btn btn-sm ${currentHafalanMode === 'keduanya' ? 'active btn-primary' : 'btn-outline'}" onclick="App.setHafalanMode('keduanya')">Tutup Keduanya</button>
        <button class="btn btn-sm ${currentHafalanMode === 'semua' ? 'active btn-primary' : 'btn-outline'}" onclick="App.setHafalanMode('semua')">Tutup Semua</button>
      </div>
      <div id="hafalan-tabel">
        ${Tabel.renderHafalan(DATA.sifatAllah, currentHafalanMode)}
      </div>
      <div class="btn-group" style="justify-content:center">
        <button class="btn btn-outline btn-sm" onclick="Tabel.resetHafalan()">🔄 Sembunyikan Lagi</button>
      </div>`;
  }

  function setHafalanMode(mode) {
    currentHafalanMode = mode;
    renderPage();
  }

  // ── Flashcard ──────────────────────────────────────────────
  function renderAqidahFlashcard() {
    return `
      <div class="info-box">
        <strong>Flashcard</strong><br>
        Ketuk kartu untuk membalik. Sisi depan: sifat wajib. Sisi belakang: sifat muhal.
      </div>
      <div class="btn-group mb-16" style="justify-content:center">
        <button class="btn btn-outline btn-sm" onclick="App.renderFlashcardShuffled(false)">Urut</button>
        <button class="btn btn-outline btn-sm" onclick="App.renderFlashcardShuffled(true)">🔀 Acak</button>
      </div>
      <div id="flashcard-area">
        ${Tabel.renderFlashcard(DATA.sifatAllah, false)}
      </div>`;
  }

  function renderFlashcardShuffled(shuffled) {
    const area = document.getElementById("flashcard-area");
    if (area) {
      area.innerHTML = Tabel.renderFlashcard(DATA.sifatAllah, shuffled);
    }
  }

  function markFlashcardViewed() {
    const p = getProgress();
    p.aqidah.flashcardViewed = (p.aqidah.flashcardViewed || 0) + 1;
    saveProgress(p);
  }

  // ── Kuis Menu ──────────────────────────────────────────────
  function renderKuisMenu() {
    const p = getProgress();
    const wrongIds = p.aqidah.seringWrong || [];

    let pgInfo = "";
    if (p.aqidah.kuisPG.total > 0) {
      pgInfo = `<div style="font-size:.8rem;color:var(--text-light);margin-top:4px">Terakhir: ${p.aqidah.kuisPG.skor}/${p.aqidah.kuisPG.total}</div>`;
    }

    let pasanganInfo = "";
    if (p.aqidah.kuisPasangan.total > 0) {
      pasanganInfo = `<div style="font-size:.8rem;color:var(--text-light);margin-top:4px">Terakhir: selesai ${p.aqidah.kuisPasangan.errors === 0 ? 'tanpa kesalahan' : `${p.aqidah.kuisPasangan.errors} kesalahan`}</div>`;
    }

    let isianInfo = "";
    if (p.aqidah.kuisIsian?.total > 0) {
      isianInfo = `<div style="font-size:.8rem;color:var(--text-light);margin-top:4px">Terakhir: ${p.aqidah.kuisIsian.skor}/${p.aqidah.kuisIsian.total}</div>`;
    }

    let retryCard = "";
    if (wrongIds.length > 0) {
      retryCard = `
        <a class="card-link" onclick="Kuis.retryWrong('pg', [${wrongIds.join(",")}]); App.navigate('#/aqidah/kuis/pg')">
          <div class="card" style="border-left: 4px solid var(--accent)">
            <div class="card-icon">🔄</div>
            <div class="card-title" style="color:var(--accent)">Ulangi yang Salah</div>
            <div class="card-desc">${wrongIds.length} sifat yang masih sering salah di kuis sebelumnya</div>
          </div>
        </a>`;
    }

    return `
      <a class="card-link" onclick="App.navigate('#/aqidah/kuis/pg')">
        <div class="card">
          <div class="card-icon">🅰️</div>
          <div class="card-title">Pilihan Ganda</div>
          <div class="card-desc">20 soal acak: wajib↔muhal, arti, dan sebaliknya</div>
          ${pgInfo}
        </div>
      </a>

      <a class="card-link" onclick="App.navigate('#/aqidah/kuis/pasangan')">
        <div class="card">
          <div class="card-icon">🔗</div>
          <div class="card-title">Cocokkan Pasangan</div>
          <div class="card-desc">Ketuk wajib di kiri, lalu muhal-nya di kanan</div>
          ${pasanganInfo}
        </div>
      </a>

      <a class="card-link" onclick="App.navigate('#/aqidah/kuis/isian')">
        <div class="card">
          <div class="card-icon">✍️</div>
          <div class="card-title">Kuis Isian</div>
          <div class="card-desc">Ketik jawaban: nama sifat dari nomor atau artinya</div>
          ${isianInfo}
        </div>
      </a>

      ${retryCard}`;
  }

  // ── Kuis PG ────────────────────────────────────────────────
  function renderKuisPG() {
    Kuis.startPG();
    return Kuis.renderPG();
  }

  function renderCurrentQuiz() {
    const main = document.getElementById("app-main");
    main.innerHTML = `<div class="fade-in">${Kuis.renderPG()}</div>`;
  }

  // ── Kuis Pasangan ──────────────────────────────────────────
  function renderKuisPasangan() {
    return Kuis.generatePasangan(DATA.sifatAllah, 8);
  }

  // ── Kuis Isian ─────────────────────────────────────────────
  function renderKuisIsian() {
    return Kuis.generateIsian(DATA.sifatAllah);
  }

  // ── Ta'lim Muta'allim ──────────────────────────────────────
  function markTalimViewed() {
    const p = getProgress();
    if (!p.talim) p.talim = {};
    p.talim.viewed = true;
    saveProgress(p);
  }

  function renderKuisTalim() {
    Kuis.startTalimPG();
    return Kuis.renderPG();
  }

  function renderTalim() {
    const info = DATA.talimMutaallim.info;
    const pasal = DATA.talimMutaallim.pasal;
    const syarat = DATA.talimMutaallim.syaratIlmu;
    const p = getProgress();
    const kuisInfo = p.talim?.kuis?.total > 0
      ? `<div style="font-size:.8rem;color:var(--text-light);margin-top:4px">Terakhir: ${p.talim.kuis.skor}/${p.talim.kuis.total} benar</div>`
      : "";

    let pasalHTML = pasal.map(p => {
      let poinHTML = "";
      if (p.poinPenting && p.poinPenting.length > 0) {
        poinHTML = `<ul class="ringkasan-poin">${p.poinPenting.map(pt => `<li>${pt}</li>`).join("")}</ul>`;
      }
      let kutipanHTML = "";
      if (p.kutipan) {
        kutipanHTML = `<div class="ringkasan-kutipan">💡 <strong>Mutiara Hikmah:</strong> ${p.kutipan}</div>`;
      }

      return `
        <div class="ringkasan-card">
          <div class="ringkasan-no">Pasal ${p.no}</div>
          <div class="ringkasan-judul-arab">${p.judulArab}</div>
          <div class="ringkasan-judul">${p.judul}</div>
          <div class="ringkasan-isi">${p.ringkasan}</div>
          ${poinHTML}
          ${kutipanHTML}
        </div>`;
    }).join("");

    let syaratHTML = `
      <div class="section-title">6 Syarat Mendapat Ilmu</div>
      <div class="info-box">Dinukil dari syair Sayyidina Ali bin Abi Thalib / Imam Syafi'i (Pasal 3).</div>
      <div class="sifat-rasul-grid">
        ${syarat.map(s => `
          <div class="sifat-rasul-card">
            <div class="sr-arab">${s.arab}</div>
            <div class="sr-latin">${s.latin}</div>
            <div class="sr-arti">${s.arti}</div>
          </div>
        `).join("")}
      </div>`;

    return `
      <div class="draft-warning">⚠️ DRAF — Materi disusun agar mudah dipahami santri & siap ujian</div>

      <div class="ringkasan-card" style="border-left-color: var(--accent)">
        <div class="ringkasan-judul-arab" style="font-size:calc(var(--arab-size) + 2px)">${info.judulArab}</div>
        <div class="ringkasan-judul">${info.judul}</div>
        <div class="ringkasan-isi" style="margin-top:6px">
          <strong>Arti:</strong> ${info.artiJudul}<br>
          <strong>Pengarang:</strong> ${info.pengarang} (${info.pengarangArab})<br>
          <strong>Masa hidup:</strong> ${info.masaHidup}<br>
          <div style="margin-top:6px;font-size:.85rem;color:var(--text-light)"><em>${info.tujuan}</em></div>
        </div>
      </div>

      <a class="card-link" onclick="App.navigate('#/talim/kuis')">
        <div class="card" style="border-left: 4px solid var(--primary); display:flex; align-items:center; justify-content:space-between; margin-bottom:16px;">
          <div>
            <div class="card-title" style="margin-bottom:2px">📝 Kuis Ta'lim Muta'allim</div>
            <div class="card-desc">15 soal pilihan ganda seputar adab, niat, dan isi 13 pasal</div>
            ${kuisInfo}
          </div>
          <div style="font-size:1.6rem; color:var(--primary); margin-left:12px;">➔</div>
        </div>
      </a>

      ${syaratHTML}

      <div class="section-title">Inti 13 Pasal Adab Belajar</div>
      ${pasalHTML}`;
  }

  // ── Coming Soon ────────────────────────────────────────────
  function renderComingSoon(title, desc) {
    return `
      <div class="coming-soon">
        <div class="coming-soon-icon">🚧</div>
        <div class="coming-soon-text">${title}</div>
        <p style="margin-top:8px;color:var(--text-light)">${desc}</p>
        <div class="btn-group" style="justify-content:center;margin-top:24px">
          <button class="btn btn-primary" onclick="App.navigate('#/')">← Kembali ke Beranda</button>
        </div>
      </div>`;
  }

  // ── Init ───────────────────────────────────────────────────
  function init() {
    applySettings();
    renderPage();

    // Listen for hash changes
    window.addEventListener("hashchange", renderPage);

    // Close settings when clicking outside
    document.addEventListener("click", (e) => {
      const panel = document.getElementById("settings-panel");
      const btn = document.getElementById("btn-settings");
      if (!panel.classList.contains("hidden") &&
          !panel.contains(e.target) && !btn.contains(e.target)) {
        panel.classList.add("hidden");
      }
    });
  }

  // Start
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  // Public API
  return {
    navigate,
    back,
    renderPage,
    renderCurrentQuiz,
    getProgress,
    saveProgress,
    resetProgress,
    toggleSettings,
    setDarkMode,
    changeFontSize,
    setHafalanMode,
    renderFlashcardShuffled,
    showToast
  };
})();

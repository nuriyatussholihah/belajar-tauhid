// ============================================================
// TABEL.JS — Tabel sifat dan mode hafalan
// ============================================================

const Tabel = (() => {

  // ── Render tabel lengkap 20 sifat ──────────────────────────
  function renderTabelSifat(data) {
    let currentKelompok = "";
    let rows = "";

    data.forEach(s => {
      // Baris pemisah kelompok
      if (s.kelompok !== currentKelompok) {
        currentKelompok = s.kelompok;
        const badgeClass = getBadgeClass(s.kelompok);
        rows += `<tr class="kelompok-row"><td colspan="7"><span class="badge ${badgeClass}">${s.kelompok}</span></td></tr>`;
      }

      rows += `
        <tr>
          <td class="td-no">${s.no}</td>
          <td class="td-arab">${s.wajib.arab}</td>
          <td class="td-latin">${s.wajib.latin}</td>
          <td class="td-arti">${s.wajib.arti}</td>
          <td class="td-arab">${s.muhal.arab}</td>
          <td class="td-latin">${s.muhal.latin}</td>
          <td class="td-arti">${s.muhal.arti}</td>
        </tr>`;
    });

    return `
      <div class="tabel-container">
        <table class="tabel-sifat">
          <thead>
            <tr>
              <th>#</th>
              <th colspan="3">Sifat Wajib</th>
              <th colspan="3">Sifat Muhal</th>
            </tr>
            <tr>
              <th></th>
              <th>Arab</th><th>Latin</th><th>Arti</th>
              <th>Arab</th><th>Latin</th><th>Arti</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`;
  }

  // ── Render tabel sifat rasul ───────────────────────────────
  function renderTabelRasul() {
    const r = DATA.sifatRasul;

    // Wajib rasul
    let html = `<div class="section-title">Sifat Wajib Rasul</div>`;
    html += `<div class="sifat-rasul-grid">`;
    r.wajib.forEach(s => {
      html += `
        <div class="sifat-rasul-card">
          <div class="sr-arab">${s.arab}</div>
          <div class="sr-latin">${s.latin}</div>
          <div class="sr-arti">${s.arti}</div>
        </div>`;
    });
    html += `</div>`;

    // Muhal rasul
    html += `<div class="section-title">Sifat Muhal Rasul</div>`;
    html += `<div class="sifat-rasul-grid">`;
    r.muhal.forEach(s => {
      html += `
        <div class="sifat-rasul-card">
          <div class="sr-arab">${s.arab}</div>
          <div class="sr-latin">${s.latin}</div>
          <div class="sr-arti">${s.arti}</div>
        </div>`;
    });
    html += `</div>`;

    // Jaiz rasul
    html += `<div class="section-title">Sifat Jaiz Rasul</div>`;
    html += `
      <div class="ringkasan-card">
        <div class="ringkasan-judul-arab">${r.jaiz.arab}</div>
        <div class="ringkasan-judul">${r.jaiz.latin}</div>
        <div class="ringkasan-isi">${r.jaiz.arti}</div>
      </div>`;

    // Jaiz Allah
    html += `<div class="section-title">Sifat Jaiz Allah</div>`;
    html += `
      <div class="ringkasan-card">
        <div class="ringkasan-judul-arab">${DATA.jaizAllah.arab}</div>
        <div class="ringkasan-judul">${DATA.jaizAllah.latin}</div>
        <div class="ringkasan-isi">${DATA.jaizAllah.arti}</div>
      </div>`;

    return html;
  }

  // ── Mode hafalan ───────────────────────────────────────────
  // mode: "muhal" | "arti" | "keduanya" | "semua"
  function renderHafalan(data, mode) {
    const hideMuhal = mode === "muhal" || mode === "keduanya";
    const hideArti  = mode === "arti"  || mode === "keduanya";
    const hideAll   = mode === "semua";

    let currentKelompok = "";
    let rows = "";

    data.forEach((s, idx) => {
      if (s.kelompok !== currentKelompok) {
        currentKelompok = s.kelompok;
        const badgeClass = getBadgeClass(s.kelompok);
        rows += `<tr class="kelompok-row"><td colspan="7"><span class="badge ${badgeClass}">${s.kelompok}</span></td></tr>`;
      }

      const hideWajibCell  = hideAll;
      const hideMuhalCell  = hideMuhal || hideAll;
      const hideArtiWajib  = hideArti || hideAll;
      const hideArtiMuhal  = hideArti || hideAll;

      rows += `<tr>
        <td class="td-no">${s.no}</td>
        <td class="td-arab ${hideWajibCell ? 'cell-hidden' : ''}" data-row="${idx}" data-col="wa" onclick="Tabel.reveal(this)">
          <span class="cell-content">${s.wajib.arab}</span></td>
        <td class="td-latin ${hideWajibCell ? 'cell-hidden' : ''}" data-row="${idx}" data-col="wl" onclick="Tabel.reveal(this)">
          <span class="cell-content">${s.wajib.latin}</span></td>
        <td class="td-arti ${hideArtiWajib ? 'cell-hidden' : ''}" data-row="${idx}" data-col="wt" onclick="Tabel.reveal(this)">
          <span class="cell-content">${s.wajib.arti}</span></td>
        <td class="td-arab ${hideMuhalCell ? 'cell-hidden' : ''}" data-row="${idx}" data-col="ma" onclick="Tabel.reveal(this)">
          <span class="cell-content">${s.muhal.arab}</span></td>
        <td class="td-latin ${hideMuhalCell ? 'cell-hidden' : ''}" data-row="${idx}" data-col="ml" onclick="Tabel.reveal(this)">
          <span class="cell-content">${s.muhal.latin}</span></td>
        <td class="td-arti ${hideArtiMuhal ? 'cell-hidden' : ''}" data-row="${idx}" data-col="mt" onclick="Tabel.reveal(this)">
          <span class="cell-content">${s.muhal.arti}</span></td>
      </tr>`;
    });

    return `
      <div class="tabel-container">
        <table class="tabel-sifat">
          <thead>
            <tr>
              <th>#</th>
              <th colspan="3">Sifat Wajib</th>
              <th colspan="3">Sifat Muhal</th>
            </tr>
            <tr>
              <th></th>
              <th>Arab</th><th>Latin</th><th>Arti</th>
              <th>Arab</th><th>Latin</th><th>Arti</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`;
  }

  function reveal(el) {
    if (el.classList.contains("cell-hidden")) {
      el.classList.add("revealed");
    }
  }

  function resetHafalan() {
    document.querySelectorAll(".cell-hidden").forEach(el => el.classList.remove("revealed"));
  }

  // ── Flashcard ──────────────────────────────────────────────
  let flashcardState = { items: [], index: 0, flipped: false, shuffled: false };

  function renderFlashcard(items, shuffled) {
    if (shuffled) {
      items = [...items].sort(() => Math.random() - 0.5);
    }
    flashcardState = { items, index: 0, flipped: false, shuffled };

    return renderFlashcardCurrent();
  }

  function renderFlashcardCurrent() {
    const { items, index, flipped } = flashcardState;
    if (items.length === 0) return "<p>Tidak ada data.</p>";

    const s = items[index];
    const total = items.length;

    return `
      <div class="flashcard-wrapper" onclick="Tabel.flipCard()">
        <div class="flashcard ${flipped ? 'flipped' : ''}">
          <div class="flashcard-face">
            <div class="flashcard-label">SIFAT WAJIB</div>
            <div class="flashcard-arab">${s.wajib.arab}</div>
            <div class="flashcard-latin">${s.wajib.latin}</div>
            <div class="flashcard-arti">${s.wajib.arti}</div>
            <div class="flashcard-no">No. ${s.no} · ${s.kelompok}</div>
          </div>
          <div class="flashcard-face flashcard-back">
            <div class="flashcard-label">SIFAT MUHAL</div>
            <div class="flashcard-arab">${s.muhal.arab}</div>
            <div class="flashcard-latin">${s.muhal.latin}</div>
            <div class="flashcard-arti">${s.muhal.arti}</div>
            <div class="flashcard-no">No. ${s.no} · ${s.kelompok}</div>
          </div>
        </div>
      </div>
      <div class="flashcard-hint">Ketuk kartu untuk membalik</div>
      <div class="flashcard-nav">
        <button class="btn btn-outline btn-sm" onclick="Tabel.prevCard()" ${index === 0 ? 'disabled' : ''}>← Sebelumnya</button>
        <span class="flashcard-counter">${index + 1} / ${total}</span>
        <button class="btn btn-primary btn-sm" onclick="Tabel.nextCard()" ${index === total - 1 ? 'disabled' : ''}>Berikutnya →</button>
      </div>`;
  }

  function flipCard() {
    flashcardState.flipped = !flashcardState.flipped;
    updateFlashcardDOM();
  }

  function nextCard() {
    if (flashcardState.index < flashcardState.items.length - 1) {
      flashcardState.index++;
      flashcardState.flipped = false;
      updateFlashcardDOM();
    }
  }

  function prevCard() {
    if (flashcardState.index > 0) {
      flashcardState.index--;
      flashcardState.flipped = false;
      updateFlashcardDOM();
    }
  }

  function updateFlashcardDOM() {
    const container = document.querySelector(".flashcard-wrapper");
    if (!container) return;
    // Re-render the flashcard area
    const parent = container.parentElement;
    parent.innerHTML = renderFlashcardCurrent();
  }

  // ── Helper ─────────────────────────────────────────────────
  function getBadgeClass(kelompok) {
    switch (kelompok) {
      case "Nafsiyyah":   return "badge-nafsiyyah";
      case "Salbiyyah":   return "badge-salbiyyah";
      case "Ma'ani":      return "badge-maani";
      case "Ma'nawiyyah": return "badge-manawiyyah";
      default:            return "";
    }
  }

  // Public API
  return {
    renderTabelSifat,
    renderTabelRasul,
    renderHafalan,
    renderFlashcard,
    reveal,
    resetHafalan,
    flipCard,
    nextCard,
    prevCard,
    getBadgeClass
  };
})();

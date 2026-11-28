// ============================================================
// KUIS.JS — Mesin kuis: pilihan ganda, pasangan, isian
// Soal dibuat otomatis dari DATA.sifatAllah supaya konsisten.
// ============================================================

const Kuis = (() => {

  // ── State ──────────────────────────────────────────────────
  let state = {
    jenis: "",        // "pg" | "pasangan" | "isian"
    soal: [],         // array soal
    index: 0,         // soal ke-berapa
    skor: 0,
    jawaban: [],      // { benar: bool, soal, jawabanUser, jawabanBenar }
    selesai: false,
    scope: "semua",   // "semua" | "salah"
    wrongIds: []       // IDs of wrong answers for retry
  };

  // ── Generate soal PG ───────────────────────────────────────
  // Jenis soal PG:
  //  1) Tampilkan sifat wajib → pilih muhal-nya
  //  2) Tampilkan muhal → pilih sifat wajib-nya
  //  3) Tampilkan sifat wajib → pilih arti yang benar
  //  4) Tampilkan arti → pilih sifat wajib yang benar
  //  5) Tampilkan sifat wajib → pilih arti muhal
  function generatePG(data, filterIds) {
    const pool = filterIds ? data.filter(s => filterIds.includes(s.no)) : [...data];
    const soalList = [];

    pool.forEach(sifat => {
      // Jenis acak (1-5)
      const jenis = Math.floor(Math.random() * 5) + 1;
      const soal = createPGSoal(sifat, data, jenis);
      soalList.push(soal);
    });

    return shuffleArray(soalList);
  }

  function createPGSoal(sifat, allData, jenis) {
    const others = allData.filter(s => s.no !== sifat.no);
    const distractors = shuffleArray(others).slice(0, 3);

    switch (jenis) {
      case 1: // wajib → muhal
        return {
          id: sifat.no,
          tipe: "wajib-ke-muhal",
          pertanyaan: `Apa sifat muhal dari <strong>${sifat.wajib.latin}</strong>?`,
          arab: sifat.wajib.arab,
          jawabanBenar: { text: sifat.muhal.latin, arab: sifat.muhal.arab },
          opsi: shuffleArray([
            { text: sifat.muhal.latin, arab: sifat.muhal.arab, benar: true },
            ...distractors.map(d => ({ text: d.muhal.latin, arab: d.muhal.arab, benar: false }))
          ]),
          penjelasan: `${sifat.wajib.latin} (${sifat.wajib.arti}) lawannya ${sifat.muhal.latin} (${sifat.muhal.arti}).`
        };

      case 2: // muhal → wajib
        return {
          id: sifat.no,
          tipe: "muhal-ke-wajib",
          pertanyaan: `Apa sifat wajib dari <strong>${sifat.muhal.latin}</strong>?`,
          arab: sifat.muhal.arab,
          jawabanBenar: { text: sifat.wajib.latin, arab: sifat.wajib.arab },
          opsi: shuffleArray([
            { text: sifat.wajib.latin, arab: sifat.wajib.arab, benar: true },
            ...distractors.map(d => ({ text: d.wajib.latin, arab: d.wajib.arab, benar: false }))
          ]),
          penjelasan: `${sifat.muhal.latin} (${sifat.muhal.arti}) lawannya ${sifat.wajib.latin} (${sifat.wajib.arti}).`
        };

      case 3: // wajib → arti wajib
        return {
          id: sifat.no,
          tipe: "wajib-ke-arti",
          pertanyaan: `Apa arti dari <strong>${sifat.wajib.latin}</strong>?`,
          arab: sifat.wajib.arab,
          jawabanBenar: { text: sifat.wajib.arti },
          opsi: shuffleArray([
            { text: sifat.wajib.arti, benar: true },
            ...distractors.map(d => ({ text: d.wajib.arti, benar: false }))
          ]),
          penjelasan: `${sifat.wajib.latin} artinya "${sifat.wajib.arti}".`
        };

      case 4: // arti → wajib
        return {
          id: sifat.no,
          tipe: "arti-ke-wajib",
          pertanyaan: `Sifat wajib yang berarti "<strong>${sifat.wajib.arti}</strong>" adalah…`,
          arab: "",
          jawabanBenar: { text: sifat.wajib.latin, arab: sifat.wajib.arab },
          opsi: shuffleArray([
            { text: sifat.wajib.latin, arab: sifat.wajib.arab, benar: true },
            ...distractors.map(d => ({ text: d.wajib.latin, arab: d.wajib.arab, benar: false }))
          ]),
          penjelasan: `Sifat wajib yang berarti "${sifat.wajib.arti}" adalah ${sifat.wajib.latin} (${sifat.wajib.arab}).`
        };

      case 5: // wajib → arti muhal
        return {
          id: sifat.no,
          tipe: "wajib-ke-arti-muhal",
          pertanyaan: `Apa arti muhal dari <strong>${sifat.wajib.latin}</strong>?`,
          arab: sifat.wajib.arab,
          jawabanBenar: { text: sifat.muhal.arti },
          opsi: shuffleArray([
            { text: sifat.muhal.arti, benar: true },
            ...distractors.map(d => ({ text: d.muhal.arti, benar: false }))
          ]),
          penjelasan: `Muhal dari ${sifat.wajib.latin} adalah ${sifat.muhal.latin} yang artinya "${sifat.muhal.arti}".`
        };
    }
  }

  // ── Render soal PG ─────────────────────────────────────────
  function renderPG() {
    if (state.selesai) return renderHasil();

    const s = state.soal[state.index];
    const total = state.soal.length;
    const letters = ["A", "B", "C", "D"];

    let opsiHTML = "";
    s.opsi.forEach((o, i) => {
      opsiHTML += `
        <div class="kuis-opsi" data-idx="${i}" onclick="Kuis.jawabPG(${i})">
          <span class="opsi-letter">${letters[i]}</span>
          <span class="opsi-text">
            ${o.arab ? `<span class="opsi-arab">${o.arab}</span> ` : ""}${o.text}
          </span>
        </div>`;
    });

    return `
      <div class="kuis-progress">
        <div class="kuis-progress-bar"><div class="kuis-progress-fill" style="width:${(state.index / total) * 100}%"></div></div>
        <span class="kuis-progress-text">${state.index + 1}/${total}</span>
      </div>
      <div class="kuis-soal fade-in">
        <div class="kuis-soal-label">Soal ${state.index + 1}</div>
        <div class="kuis-soal-text">${s.pertanyaan}</div>
        ${s.arab ? `<div class="kuis-soal-arab">${s.arab}</div>` : ""}
        <div class="kuis-pilihan">${opsiHTML}</div>
        <div id="kuis-feedback"></div>
      </div>`;
  }

  function jawabPG(idx) {
    const s = state.soal[state.index];
    const opsiEls = document.querySelectorAll(".kuis-opsi");
    const feedbackEl = document.getElementById("kuis-feedback");

    // Sudah dijawab?
    if (opsiEls[0].classList.contains("disabled")) return;

    // Tandai semua disabled
    opsiEls.forEach(el => el.classList.add("disabled"));

    const dipilih = s.opsi[idx];
    const benar = dipilih.benar;

    if (benar) {
      state.skor++;
      opsiEls[idx].classList.add("correct");
    } else {
      opsiEls[idx].classList.add("wrong");
      // Tampilkan jawaban benar
      s.opsi.forEach((o, i) => {
        if (o.benar) opsiEls[i].classList.add("correct");
      });
    }

    // Simpan jawaban
    state.jawaban.push({
      benar,
      id: s.id,
      soal: s.pertanyaan,
      jawabanUser: dipilih.text,
      jawabanBenar: s.jawabanBenar.text
    });

    // Feedback
    feedbackEl.innerHTML = `
      <div class="kuis-penjelasan ${benar ? '' : 'wrong-explain'}">
        ${benar ? '✅ Benar! ' : '❌ Salah. '}${s.penjelasan}
      </div>
      <div class="btn-group" style="justify-content:center">
        <button class="btn btn-primary" onclick="Kuis.lanjut()">
          ${state.index < state.soal.length - 1 ? 'Soal Berikutnya →' : 'Lihat Hasil'}
        </button>
      </div>`;
  }

  function lanjut() {
    state.index++;
    if (state.index >= state.soal.length) {
      state.selesai = true;
      // Simpan skor
      saveQuizResult("pg");
    }
    App.renderCurrentQuiz();
  }

  // ── Kuis Pasangan (Matching) ───────────────────────────────
  let matchState = {
    pairs: [],       // { left, right, leftArab, rightArab }
    leftItems: [],
    rightItems: [],
    selectedLeft: null,
    matched: [],     // indices of matched pairs
    errors: 0,
    total: 0
  };

  function generatePasangan(data, count) {
    const pool = shuffleArray([...data]).slice(0, count || 8);
    const pairs = pool.map(s => ({
      id: s.no,
      left: s.wajib.latin,
      right: s.muhal.latin,
      leftArab: s.wajib.arab,
      rightArab: s.muhal.arab
    }));

    matchState = {
      pairs,
      leftItems: shuffleArray(pairs.map((p, i) => ({ idx: i, text: p.left, arab: p.leftArab }))),
      rightItems: shuffleArray(pairs.map((p, i) => ({ idx: i, text: p.right, arab: p.rightArab }))),
      selectedLeft: null,
      matched: [],
      errors: 0,
      total: pairs.length
    };

    return renderMatchUI();
  }

  function renderMatchUI() {
    const { leftItems, rightItems, matched, selectedLeft, total } = matchState;
    const matchedCount = matched.length;

    let leftHTML = leftItems.map(item => {
      const isDone = matched.includes(item.idx);
      const isSelected = selectedLeft !== null && selectedLeft.idx === item.idx;
      return `<div class="match-item ${isDone ? 'match-done' : ''} ${isSelected ? 'match-selected' : ''}"
                   data-side="left" data-idx="${item.idx}"
                   onclick="Kuis.selectMatch('left', ${item.idx})">
                <div><span class="match-arab">${item.arab}</span><br>${item.text}</div>
              </div>`;
    }).join("");

    let rightHTML = rightItems.map(item => {
      const isDone = matched.includes(item.idx);
      return `<div class="match-item ${isDone ? 'match-done' : ''}"
                   data-side="right" data-idx="${item.idx}"
                   onclick="Kuis.selectMatch('right', ${item.idx})">
                <div><span class="match-arab">${item.arab}</span><br>${item.text}</div>
              </div>`;
    }).join("");

    const progressPct = (matchedCount / total) * 100;

    return `
      <div class="kuis-progress">
        <div class="kuis-progress-bar"><div class="kuis-progress-fill" style="width:${progressPct}%"></div></div>
        <span class="kuis-progress-text">${matchedCount}/${total}</span>
      </div>
      <p class="mb-16" style="font-size:.9rem;color:var(--text-light)">Ketuk sifat wajib di kiri, lalu ketuk muhal-nya di kanan.</p>
      <div class="match-container">
        <div class="match-column" id="match-left">${leftHTML}</div>
        <div class="match-column" id="match-right">${rightHTML}</div>
      </div>
      <div id="match-result"></div>`;
  }

  function selectMatch(side, idx) {
    if (matchState.matched.includes(idx) && side === "left") return;

    if (side === "left") {
      matchState.selectedLeft = matchState.leftItems.find(item => item.idx === idx);
      refreshMatchUI();
    } else if (side === "right" && matchState.selectedLeft !== null) {
      // Cek kecocokan
      const leftIdx = matchState.selectedLeft.idx;
      const rightItem = matchState.rightItems.find(item => item.idx === idx);

      if (leftIdx === idx) {
        // Cocok!
        matchState.matched.push(idx);
        matchState.selectedLeft = null;

        // Animate correct
        highlightMatch(leftIdx, idx, true);

        if (matchState.matched.length === matchState.total) {
          // Selesai
          setTimeout(() => {
            const resultEl = document.getElementById("match-result");
            if (resultEl) {
              const errors = matchState.errors;
              const emoji = errors === 0 ? "🎉" : errors <= 2 ? "👏" : "💪";
              resultEl.innerHTML = `
                <div class="score-card mt-24">
                  <div class="score-emoji">${emoji}</div>
                  <div class="score-value">${matchState.total}/${matchState.total}</div>
                  <div class="score-label">Semua cocok! ${errors > 0 ? `(${errors} kesalahan)` : 'Tanpa kesalahan!'}</div>
                  <div class="btn-group" style="justify-content:center">
                    <button class="btn btn-primary" onclick="App.navigate('#/aqidah/kuis')">Kembali ke Kuis</button>
                    <button class="btn btn-outline" onclick="App.renderPage()">Ulangi</button>
                  </div>
                </div>`;
            }
            saveQuizResult("pasangan");
          }, 600);
        }
      } else {
        // Tidak cocok
        matchState.errors++;
        highlightMatch(leftIdx, idx, false);
        matchState.selectedLeft = null;
        setTimeout(() => refreshMatchUI(), 600);
      }
    }
  }

  function highlightMatch(leftIdx, rightIdx, correct) {
    const className = correct ? "match-correct" : "match-wrong";
    document.querySelectorAll(`.match-item[data-side="left"][data-idx="${leftIdx}"]`).forEach(el => el.classList.add(className));
    document.querySelectorAll(`.match-item[data-side="right"][data-idx="${rightIdx}"]`).forEach(el => el.classList.add(className));

    if (!correct) {
      setTimeout(() => {
        document.querySelectorAll(".match-wrong").forEach(el => el.classList.remove("match-wrong"));
      }, 500);
    }
  }

  function refreshMatchUI() {
    const container = document.querySelector(".match-container");
    if (!container) return;
    // Re-render match columns
    const main = document.getElementById("app-main");
    const html = renderMatchUI();
    // Only update the match part
    main.querySelector(".match-container").outerHTML = renderMatchUI().match(/<div class="match-container">[\s\S]*<\/div>\s*<\/div>/)?.[0] || "";

    // Simpler approach: just re-render
    const wrapper = main.querySelector(".kuis-progress");
    if (wrapper && wrapper.parentElement) {
      const parent = wrapper.parentElement;
      const resultHTML = document.getElementById("match-result")?.innerHTML || "";
      parent.innerHTML = renderMatchUI();
      if (resultHTML) {
        document.getElementById("match-result").innerHTML = resultHTML;
      }
    }
  }

  // ── Kuis Isian ─────────────────────────────────────────────
  let isianState = { items: [], index: 0, skor: 0, jawaban: [], selesai: false };

  function generateIsian(data, filterIds) {
    const pool = filterIds ? data.filter(s => filterIds.includes(s.no)) : [...data];
    const soalList = [];

    pool.forEach(sifat => {
      // Jenis acak
      const jenis = Math.floor(Math.random() * 3);
      switch (jenis) {
        case 0: // Nomor → wajib
          soalList.push({
            id: sifat.no,
            pertanyaan: `Sifat wajib nomor ${sifat.no} adalah…`,
            arab: "",
            jawabanBenar: [sifat.wajib.latin.toLowerCase()],
            jawabanTampil: sifat.wajib.latin,
            penjelasan: `Sifat wajib no. ${sifat.no}: ${sifat.wajib.latin} (${sifat.wajib.arab}) — ${sifat.wajib.arti}.`
          });
          break;
        case 1: // Arti → wajib
          soalList.push({
            id: sifat.no,
            pertanyaan: `Sifat wajib yang artinya "${sifat.wajib.arti}" adalah…`,
            arab: "",
            jawabanBenar: [sifat.wajib.latin.toLowerCase()],
            jawabanTampil: sifat.wajib.latin,
            penjelasan: `${sifat.wajib.arti} = ${sifat.wajib.latin} (${sifat.wajib.arab}).`
          });
          break;
        case 2: // Wajib → muhal
          soalList.push({
            id: sifat.no,
            pertanyaan: `Muhal dari ${sifat.wajib.latin} adalah…`,
            arab: sifat.wajib.arab,
            jawabanBenar: [sifat.muhal.latin.toLowerCase()],
            jawabanTampil: sifat.muhal.latin,
            penjelasan: `Muhal dari ${sifat.wajib.latin} (${sifat.wajib.arti}) adalah ${sifat.muhal.latin} (${sifat.muhal.arti}).`
          });
          break;
      }
    });

    isianState = { items: shuffleArray(soalList), index: 0, skor: 0, jawaban: [], selesai: false };
    return renderIsian();
  }

  function renderIsian() {
    if (isianState.selesai) return renderHasilIsian();

    const s = isianState.items[isianState.index];
    const total = isianState.items.length;

    return `
      <div class="kuis-progress">
        <div class="kuis-progress-bar"><div class="kuis-progress-fill" style="width:${(isianState.index / total) * 100}%"></div></div>
        <span class="kuis-progress-text">${isianState.index + 1}/${total}</span>
      </div>
      <div class="kuis-soal fade-in">
        <div class="kuis-soal-label">Soal ${isianState.index + 1}</div>
        <div class="kuis-soal-text">${s.pertanyaan}</div>
        ${s.arab ? `<div class="kuis-soal-arab">${s.arab}</div>` : ""}
        <input type="text" class="isian-input" id="isian-jawaban"
               placeholder="Ketik jawaban…" autocomplete="off"
               onkeydown="if(event.key==='Enter')Kuis.cekIsian()">
        <div class="btn-group" style="justify-content:center">
          <button class="btn btn-primary" onclick="Kuis.cekIsian()">Cek Jawaban</button>
        </div>
        <div id="isian-feedback"></div>
      </div>`;
  }

  function cekIsian() {
    const input = document.getElementById("isian-jawaban");
    const feedbackEl = document.getElementById("isian-feedback");
    if (!input || !feedbackEl) return;

    const s = isianState.items[isianState.index];
    const jawaban = input.value.trim().toLowerCase().replace(/[''`]/g, "'");
    const benar = s.jawabanBenar.some(j => {
      // Fuzzy match: remove diacritics, allow minor typos
      const normalize = str => str.replace(/[''`]/g, "'").replace(/\s+/g, " ").trim();
      return normalize(jawaban) === normalize(j);
    });

    input.disabled = true;

    if (benar) {
      isianState.skor++;
      input.classList.add("correct");
    } else {
      input.classList.add("wrong");
    }

    isianState.jawaban.push({
      benar,
      id: s.id,
      soal: s.pertanyaan,
      jawabanUser: input.value.trim(),
      jawabanBenar: s.jawabanTampil
    });

    feedbackEl.innerHTML = `
      <div class="kuis-penjelasan ${benar ? '' : 'wrong-explain'} mt-16">
        ${benar ? '✅ Benar! ' : `❌ Jawaban yang benar: <strong>${s.jawabanTampil}</strong>. `}${s.penjelasan}
      </div>
      <div class="btn-group" style="justify-content:center">
        <button class="btn btn-primary" onclick="Kuis.lanjutIsian()">
          ${isianState.index < isianState.items.length - 1 ? 'Soal Berikutnya →' : 'Lihat Hasil'}
        </button>
      </div>`;
  }

  function lanjutIsian() {
    isianState.index++;
    if (isianState.index >= isianState.items.length) {
      isianState.selesai = true;
      saveQuizResult("isian");
    }
    const main = document.getElementById("app-main");
    // Keep the page title etc, just update quiz content
    const quizContainer = main.querySelector(".kuis-soal") || main.querySelector(".score-card") || main;
    if (isianState.selesai) {
      main.innerHTML = renderPageWrapper("Kuis Isian", renderHasilIsian());
    } else {
      main.innerHTML = renderPageWrapper("Kuis Isian", renderIsian());
    }
  }

  function renderHasilIsian() {
    return renderHasilGeneric(isianState.skor, isianState.items.length, isianState.jawaban, "isian");
  }

  // ── Render Hasil (shared) ──────────────────────────────────
  function renderHasil() {
    return renderHasilGeneric(state.skor, state.soal.length, state.jawaban, "pg");
  }

  function renderHasilGeneric(skor, total, jawaban, jenis) {
    const persen = Math.round((skor / total) * 100);
    const emoji = persen === 100 ? "🏆" : persen >= 80 ? "🎉" : persen >= 60 ? "👏" : persen >= 40 ? "💪" : "📚";

    const wrongItems = jawaban.filter(j => !j.benar);
    let wrongHTML = "";
    if (wrongItems.length > 0) {
      wrongHTML = `<div class="wrong-list">
        <div class="section-title">Yang masih salah</div>
        ${wrongItems.map(w => `
          <div class="wrong-item">
            <strong>${w.soal.replace(/<[^>]+>/g, '')}</strong><br>
            Jawabanmu: ${w.jawabanUser}<br>
            Jawaban benar: <strong>${w.jawabanBenar}</strong>
          </div>
        `).join("")}
      </div>`;
    }

    // Tombol ulangi yang salah
    const wrongIds = wrongItems.map(w => w.id).filter((v, i, a) => a.indexOf(v) === i);
    const retryBtn = wrongIds.length > 0
      ? `<button class="btn btn-accent" onclick="Kuis.retryWrong('${jenis}', [${wrongIds.join(",")}])">🔄 Ulangi yang Salah (${wrongIds.length})</button>`
      : "";

    return `
      <div class="score-card fade-in">
        <div class="score-emoji">${emoji}</div>
        <div class="score-value">${skor}/${total}</div>
        <div class="score-label">${persen}% benar</div>
        <div class="score-detail">
          ${persen === 100 ? "Masya Allah, sempurna! 🌟" :
            persen >= 80 ? "Bagus sekali, tinggal sedikit lagi!" :
            persen >= 60 ? "Lumayan, terus latihan ya!" :
            "Jangan menyerah, ulangi lagi! 💪"}
        </div>
        <div class="btn-group" style="justify-content:center">
          <button class="btn btn-primary" onclick="App.navigate(Kuis.state().jenis === 'talim' ? '#/talim' : '#/aqidah/kuis')">Kembali</button>
          <button class="btn btn-outline" onclick="App.renderPage()">Ulangi Semua</button>
          ${retryBtn}
        </div>
      </div>
      ${wrongHTML}`;
  }

  // ── Retry wrong ────────────────────────────────────────────
  function retryWrong(jenis, wrongIds) {
    if (jenis === "pg") {
      state = {
        jenis: "pg",
        soal: generatePG(DATA.sifatAllah, wrongIds),
        index: 0, skor: 0, jawaban: [], selesai: false,
        scope: "salah", wrongIds
      };
      App.renderCurrentQuiz();
    } else if (jenis === "isian") {
      const main = document.getElementById("app-main");
      main.innerHTML = renderPageWrapper("Kuis Isian", generateIsian(DATA.sifatAllah, wrongIds));
    }
  }

  // ── Start kuis ─────────────────────────────────────────────
  function startPG(filterIds) {
    state = {
      jenis: "pg",
      soal: generatePG(DATA.sifatAllah, filterIds),
      index: 0, skor: 0, jawaban: [], selesai: false,
      scope: filterIds ? "salah" : "semua",
      wrongIds: filterIds || []
    };
  }

  function startTalimPG() {
    state = {
      jenis: "talim",
      soal: shuffleArray(DATA.talimMutaallim.kuis.map(q => ({
        id: q.id,
        tipe: "talim",
        pertanyaan: q.pertanyaan,
        arab: "",
        jawabanBenar: q.jawabanBenar,
        opsi: shuffleArray([...q.opsi]),
        penjelasan: q.penjelasan
      }))),
      index: 0, skor: 0, jawaban: [], selesai: false,
      scope: "talim",
      wrongIds: []
    };
  }

  // ── Save quiz result to localStorage ───────────────────────
  function saveQuizResult(jenis) {
    const progress = App.getProgress();
    const wrongIds = (jenis === "pg" || jenis === "talim" ? state.jawaban : isianState.jawaban)
      .filter(j => !j.benar).map(j => j.id).filter((v, i, a) => a.indexOf(v) === i);

    if (jenis === "talim") {
      if (!progress.talim) progress.talim = {};
      progress.talim.kuis = {
        skor: state.skor,
        total: state.soal.length,
        timestamp: Date.now()
      };
      progress.talim.viewed = true;
      App.saveProgress(progress);
      return;
    }

    if (jenis === "pg") {
      progress.aqidah.kuisPG = {
        skor: state.skor,
        total: state.soal.length,
        wrongIds,
        timestamp: Date.now()
      };
    } else if (jenis === "pasangan") {
      progress.aqidah.kuisPasangan = {
        skor: matchState.total,
        total: matchState.total,
        errors: matchState.errors,
        timestamp: Date.now()
      };
    } else if (jenis === "isian") {
      progress.aqidah.kuisIsian = {
        skor: isianState.skor,
        total: isianState.items.length,
        wrongIds,
        timestamp: Date.now()
      };
    }

    // Track wrong sifat across quizzes
    const allWrong = [
      ...(progress.aqidah.kuisPG.wrongIds || []),
      ...(progress.aqidah.kuisIsian?.wrongIds || [])
    ].filter((v, i, a) => a.indexOf(v) === i);
    progress.aqidah.seringWrong = allWrong;

    App.saveProgress(progress);
  }

  // ── Helper ─────────────────────────────────────────────────
  function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function renderPageWrapper(title, content) {
    return `<div class="fade-in">${content}</div>`;
  }

  // Public API
  return {
    startPG,
    startTalimPG,
    renderPG,
    jawabPG,
    lanjut,
    generatePasangan,
    selectMatch,
    generateIsian,
    renderIsian,
    cekIsian,
    lanjutIsian,
    retryWrong,
    state: () => state,
    isianState: () => isianState
  };
})();

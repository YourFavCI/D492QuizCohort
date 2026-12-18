(function () {
  "use strict";

  const cfg = window.TEACHBACK_CONFIG;
  firebase.initializeApp(cfg.firebaseConfig);
  const db = firebase.firestore();

  const params = new URLSearchParams(window.location.search);
  const sessionId = (params.get("session") || "").trim().toUpperCase();

  let sessionRef = null;
  let sessionData = null;
  let questions = [];
  let selectedOrigLetter = null;
  let questionStartMs = Date.now();

  const dom = {
    statusPill: document.getElementById("student-status-pill"),
    lockedView: document.getElementById("locked-view"),
    lockedReason: document.getElementById("locked-reason"),
    examView: document.getElementById("exam-view"),
    qProgressText: document.getElementById("q-progress-text"),
    qProgressFill: document.getElementById("q-progress-fill"),
    qText: document.getElementById("q-text"),
    qOptions: document.getElementById("q-options"),
    submitBtn: document.getElementById("submit-answer-btn"),
    resultsView: document.getElementById("student-results-view"),
    wipeNotice: document.getElementById("student-wipe-notice"),
    reportMeta: document.getElementById("student-report-meta"),
    scoreCount: document.getElementById("student-score-count"),
    domainBars: document.getElementById("student-domain-bars"),
    reviewList: document.getElementById("student-review-list"),
    printBtn: document.getElementById("student-print-btn")
  };

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function showLocked(msg) {
    dom.examView.classList.add("hidden");
    dom.resultsView.classList.add("hidden");
    dom.lockedView.classList.remove("hidden");
    dom.lockedReason.textContent = msg;
    dom.statusPill.textContent = "Locked";
    dom.statusPill.style.color = "#fca5a5";
  }

  function getTierColor(pct) {
    for (const t of cfg.domainTiers) {
      if (pct >= t.minPct) return t;
    }
    return cfg.domainTiers[cfg.domainTiers.length - 1];
  }

  async function init() {
    if (!sessionId) {
      showLocked("Missing session ID. Please use the exact teach-back link provided by your Course Instructor.");
      return;
    }

    sessionRef = db.collection("sessions").doc(sessionId);

    try {
      const snap = await sessionRef.get();
      if (!snap.exists) {
        showLocked("This teach-back link has expired or been permanently wiped.");
        return;
      }

      sessionData = snap.data();
      if (sessionData.status === "closed") {
        showLocked("This teach-back session has already ended.");
        return;
      }

      const bankById = {};
      (window.QUESTION_BANK || []).forEach((q) => { bankById[q.id] = q; });
      questions = (sessionData.questionIds || []).map((id) => bankById[id]).filter(Boolean);

      if (sessionData.status === "completed") {
        renderStudentResults();
        return;
      }

      dom.statusPill.textContent = "Live Session";
      dom.examView.classList.remove("hidden");
      renderCurrentQuestion();
    } catch (err) {
      showLocked("Unable to connect to the live session. Please refresh or check with your instructor.");
    }

    dom.submitBtn.addEventListener("click", handleSubmitAnswer);
    dom.printBtn.addEventListener("click", () => window.print());
  }

  function renderCurrentQuestion() {
    const answers = sessionData.answers || {};
    const idx = Object.keys(answers).length;

    if (idx >= questions.length) {
      completeSession();
      return;
    }

    const q = questions[idx];
    selectedOrigLetter = null;
    dom.submitBtn.disabled = true;
    dom.qProgressText.textContent = `Question ${idx + 1} of ${questions.length}`;
    dom.qProgressFill.style.width = `${Math.round((idx / questions.length) * 100)}%`;
    dom.qText.textContent = q.question;

    // Shuffle answer options while tracking original letter key
    const origKeys = shuffle(["A", "B", "C", "D"]);
    const displayLabels = ["A", "B", "C", "D"];

    dom.qOptions.innerHTML = origKeys
      .map((origKey, i) => `
        <button type="button" class="option-btn" data-orig="${origKey}">
          <span class="option-key">${displayLabels[i]}.</span>
          <span>${q.options[origKey]}</span>
        </button>
      `).join("");

    dom.qOptions.querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        dom.qOptions.querySelectorAll(".option-btn").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        selectedOrigLetter = btn.dataset.orig;
        dom.submitBtn.disabled = false;
      });
    });

    // Hidden timer recorded only for instructor pacing
    questionStartMs = Date.now();
  }

  async function handleSubmitAnswer() {
    if (!selectedOrigLetter) return;
    dom.submitBtn.disabled = true;

    const answers = sessionData.answers || {};
    const idx = Object.keys(answers).length;
    const q = questions[idx];
    const secondsSpent = Math.max(1, Math.round((Date.now() - questionStartMs) / 1000));
    const isCorrect = selectedOrigLetter === q.correct;

    const entry = {
      questionId: q.id,
      domainId: q.domainId,
      chosen: selectedOrigLetter,
      correct: q.correct,
      isCorrect: isCorrect,
      seconds: secondsSpent
    };

    sessionData.answers = { ...answers, [idx]: entry };
    sessionData.totalSeconds = (sessionData.totalSeconds || 0) + secondsSpent;

    await sessionRef.update({
      [`answers.${idx}`]: entry,
      totalSeconds: sessionData.totalSeconds,
      currentIndex: idx + 1
    });

    renderCurrentQuestion();
  }

  async function completeSession() {
    sessionData.status = "completed";
    sessionData.completedAt = new Date().toISOString();

    await sessionRef.update({
      status: "completed",
      completedAt: sessionData.completedAt
    });

    renderStudentResults();
  }

  function renderStudentResults() {
    dom.examView.classList.add("hidden");
    dom.resultsView.classList.remove("hidden");
    dom.statusPill.textContent = "Completed";
    dom.wipeNotice.textContent = cfg.notices.studentWipeNotice;

    const answers = Object.values(sessionData.answers || {});
    const totalQ = questions.length;
    const correctCount = answers.filter((a) => a.isCorrect).length;

    dom.scoreCount.textContent = `${correctCount} / ${totalQ}`;
    dom.reportMeta.textContent = `Completed ${new Date().toLocaleString()} | Session ID: ${sessionId}`;

    // Color-coded bars only (no Exemplary/Competent/Needs Review labels and no Pass/Fail)
    const domainStats = {};
    cfg.domains.forEach((d) => { domainStats[d.id] = { correct: 0, total: 0, name: d.name }; });
    answers.forEach((a) => {
      if (domainStats[a.domainId]) {
        domainStats[a.domainId].total++;
        if (a.isCorrect) domainStats[a.domainId].correct++;
      }
    });

    dom.domainBars.innerHTML = cfg.domains.map((d) => {
      const st = domainStats[d.id];
      const pct = st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0;
      const tier = getTierColor(pct);
      return `
        <div class="domain-row">
          <div class="domain-labels">
            <span><strong>Domain ${d.id}:</strong> ${d.name}</span>
            <span><strong>${st.correct} / ${st.total}</strong></span>
          </div>
          <div class="domain-track">
            <div class="domain-fill" style="width:${pct}%; background:${tier.color};"></div>
          </div>
        </div>
      `;
    }).join("");

    const bankById = {};
    (window.QUESTION_BANK || []).forEach((q) => { bankById[q.id] = q; });
    const missed = answers.filter((a) => !a.isCorrect);

    if (missed.length === 0) {
      dom.reviewList.innerHTML = `<p style="color:var(--green);">No missed questions in this session.</p>`;
      return;
    }

    dom.reviewList.innerHTML = missed.map((m, i) => {
      const q = bankById[m.questionId];
      return `
        <div class="review-item">
          <div><strong>${i + 1}. Domain ${m.domainId}:</strong> ${q ? q.question : "Question"}</div>
          <div style="margin-top:0.3rem; font-size:0.84rem; color:#fca5a5;">Your choice: ${q ? q.options[m.chosen] : m.chosen}</div>
          <div style="font-size:0.84rem; color:#6ee7b7;">Correct answer: ${q ? q.options[m.correct] : m.correct}</div>
          ${q && q.note ? `<div class="clue-line"><strong>Quick Clue:</strong> ${q.note}</div>` : ""}
        </div>
      `;
    }).join("");
  }

  document.addEventListener("DOMContentLoaded", init);
})();
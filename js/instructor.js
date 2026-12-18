(function () {
  "use strict";

  const cfg = window.TEACHBACK_CONFIG;
  firebase.initializeApp(cfg.firebaseConfig);
  const db = firebase.firestore();

  let currentSessionId = null;
  let unsubscribe = null;
  let currentData = null;

  const dom = {
    newBtn: document.getElementById("inst-new-session-btn"),
    idleView: document.getElementById("inst-idle-view"),
    sessionCard: document.getElementById("inst-session-card"),
    sessionIdText: document.getElementById("inst-session-id"),
    liveBadge: document.getElementById("inst-live-badge"),
    linkInput: document.getElementById("inst-student-link"),
    copyLinkBtn: document.getElementById("inst-copy-link-btn"),
    endDeleteBtn: document.getElementById("inst-end-delete-btn"),
    liveView: document.getElementById("inst-live-view"),
    progress: document.getElementById("inst-progress"),
    score: document.getElementById("inst-score"),
    passStatus: document.getElementById("inst-pass-status"),
    totalTime: document.getElementById("inst-total-time"),
    currentQBox: document.getElementById("inst-current-question-box"),
    resultsView: document.getElementById("inst-results-view"),
    wipeNotice: document.getElementById("inst-wipe-notice"),
    localNameInput: document.getElementById("inst-local-name"),
    printBtn: document.getElementById("inst-print-btn"),
    printStudentLine: document.getElementById("inst-print-student-line"),
    domainBars: document.getElementById("inst-domain-bars"),
    missedList: document.getElementById("inst-missed-list")
  };

  function generateSessionId() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let id = "";
    for (let i = 0; i < 6; i++) id += chars[Math.floor(Math.random() * chars.length)];
    return id;
  }

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function drawStratifiedQuestions() {
    const bank = window.QUESTION_BANK || [];
    const perDomain = cfg.rules.questionsPerDomain || 8;
    let drawn = [];

    cfg.domains.forEach((d) => {
      const pool = shuffle(bank.filter((q) => q.domainId === d.id));
      drawn.push(...pool.slice(0, perDomain));
    });

    return shuffle(drawn).map((q) => q.id);
  }

  function formatDuration(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}m ${s}s`;
  }

  function getTier(pct) {
    for (const t of cfg.domainTiers) {
      if (pct >= t.minPct) return t;
    }
    return cfg.domainTiers[cfg.domainTiers.length - 1];
  }

  async function startNewSession() {
    if (unsubscribe) unsubscribe();

    const sessionId = generateSessionId();
    const questionIds = drawStratifiedQuestions();
    const now = new Date();
    const expiresAt = new Date(now.getTime() + cfg.rules.sessionMaxHours * 60 * 60 * 1000);

    const payload = {
      sessionId: sessionId,
      status: "active",
      createdAt: now.toISOString(),
      expiresAt: expiresAt.toISOString(),
      completedAt: null,
      questionIds: questionIds,
      currentIndex: 0,
      totalSeconds: 0,
      answers: {}
    };

    await db.collection("sessions").doc(sessionId).set(payload);

    currentSessionId = sessionId;
    const baseUrl = window.location.href.replace(/instructor\.html.*$/i, "index.html");
    const studentUrl = `${baseUrl}?session=${sessionId}`;

    dom.idleView.classList.add("hidden");
    dom.sessionCard.classList.remove("hidden");
    dom.liveView.classList.remove("hidden");
    dom.resultsView.classList.add("hidden");

    dom.sessionIdText.textContent = sessionId;
    dom.linkInput.value = studentUrl;
    dom.localNameInput.value = "";
    dom.liveBadge.textContent = "Active - Ready for Student";
    dom.liveBadge.style.color = "#38bdf8";

    listenToSession(sessionId);
  }

  function listenToSession(sessionId) {
    const bankById = {};
    (window.QUESTION_BANK || []).forEach((q) => { bankById[q.id] = q; });

    unsubscribe = db.collection("sessions").doc(sessionId).onSnapshot((snap) => {
      if (!snap.exists) {
        dom.liveBadge.textContent = "Session Wiped";
        return;
      }

      currentData = snap.data();
      const answers = Object.values(currentData.answers || {});
      const totalQ = (currentData.questionIds || []).length;
      const answeredCount = answers.length;
      const correctCount = answers.filter((a) => a.isCorrect).length;

      dom.progress.textContent = `${answeredCount} / ${totalQ}`;
      dom.score.textContent = `${correctCount} / ${answeredCount}`;
      dom.totalTime.textContent = formatDuration(currentData.totalSeconds || 0);

      if (currentData.status === "completed") {
        const passed = correctCount >= cfg.rules.passThresholdCorrect;
        dom.passStatus.textContent = passed ? "PASS" : "NEEDS REVIEW";
        dom.passStatus.style.color = passed ? "#10b981" : "#ef4444";
        dom.liveBadge.textContent = "Completed - Save PDF & Wipe";
        dom.liveBadge.style.color = "#10b981";
        renderInstructorResults(answers, totalQ, bankById);
        return;
      }

      dom.passStatus.textContent = "In Progress";
      dom.passStatus.style.color = "#f8fafc";

      const nextQId = currentData.questionIds[answeredCount];
      const nextQ = bankById[nextQId];
      if (nextQ) {
        dom.currentQBox.innerHTML = `
          <div><strong>Live Q${answeredCount + 1} (Domain ${nextQ.domainId}):</strong> ${nextQ.question}</div>
          <div class="clue-line"><strong>Answer Key:</strong> ${nextQ.correct} (${nextQ.options[nextQ.correct]})</div>
        `;
      }
    });
  }

  function renderInstructorResults(answers, totalQ, bankById) {
    dom.resultsView.classList.remove("hidden");
    dom.wipeNotice.textContent = cfg.notices.instructorWipeNotice;

    // Domain Breakdown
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
      const tier = getTier(pct);
      return `
        <div class="domain-row">
          <div class="domain-labels">
            <span><strong>Domain ${d.id}:</strong> ${d.name}</span>
            <span>
              <strong>${st.correct} / ${st.total}</strong>
              <span class="pill" style="background:${tier.bg}; color:${tier.color}; margin-left:0.4rem;">${tier.label}</span>
            </span>
          </div>
          <div class="domain-track">
            <div class="domain-fill" style="width:${pct}%; background:${tier.color};"></div>
          </div>
        </div>
      `;
    }).join("");

    // Missed Questions + Per-Question Timing
    const missed = answers.filter((a) => !a.isCorrect);
    if (missed.length === 0) {
      dom.missedList.innerHTML = `<p style="color:var(--green);">No missed questions in this teach-back session.</p>`;
      return;
    }

    dom.missedList.innerHTML = missed.map((m, i) => {
      const q = bankById[m.questionId];
      const supp = (window.SUPPLEMENTAL_NOTES && q && window.SUPPLEMENTAL_NOTES[q.supplementalKey]) || null;
      return `
        <div class="review-item">
          <div style="display:flex; justify-content:space-between; gap:0.5rem;">
            <strong>${i + 1}. Domain ${m.domainId}</strong>
            <span style="font-family:var(--mono); font-size:0.78rem; color:var(--text-muted);">${m.seconds || 0}s</span>
          </div>
          <div style="margin-top:0.25rem;">${q ? q.question : "Question"}</div>
          <div style="margin-top:0.3rem; font-size:0.84rem; color:#fca5a5;">Student chose: ${m.chosen}${q ? " (" + q.options[m.chosen] + ")" : ""}</div>
          <div style="font-size:0.84rem; color:#6ee7b7;">Correct answer: ${m.correct}${q ? " (" + q.options[m.correct] + ")" : ""}</div>
          ${supp && supp.examTip ? `<div class="clue-line"><strong>Debrief Clue:</strong> ${supp.examTip}</div>` : ""}
        </div>
      `;
    }).join("");
  }

  async function endAndDeleteSession() {
    if (!currentSessionId) return;
    const ok = window.confirm(
      "End and permanently delete this anonymous session from Firebase? Make sure you have saved the PDF report first."
    );
    if (!ok) return;

    if (unsubscribe) unsubscribe();
    await db.collection("sessions").doc(currentSessionId).delete();

    currentSessionId = null;
    currentData = null;
    dom.sessionCard.classList.add("hidden");
    dom.liveView.classList.add("hidden");
    dom.resultsView.classList.add("hidden");
    dom.idleView.classList.remove("hidden");
  }

  function handlePrint() {
    const localName = (dom.localNameInput.value || "").trim();
    dom.printStudentLine.textContent = localName
      ? `Student: ${localName} | Date: ${new Date().toLocaleDateString()}`
      : `Date: ${new Date().toLocaleDateString()} | Session ID: ${currentSessionId}`;
    window.print();
  }

  document.addEventListener("DOMContentLoaded", () => {
    dom.newBtn.addEventListener("click", startNewSession);
    dom.copyLinkBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(dom.linkInput.value).then(() => {
        dom.copyLinkBtn.textContent = "Copied!";
        setTimeout(() => { dom.copyLinkBtn.textContent = "Copy Link"; }, 1800);
      });
    });
    dom.endDeleteBtn.addEventListener("click", endAndDeleteSession);
    dom.printBtn.addEventListener("click", handlePrint);
  });
})();
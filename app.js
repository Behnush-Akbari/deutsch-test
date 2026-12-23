// State
let completedDays = JSON.parse(localStorage.getItem("b2_completed_days") || "[]");
let currentPhase = "all";
let currentGLevel = "all";
let openGrammarId = null;
let currentVType = "all";
let currentSkill = "lesen";
let examIndex = { lesen: 0, hoeren: 0, schreiben: 0, sprechen: 0 };
let filteredVocab = [...APP_DATA.vocab];
let fcIndex = 0;
let timerInterval = null;
let timerSeconds = 240;

document.addEventListener("DOMContentLoaded", () => {
  setupNavigation();
  setupFilters();
  renderPlan();
  renderGrammar();
  renderVocab();
  renderExam();
  updateProgress();
});

function setupNavigation() {
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
}

function setupFilters() {
  document.querySelectorAll("[data-phase]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-phase]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentPhase = btn.dataset.phase;
      renderPlan();
    });
  });

  document.querySelectorAll("[data-glevel]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-glevel]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentGLevel = btn.dataset.glevel;
      openGrammarId = null;
      renderGrammar();
    });
  });

  document.querySelectorAll("[data-vtype]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-vtype]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentVType = btn.dataset.vtype;
      fcIndex = 0;
      renderVocab();
    });
  });

  document.querySelectorAll("[data-skill]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-skill]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentSkill = btn.dataset.skill;
      stopTimer();
      renderExam();
    });
  });
}

function toggleDay(day) {
  if (completedDays.includes(day)) {
    completedDays = completedDays.filter(d => d !== day);
  } else {
    completedDays.push(day);
  }
  localStorage.setItem("b2_completed_days", JSON.stringify(completedDays));
  renderPlan();
  updateProgress();
}

function updateProgress() {
  const total = APP_DATA.studyPlan.length;
  const done = completedDays.length;
  document.getElementById("progress-text").textContent = `${done} / ${total} روز`;
  document.getElementById("progress-bar-fill").style.width = `${(done / total) * 100}%`;
}

function renderPlan() {
  const grid = document.getElementById("plan-grid");
  const items = APP_DATA.studyPlan.filter(d => currentPhase === "all" || d.phase === currentPhase);
  grid.innerHTML = items.map(item => {
    const isDone = completedDays.includes(item.day);
    return `
      <div class="day-card ${isDone ? "completed" : ""}">
        <div class="day-card-header">
          <span class="day-badge">روز ${item.day} • ${item.phase}</span>
          <label class="day-check">
            <input type="checkbox" ${isDone ? "checked" : ""} onchange="toggleDay(${item.day})" />
            انجام شد
          </label>
        </div>
        <h3>${item.title}</h3>
        <ul class="day-tasks">
          ${item.tasks.map(t => `<li>${t}</li>`).join("")}
        </ul>
      </div>
    `;
  }).join("");
}

function toggleGrammar(id) {
  openGrammarId = openGrammarId === id ? null : id;
  renderGrammar();
}

function renderGrammar() {
  const list = document.getElementById("grammar-list");
  const query = (document.getElementById("grammar-search")?.value || "").trim().toLowerCase();

  const items = APP_DATA.grammar.filter(g => {
    const levelMatch = currentGLevel === "all" || g.level === currentGLevel;
    const textMatch = !query || g.title.toLowerCase().includes(query) || g.summary.toLowerCase().includes(query);
    return levelMatch && textMatch;
  });

  if (items.length === 0) {
    list.innerHTML = `<p style="color:var(--text-muted);text-align:center;padding:20px;">موردی یافت نشد.</p>`;
    return;
  }

  list.innerHTML = items.map((g, idx) => {
    const isOpen = openGrammarId === g.id;
    return `
      <div class="grammar-item ${isOpen ? "open" : ""}">
        <button class="grammar-trigger" onclick="toggleGrammar('${g.id}')">
          <div class="grammar-trigger-left">
            <span class="badge">${g.level}</span>
            <span>${idx + 1}. ${g.title}</span>
          </div>
          <span class="chevron">▼</span>
        </button>
        <div class="grammar-body">
          <p class="grammar-summary">${g.summary}</p>
          ${g.examples.map(ex => `
            <div class="example-box">
              <div class="example-de" dir="ltr">${ex.de}</div>
              <div class="example-fa">${ex.fa}</div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }).join("");
}

function renderVocab() {
  filteredVocab = APP_DATA.vocab.filter(v => currentVType === "all" || v.type === currentVType);
  if (filteredVocab.length === 0) return;

  const card = filteredVocab[fcIndex];
  document.getElementById("flashcard").classList.remove("flipped");
  document.getElementById("fc-badge").textContent = `${card.level} • ${card.type}`;
  document.getElementById("fc-de").textContent = card.de;
  document.getElementById("fc-fa").textContent = card.fa;
  document.getElementById("fc-ex").textContent = card.example;
  document.getElementById("fc-counter").textContent = `${fcIndex + 1} / ${filteredVocab.length}`;

  const container = document.getElementById("vocab-table-container");
  container.innerHTML = filteredVocab.map(v => `
    <div class="vocab-item">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
        <strong dir="ltr" style="color:#93c5fd;">${v.de}</strong>
        <span class="badge">${v.level}</span>
      </div>
      <div style="font-size:0.9rem;margin-bottom:4px;">${v.fa}</div>
      <div dir="ltr" style="font-size:0.8rem;color:var(--text-muted);">${v.example}</div>
    </div>
  `).join("");
}

function flipCard() { document.getElementById("flashcard").classList.toggle("flipped"); }
function nextCard() { fcIndex = (fcIndex + 1) % filteredVocab.length; renderVocab(); }
function prevCard() { fcIndex = (fcIndex - 1 + filteredVocab.length) % filteredVocab.length; renderVocab(); }

function speakGerman(text) {
  if (!("speechSynthesis" in window)) {
    alert("مرورگر شما از پخش صوت پشتیبانی نمی‌کند.");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "de-DE";
  utterance.rate = 0.92;
  window.speechSynthesis.speak(utterance);
}

function setExamItem(val) {
  examIndex[currentSkill] = parseInt(val, 10);
  stopTimer();
  renderExam();
}

function stepExam(delta) {
  const list = EXAM_DATA[currentSkill];
  examIndex[currentSkill] = (examIndex[currentSkill] + delta + list.length) % list.length;
  stopTimer();
  renderExam();
}

function renderExam() {
  const container = document.getElementById("exam-content");
  const list = EXAM_DATA[currentSkill];
  const idx = examIndex[currentSkill];
  const item = list[idx];

  const toolbar = `
    <div class="exam-toolbar">
      <select class="exam-select" onchange="setExamItem(this.value)">
        ${list.map((it, i) => `<option value="${i}" ${i === idx ? "selected" : ""}>${it.title}</option>`).join("")}
      </select>
      <div style="display:flex;gap:8px;align-items:center;">
        <button class="btn-secondary" onclick="stepExam(-1)">قبلی</button>
        <span style="font-size:0.85rem;color:var(--text-muted);">${idx + 1} از ${list.length}</span>
        <button class="btn-primary" onclick="stepExam(1)">بعدی</button>
      </div>
    </div>
  `;

  if (currentSkill === "lesen") {
    container.innerHTML = toolbar + `
      <h3>${item.title}</h3>
      <div class="passage-box" dir="ltr">${item.passage}</div>
      ${item.qs.map((q, qi) => `
        <div class="question-block">
          <p dir="ltr"><strong>${qi + 1}. ${q[0]}</strong></p>
          ${q[1].map((opt, oi) => `
            <label class="option-label" dir="ltr" onclick="checkAnswer(this, ${oi === q[2]})">
              <input type="radio" name="lq_${idx}_${qi}" /> ${opt}
            </label>
          `).join("")}
        </div>
      `).join("")}
    `;
  } else if (currentSkill === "hoeren") {
    container.innerHTML = toolbar + `
      <h3>${item.title}</h3>
      <p style="color:var(--text-muted);margin:8px 0;">برای شنیدن فایل صوتی آلمانی کلیک کنید:</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button class="speak-btn" onclick="speakGerman(EXAM_DATA.hoeren[${idx}].audioText)">▶️ پخش صوت (Deutsch)</button>
        <button class="btn-secondary" onclick="window.speechSynthesis.cancel()">⏹️ توقف</button>
      </div>
      ${item.questions.map((q, qi) => `
        <div class="question-block">
          <p dir="ltr"><strong>${q.q}</strong></p>
          ${q.options.map((opt, oi) => `
            <label class="option-label" dir="ltr" onclick="checkAnswer(this, ${oi === q.correct})">
              <input type="radio" name="hq_${idx}_${qi}" /> ${opt}
            </label>
          `).join("")}
        </div>
      `).join("")}
    `;
  } else if (currentSkill === "schreiben") {
    container.innerHTML = toolbar + `
      <span class="badge" style="margin-bottom:8px;display:inline-block;">${item.type}</span>
      <h3>${item.title}</h3>
      <p style="margin-top:8px;">${item.prompt}</p>
      <textarea id="writing-input" class="writing-area" dir="ltr" placeholder="Schreiben Sie hier Ihren Text..." oninput="countWords()"></textarea>
      <div style="margin-top:8px;font-size:0.9rem;color:var(--accent);">تعداد کلمات: <strong id="word-count">0</strong> (هدف B2: حداقل ۱۵۰ کلمه)</div>
      <div class="redemittel-list">
        <strong>جملات طلایی پیشنهادی (Redemittel):</strong>
        <ul dir="ltr">
          <li>Ich möchte mich zu dem Thema ... äußern, da ich es für sehr aktuell halte.</li>
          <li>Einerseits bietet ... den Vorteil, dass ..., andererseits darf man nicht vergessen, dass ...</li>
          <li>Meiner Meinung nach wäre eine sinnvolle Lösung, ...</li>
          <li>Zusammenfassend lässt sich sagen, dass ...</li>
        </ul>
      </div>
    `;
  } else if (currentSkill === "sprechen") {
    container.innerHTML = toolbar + `
      <span class="badge" style="margin-bottom:8px;display:inline-block;">${item.type}</span>
      <h3>${item.title}</h3>
      <div class="passage-box">${item.prompt}</div>
      <div class="timer-box">
        <span>⏱️ تایمر تمرین: <strong id="timer-display">04:00</strong></span>
        <button class="btn-primary" style="padding:5px 12px;" onclick="startTimer(240)">شروع ۴ دقیقه</button>
        <button class="btn-secondary" style="padding:5px 12px;" onclick="stopTimer()">توقف</button>
      </div>
      <div class="redemittel-list">
        <strong>جملات کلیدی برای ارائه و بحث (Redemittel):</strong>
        <ul dir="ltr">
          <li>Mein Vortrag gliedert sich in folgende Punkte: Zunächst..., dann..., und zum Schluss...</li>
          <li>Ich bin fest davon überzeugt, dass...</li>
          <li>Da muss ich dir leider widersprechen, weil...</li>
          <li>Könnten wir uns darauf einigen, dass...?</li>
        </ul>
      </div>
    `;
  }
}

function checkAnswer(label, isCorrect) {
  const parent = label.parentElement;
  parent.querySelectorAll(".option-label").forEach(l => l.classList.remove("correct", "wrong"));
  label.classList.add(isCorrect ? "correct" : "wrong");
}

function countWords() {
  const text = document.getElementById("writing-input").value.trim();
  const count = text ? text.split(/\s+/).length : 0;
  document.getElementById("word-count").textContent = count;
}

function startTimer(sec) {
  stopTimer();
  timerSeconds = sec;
  updateTimerUI();
  timerInterval = setInterval(() => {
    timerSeconds--;
    updateTimerUI();
    if (timerSeconds <= 0) stopTimer();
  }, 1000);
}

function stopTimer() {
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = null;
}

function updateTimerUI() {
  const el = document.getElementById("timer-display");
  if (!el) return;
  const m = String(Math.floor(timerSeconds / 60)).padStart(2, "0");
  const s = String(timerSeconds % 60).padStart(2, "0");
  el.textContent = `${m}:${s}`;
}

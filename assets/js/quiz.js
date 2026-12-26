const QUIZ_SELECTION_KEY = "thermoRevisionQuizSelection";

let quizState = { subject: "thermo", chapter: "all", answered: {} };

function quizSaveSelection() {
  try {
    localStorage.setItem(QUIZ_SELECTION_KEY, JSON.stringify({ subject: quizState.subject, chapter: quizState.chapter }));
  } catch (e) {}
}

function quizRestoreSelection() {
  try {
    const saved = JSON.parse(localStorage.getItem(QUIZ_SELECTION_KEY));
    if (!saved || (saved.subject !== "thermo" && saved.subject !== "meca")) return;
    quizState.subject = saved.subject;
    const data = quizDataForSubject(saved.subject);
    quizState.chapter = saved.chapter === "all" || data[saved.chapter] ? saved.chapter : "all";
  } catch (e) {}
}

function quizDataForSubject(subject) {
  if (subject === "meca") return typeof MECA_QUIZ !== "undefined" ? MECA_QUIZ : {};
  return QUIZ;
}

function quizData() {
  return quizDataForSubject(quizState.subject);
}

function quizChapters() {
  return Object.keys(quizData()).sort();
}

function quizChapterLabel(chapter) {
  return quizState.subject === "meca" ? "CM " + String(chapter).replace(/^cm/, "") : "Chapitre " + chapter;
}

function quizEntryKey(entry) {
  return entry.subject + "-" + entry.chapter + "-" + entry.index;
}

function quizBuildList() {
  const list = [];
  quizChapters().forEach(function (ch) {
    if (quizState.chapter === "all" || String(quizState.chapter) === String(ch)) {
      quizData()[ch].forEach(function (item, idx) {
        list.push({ subject: quizState.subject, chapter: ch, index: idx, item: item });
      });
    }
  });
  return list;
}

function quizRenderSubjectSelector() {
  const sel = document.getElementById("quiz-subjects");
  if (!sel) return;
  sel.innerHTML = '<span class="chip" data-subject="thermo">🌡️ Thermodynamique</span>' +
    '<span class="chip" data-subject="meca">🛠️ Mécanique</span>';
  sel.querySelectorAll(".chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      quizState.subject = chip.dataset.subject;
      quizState.chapter = "all";
      quizState.answered = {};
      quizSaveSelection();
      quizRenderSelector();
      quizRender();
    });
  });
}

function quizRenderSelector() {
  quizRenderSubjectSelector();
  const sel = document.getElementById("quiz-chapters");
  let html = '<span class="chip" data-ch="all">Tous les chapitres</span>';
  quizChapters().forEach(function (ch) {
    html += '<span class="chip" data-ch="' + ch + '">' + quizChapterLabel(ch) + "</span>";
  });
  sel.innerHTML = html;
  sel.querySelectorAll(".chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      quizState.chapter = chip.dataset.ch;
      quizState.answered = {};
      quizSaveSelection();
      quizRenderSelector();
      quizRender();
    });
  });
  quizHighlightSelector();
}

function quizHighlightSelector() {
  document.querySelectorAll("#quiz-subjects .chip").forEach(function (chip) {
    chip.classList.toggle("active", chip.dataset.subject === quizState.subject);
  });
  document.querySelectorAll("#quiz-chapters .chip").forEach(function (chip) {
    chip.classList.toggle("active", chip.dataset.ch === String(quizState.chapter));
  });
}

function quizRender() {
  const list = quizBuildList();
  const container = document.getElementById("quiz-container");
  container.innerHTML = "";
  list.forEach(function (entry, pos) {
    const key = quizEntryKey(entry);
    const div = document.createElement("div");
    div.className = "quiz-question";
    div.id = "q-" + key;
    const badge = entry.subject === "meca" ? "CM " + String(entry.chapter).replace(/^cm/, "") : "chap. " + entry.chapter;
    let html = '<div class="qtext">' + (pos + 1) + ". " + entry.item.q +
      ' <span class="qc">' + badge + "</span></div>";
    entry.item.choices.forEach(function (choice, i) {
      html += '<button class="quiz-choice" data-key="' + key + '" data-choice="' + i + '">' + choice + "</button>";
    });
    html += '<div class="quiz-feedback" id="fb-' + key + '"></div>';
    div.innerHTML = html;
    container.appendChild(div);
  });
  container.querySelectorAll(".quiz-choice").forEach(function (btn) {
    btn.addEventListener("click", function () { quizAnswer(btn); });
  });
  document.getElementById("quiz-score").textContent = "";
  renderMath();
  quizRestoreAnswered();
}

function quizRestoreAnswered() {
  Object.keys(quizState.answered).forEach(function (key) {
    const record = quizState.answered[key];
    quizPaint(key, record.choice, false);
  });
  quizUpdateScore();
}

function quizPaint(key, choice, animate) {
  const entry = quizFind(key);
  if (!entry || !entry.item) return;
  const qDiv = document.getElementById("q-" + key);
  if (!qDiv) return;
  qDiv.querySelectorAll(".quiz-choice").forEach(function (btn) {
    const i = Number(btn.dataset.choice);
    btn.disabled = true;
    if (i === entry.item.answer) btn.classList.add("correct");
    if (i === choice && choice !== entry.item.answer) btn.classList.add("wrong");
  });
  const fb = document.getElementById("fb-" + key);
  const ok = choice === entry.item.answer;
  fb.className = "quiz-feedback show " + (ok ? "ok" : "ko");
  fb.innerHTML = (ok ? "<strong>✓ Correct.</strong> " : "<strong>✗ Incorrect.</strong> ") + entry.item.explain;
  renderMath();
}

function quizFind(key) {
  const parts = key.split("-");
  if (parts.length === 2) {
    return { subject: "thermo", chapter: parts[0], item: QUIZ[parts[0]][Number(parts[1])] };
  }
  const subject = parts[0];
  const chapter = parts[1];
  const idx = Number(parts[2]);
  const data = quizDataForSubject(subject);
  return { subject: subject, chapter: chapter, item: data[chapter] ? data[chapter][idx] : undefined };
}

function quizAnswer(btn) {
  const key = btn.dataset.key;
  if (quizState.answered[key]) return;
  const choice = Number(btn.dataset.choice);
  quizState.answered[key] = { choice: choice };
  quizPaint(key, choice, true);
  quizUpdateScore();
  quizMaybeSave();
}

function quizUpdateScore() {
  const list = quizBuildList();
  let correct = 0;
  let answered = 0;
  const perChapter = {};
  list.forEach(function (entry) {
    const key = quizEntryKey(entry);
    const group = entry.subject + "-" + entry.chapter;
    if (!perChapter[group]) perChapter[group] = { subject: entry.subject, chapter: entry.chapter, correct: 0, answered: 0, total: 0 };
    perChapter[group].total++;
    const record = quizState.answered[key];
    if (record) {
      answered++;
      perChapter[group].answered++;
      if (record.choice === entry.item.answer) {
        correct++;
        perChapter[group].correct++;
      }
    }
  });
  const scoreDiv = document.getElementById("quiz-score");
  if (answered === 0) {
    scoreDiv.textContent = "";
  } else {
    scoreDiv.innerHTML = "Score : " + correct + " / " + answered + " question" + (answered > 1 ? "s" : "") +
      " répondue" + (answered > 1 ? "s" : "") + " (" + list.length + " dans cette sélection)";
  }
  return perChapter;
}

function quizMaybeSave() {
  const perChapter = quizUpdateScore();
  Object.keys(perChapter).forEach(function (group) {
    const stat = perChapter[group];
    if (stat.answered === stat.total && stat.total > 0) {
      const saveKey = stat.subject === "meca" ? "meca-" + stat.chapter : Number(stat.chapter);
      saveQuizScore(saveKey, stat.correct, stat.total);
    }
  });
}

function quizApplyHash() {
  const hash = location.hash.replace(/^#/, "");
  if (hash === "meca") {
    quizState.subject = "meca";
    quizState.chapter = "all";
  } else if (hash.indexOf("meca-") === 0) {
    const chapter = hash.slice(5);
    quizState.subject = "meca";
    quizState.chapter = quizDataForSubject("meca")[chapter] ? chapter : "all";
  } else if (hash.indexOf("chap") === 0) {
    const chapter = hash.slice(4);
    quizState.subject = "thermo";
    quizState.chapter = QUIZ[chapter] ? chapter : "all";
  } else {
    quizRestoreSelection();
    return;
  }
  quizSaveSelection();
}

document.addEventListener("DOMContentLoaded", function () {
  quizApplyHash();
  quizRenderSelector();
  quizRender();
  const reset = document.getElementById("quiz-reset");
  if (reset) reset.addEventListener("click", function () {
    quizState.answered = {};
    quizRender();
  });
});

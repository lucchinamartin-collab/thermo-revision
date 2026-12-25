let quizState = { chapter: "all", answered: {} };

function quizChapters() {
  return Object.keys(QUIZ).map(Number).sort();
}

function quizBuildList() {
  const list = [];
  quizChapters().forEach(function (ch) {
    if (quizState.chapter === "all" || quizState.chapter === ch) {
      QUIZ[ch].forEach(function (item, idx) {
        list.push({ chapter: ch, index: idx, item: item });
      });
    }
  });
  return list;
}

function quizRenderSelector() {
  const sel = document.getElementById("quiz-chapters");
  let html = '<span class="chip" data-ch="all">Tous les chapitres</span>';
  quizChapters().forEach(function (ch) {
    html += '<span class="chip" data-ch="' + ch + '">Chapitre ' + ch + "</span>";
  });
  sel.innerHTML = html;
  sel.querySelectorAll(".chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      quizState.chapter = chip.dataset.ch === "all" ? "all" : Number(chip.dataset.ch);
      quizState.answered = {};
      quizRenderSelector();
      quizRender();
    });
  });
  quizHighlightSelector();
}

function quizHighlightSelector() {
  document.querySelectorAll("#quiz-chapters .chip").forEach(function (chip) {
    const ch = chip.dataset.ch === "all" ? "all" : Number(chip.dataset.ch);
    chip.classList.toggle("active", ch === quizState.chapter);
  });
}

function quizRender() {
  const list = quizBuildList();
  const container = document.getElementById("quiz-container");
  container.innerHTML = "";
  list.forEach(function (entry, pos) {
    const key = entry.chapter + "-" + entry.index;
    const div = document.createElement("div");
    div.className = "quiz-question";
    div.id = "q-" + key;
    let html = '<div class="qtext">' + (pos + 1) + ". " + entry.item.q +
      ' <span class="qc">chap. ' + entry.chapter + "</span></div>";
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
  if (!entry) return;
  const qDiv = document.getElementById("q-" + key);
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
  const ch = Number(parts[0]);
  const idx = Number(parts[1]);
  return { chapter: ch, item: QUIZ[ch][idx] };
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
  let correct = 0, answered = 0;
  const perChapter = {};
  list.forEach(function (entry) {
    const key = entry.chapter + "-" + entry.index;
    if (!perChapter[entry.chapter]) perChapter[entry.chapter] = { correct: 0, answered: 0, total: 0 };
    perChapter[entry.chapter].total++;
    const record = quizState.answered[key];
    if (record) {
      answered++;
      perChapter[entry.chapter].answered++;
      if (record.choice === entry.item.answer) {
        correct++;
        perChapter[entry.chapter].correct++;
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
  Object.keys(perChapter).forEach(function (ch) {
    const stat = perChapter[ch];
    if (stat.answered === stat.total && stat.total > 0) {
      saveQuizScore(Number(ch), stat.correct, stat.total);
    }
  });
}

document.addEventListener("DOMContentLoaded", function () {
  const hash = location.hash.replace("#chap", "");
  if (hash && QUIZ[Number(hash)]) quizState.chapter = Number(hash);
  quizRenderSelector();
  quizRender();
  document.getElementById("quiz-reset").addEventListener("click", function () {
    quizState.answered = {};
    quizRender();
  });
});

const STORE_KEY = "thermoRevisionProgress";

function defaultProgress() {
  return { chapters: {}, quizzes: {}, cards: {} };
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return defaultProgress();
    const parsed = JSON.parse(raw);
    return Object.assign(defaultProgress(), parsed);
  } catch (e) {
    return defaultProgress();
  }
}

function saveProgress(p) {
  localStorage.setItem(STORE_KEY, JSON.stringify(p));
}

function setChapterRead(num, read) {
  const p = loadProgress();
  p.chapters[num] = read;
  saveProgress(p);
}

function isChapterRead(num) {
  return !!loadProgress().chapters[num];
}

function saveQuizScore(num, score, total) {
  const p = loadProgress();
  const prev = p.quizzes[num];
  if (!prev || score > prev.score) {
    p.quizzes[num] = { score: score, total: total, date: new Date().toISOString() };
  }
  saveProgress(p);
}

function saveCardsStats(num, known, total) {
  const p = loadProgress();
  p.cards[num] = { known: known, total: total };
  saveProgress(p);
}

function renderMath() {
  if (typeof renderMathInElement === "undefined") return;
  renderMathInElement(document.body, {
    delimiters: [
      { left: "\\(", right: "\\)", display: false },
      { left: "\\[", right: "\\]", display: true },
      { left: "$$", right: "$$", display: true }
    ],
    throwOnError: false
  });
}

function setupReadButton() {
  const btn = document.getElementById("read-toggle");
  if (!btn) return;
  const num = btn.dataset.chapter;
  const refresh = function () {
    const read = isChapterRead(num);
    btn.textContent = read ? "✓ Chapitre marqué comme lu (cliquer pour annuler)" : "Marquer ce chapitre comme lu";
    btn.classList.toggle("green", read);
  };
  btn.addEventListener("click", function () {
    setChapterRead(num, !isChapterRead(num));
    refresh();
  });
  refresh();
}

function setupNav() {
  const page = document.body.dataset.page;
  document.querySelectorAll(".topnav a.navlink").forEach(function (a) {
    if (a.dataset.nav === page) a.classList.add("active");
  });
}

document.addEventListener("DOMContentLoaded", function () {
  setupNav();
  setupReadButton();
  renderMath();
});

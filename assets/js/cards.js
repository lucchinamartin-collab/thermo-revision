const CARDS_SELECTION_KEY = "thermoRevisionCardsSelection";

let cardState = { subject: "thermo", chapter: "1", index: 0, known: 0, flipped: false, finished: false };

function cardsSaveSelection() {
  try {
    localStorage.setItem(CARDS_SELECTION_KEY, JSON.stringify({ subject: cardState.subject, chapter: cardState.chapter }));
  } catch (e) {}
}

function cardsRestoreSelection() {
  try {
    const saved = JSON.parse(localStorage.getItem(CARDS_SELECTION_KEY));
    if (!saved || (saved.subject !== "thermo" && saved.subject !== "meca")) return;
    cardState.subject = saved.subject;
    const data = cardsDataForSubject(saved.subject);
    const chapters = Object.keys(data).sort();
    cardState.chapter = data[saved.chapter] ? saved.chapter : chapters[0];
  } catch (e) {}
}

function cardsDataForSubject(subject) {
  if (subject === "meca") return typeof MECA_FLASHCARDS !== "undefined" ? MECA_FLASHCARDS : {};
  return FLASHCARDS;
}

function cardsData() {
  return cardsDataForSubject(cardState.subject);
}

function cardsChapters() {
  return Object.keys(cardsData()).sort();
}

function cardsChapterLabel(chapter) {
  return cardState.subject === "meca" ? "CM " + String(chapter).replace(/^cm/, "") : "Chapitre " + chapter;
}

function cardsProgressKey() {
  return cardState.subject === "meca" ? "meca-" + cardState.chapter : Number(cardState.chapter);
}

function cardsQuizHash() {
  return cardState.subject === "meca" ? "#meca-" + cardState.chapter : "#chap" + cardState.chapter;
}

function cardsRenderSubjectSelector() {
  const sel = document.getElementById("cards-subjects");
  if (!sel) return;
  sel.innerHTML = '<span class="chip" data-subject="thermo">🌡️ Thermodynamique</span>' +
    '<span class="chip" data-subject="meca">🛠️ Mécanique</span>';
  sel.querySelectorAll(".chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      cardState.subject = chip.dataset.subject;
      cardState.chapter = cardsChapters()[0];
      cardState.index = 0;
      cardState.known = 0;
      cardState.flipped = false;
      cardState.finished = false;
      cardsSaveSelection();
      cardsRenderSelector();
      cardsRender();
    });
  });
}

function cardsRenderSelector() {
  cardsRenderSubjectSelector();
  const sel = document.getElementById("cards-chapters");
  let html = "";
  cardsChapters().forEach(function (ch) {
    html += '<span class="chip" data-ch="' + ch + '">' + cardsChapterLabel(ch) + " (" + cardsData()[ch].length + " cartes)</span>";
  });
  sel.innerHTML = html;
  sel.querySelectorAll(".chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      cardState.chapter = chip.dataset.ch;
      cardState.index = 0;
      cardState.known = 0;
      cardState.flipped = false;
      cardState.finished = false;
      cardsSaveSelection();
      cardsRenderSelector();
      cardsRender();
    });
  });
  sel.querySelectorAll(".chip").forEach(function (chip) {
    chip.classList.toggle("active", chip.dataset.ch === String(cardState.chapter));
  });
  document.querySelectorAll("#cards-subjects .chip").forEach(function (chip) {
    chip.classList.toggle("active", chip.dataset.subject === cardState.subject);
  });
}

function cardsRender() {
  const area = document.getElementById("cards-area");
  const chapters = cardsChapters();
  if (!cardsData()[cardState.chapter] && chapters.length) cardState.chapter = chapters[0];
  const cards = cardsData()[cardState.chapter] || [];
  if (cardState.finished || cardState.index >= cards.length) {
    cardState.finished = true;
    saveCardsStats(cardsProgressKey(), cardState.known, cards.length);
    const pct = cards.length ? Math.round(100 * cardState.known / cards.length) : 0;
    area.innerHTML =
      '<div class="card" style="text-align:center;">' +
      "<h3>Session terminée — " + cardsChapterLabel(cardState.chapter) + "</h3>" +
      '<p style="font-size:1.2rem;"><strong>' + cardState.known + " / " + cards.length + "</strong> cartes sues (" + pct + " %)</p>" +
      "<p>" + (pct >= 80 ? "Excellent ! Passez au quiz pour vérifier que vous savez aussi raisonner." : "Revoyez les cartes manquées dans le cours, puis refaites une session : la répétition espacée fait la différence.") + "</p>" +
      '<p><button class="btn" id="cards-restart">↺ Recommencer</button> ' +
      '<a class="btn secondary" href="quiz.html' + cardsQuizHash() + '">Passer au quiz</a></p>' +
      "</div>";
    document.getElementById("cards-restart").addEventListener("click", function () {
      cardState.index = 0;
      cardState.known = 0;
      cardState.flipped = false;
      cardState.finished = false;
      cardsRender();
    });
    document.getElementById("cards-progress").textContent = "";
    return;
  }
  const card = cards[cardState.index];
  area.innerHTML =
    '<div class="flashcard" id="flashcard">' +
    '<div class="inner">' +
    '<div class="face front"><span class="label">Question — ' + cardsChapterLabel(cardState.chapter) + "</span><div class=\"content\">" + card.r + "</div></div>" +
    '<div class="face back"><span class="label">Réponse</span><div class="content">' + card.v + "</div></div>" +
    "</div></div>" +
    '<div class="flashcard-actions">' +
    '<button class="btn secondary" id="cards-flip">↻ Retourner la carte</button>' +
    '<button class="btn green" id="cards-known">✓ Je savais</button>' +
    '<button class="btn secondary" id="cards-review">✗ À revoir</button>' +
    "</div>";
  document.getElementById("cards-progress").innerHTML =
    "Carte <strong>" + (cardState.index + 1) + " / " + cards.length + "</strong> — sues : <strong>" + cardState.known + "</strong>";
  const flashcard = document.getElementById("flashcard");
  flashcard.addEventListener("click", function () {
    cardState.flipped = !cardState.flipped;
    flashcard.classList.toggle("flipped", cardState.flipped);
  });
  document.getElementById("cards-flip").addEventListener("click", function (ev) {
    ev.stopPropagation();
    cardState.flipped = !cardState.flipped;
    flashcard.classList.toggle("flipped", cardState.flipped);
  });
  document.getElementById("cards-known").addEventListener("click", function (ev) {
    ev.stopPropagation();
    cardState.known++;
    cardState.index++;
    cardState.flipped = false;
    cardsRender();
  });
  document.getElementById("cards-review").addEventListener("click", function (ev) {
    ev.stopPropagation();
    cardState.index++;
    cardState.flipped = false;
    cardsRender();
  });
  renderMath();
}

function cardsApplyHash() {
  const hash = location.hash.replace(/^#/, "");
  if (hash === "meca") {
    cardState.subject = "meca";
    cardState.chapter = cardsChapters()[0];
  } else if (hash.indexOf("meca-") === 0) {
    const chapter = hash.slice(5);
    cardState.subject = "meca";
    cardState.chapter = cardsDataForSubject("meca")[chapter] ? chapter : cardsChapters()[0];
  } else if (hash.indexOf("chap") === 0) {
    const chapter = hash.slice(4);
    cardState.subject = "thermo";
    cardState.chapter = FLASHCARDS[chapter] ? chapter : cardsChapters()[0];
  } else {
    cardsRestoreSelection();
    return;
  }
  cardsSaveSelection();
}

document.addEventListener("DOMContentLoaded", function () {
  cardsApplyHash();
  cardsRenderSelector();
  cardsRender();
});

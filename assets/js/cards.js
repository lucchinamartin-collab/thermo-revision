let cardState = { chapter: 1, index: 0, known: 0, flipped: false, finished: false };

function cardsRenderSelector() {
  const sel = document.getElementById("cards-chapters");
  let html = "";
  Object.keys(FLASHCARDS).map(Number).sort().forEach(function (ch) {
    html += '<span class="chip" data-ch="' + ch + '">Chapitre ' + ch + " (" + FLASHCARDS[ch].length + " cartes)</span>";
  });
  sel.innerHTML = html;
  sel.querySelectorAll(".chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      cardState = { chapter: Number(chip.dataset.ch), index: 0, known: 0, flipped: false, finished: false };
      cardsRenderSelector();
      cardsRender();
    });
  });
  sel.querySelectorAll(".chip").forEach(function (chip) {
    chip.classList.toggle("active", Number(chip.dataset.ch) === cardState.chapter);
  });
}

function cardsRender() {
  const area = document.getElementById("cards-area");
  const cards = FLASHCARDS[cardState.chapter];
  if (cardState.finished || cardState.index >= cards.length) {
    cardState.finished = true;
    saveCardsStats(cardState.chapter, cardState.known, cards.length);
    const pct = Math.round(100 * cardState.known / cards.length);
    area.innerHTML =
      '<div class="card" style="text-align:center;">' +
      "<h3>Session terminée — chapitre " + cardState.chapter + "</h3>" +
      '<p style="font-size:1.2rem;"><strong>' + cardState.known + " / " + cards.length + "</strong> cartes sues (" + pct + " %)</p>" +
      "<p>" + (pct >= 80 ? "Excellent ! Passez au quiz du chapitre pour vérifier que vous savez aussi raisonner." : "Revoyez les cartes manquées dans le cours, puis refaites une session : la répétition espacée fait la différence.") + "</p>" +
      '<p><button class="btn" id="cards-restart">↺ Recommencer le chapitre</button> ' +
      '<a class="btn secondary" href="quiz.html#chap' + cardState.chapter + '">Passer au quiz</a></p>' +
      "</div>";
    document.getElementById("cards-restart").addEventListener("click", function () {
      cardState = { chapter: cardState.chapter, index: 0, known: 0, flipped: false, finished: false };
      cardsRender();
    });
    document.getElementById("cards-progress").textContent = "";
    return;
  }
  const card = cards[cardState.index];
  area.innerHTML =
    '<div class="flashcard" id="flashcard">' +
    '<div class="inner">' +
    '<div class="face front"><span class="label">Question — chapitre ' + cardState.chapter + "</span><div class=\"content\">" + card.r + "</div></div>" +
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

document.addEventListener("DOMContentLoaded", function () {
  const hash = location.hash.replace("#chap", "");
  if (hash && FLASHCARDS[Number(hash)]) cardState.chapter = Number(hash);
  cardsRenderSelector();
  cardsRender();
});

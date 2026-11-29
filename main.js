// Тренажёр вёрстки: простой JavaScript

/* Словарик: что значат непростые строки ниже
   - document.getElementById("note") — найти на странице элемент с id="note"
   - document.querySelectorAll(".card") — найти ВСЕ элементы с классом card (получится список)
   - addEventListener("click", функция) — «когда нажмут, выполни эту функцию»
   - function () { ... } без имени — маленькая функция, которую мы тут же передаём
     в addEventListener или setTimeout
   - classList.add / remove / toggle / contains — добавить, убрать, переключить или
     проверить CSS-класс у элемента. Так JavaScript включает стили из style.css
   - setTimeout(функция, 1500) — выполнить функцию через 1500 миллисекунд
   - card.open = true — открыть <details>
*/

// 1. Находим нужные элементы на странице
var cards = document.querySelectorAll(".card");
var knownCount = document.getElementById("known-count");
var totalCount = document.getElementById("total-count");
var note = document.getElementById("note");
var barFill = document.getElementById("bar-fill");
var randomButton = document.getElementById("random-btn");
var openAllButton = document.getElementById("open-all");
var closeAllButton = document.getElementById("close-all");
var resetButton = document.getElementById("reset-btn");

// 2. Меняем текст кнопки в карточке
function updateButtonText(card) {
  var button = card.querySelector(".know-btn");
  if (card.classList.contains("known")) {
    button.textContent = "Выучено ✓";
  } else {
    button.textContent = "Я это знаю";
  }
}

// 3. Обновляем счётчик и полоску прогресса
function updateProgress() {
  var count = document.querySelectorAll(".card.known").length;
  var percent = (count / cards.length) * 100;

  knownCount.textContent = count;
  totalCount.textContent = cards.length;
  barFill.style.width = percent + "%";

  if (count === cards.length) {
    note.textContent = "Все карточки выучены. Отличная работа!";
  } else {
    note.textContent = "";
  }
}

// 4. Добавляем кнопку «Я это знаю» в каждую карточку
function addKnowButton(card) {
  var button = document.createElement("button");
  button.type = "button";
  button.className = "know-btn";
  card.appendChild(button);
  updateButtonText(card);

  // По нажатию включаем или выключаем класс known (стили для него есть в style.css)
  button.addEventListener("click", function () {
    card.classList.toggle("known");
    updateButtonText(card);
    updateProgress();
  });
}

for (var i = 0; i < cards.length; i++) {
  addKnowButton(cards[i]);
}

// 5. Случайная карточка, которую ещё не выучили
randomButton.addEventListener("click", function () {
  var choices = [];

  for (var j = 0; j < cards.length; j++) {
    if (!cards[j].classList.contains("known")) {
      choices.push(cards[j]);
    }
  }

  if (choices.length === 0) {
    return;
  }

  var number = Math.floor(Math.random() * choices.length);
  var card = choices[number];

  card.open = false; // закрываем, чтобы сначала вспомнить самой
  card.scrollIntoView({ behavior: "smooth", block: "center" });
  card.classList.add("flash");

  setTimeout(function () {
    card.classList.remove("flash");
  }, 1500);
});

// 6. Открыть все и закрыть все
openAllButton.addEventListener("click", function () {
  for (var k = 0; k < cards.length; k++) {
    cards[k].open = true;
  }
});

closeAllButton.addEventListener("click", function () {
  for (var m = 0; m < cards.length; m++) {
    cards[m].open = false;
  }
});

// 7. Сбросить прогресс
resetButton.addEventListener("click", function () {
  var sure = confirm("Сбросить весь прогресс?");
  if (!sure) {
    return;
  }

  for (var n = 0; n < cards.length; n++) {
    cards[n].classList.remove("known");
    updateButtonText(cards[n]);
  }
  updateProgress();
});

// 8. При загрузке страницы показываем актуальный прогресс
updateProgress();

// Автоматическая подстановка текущего года в подвал
document.getElementById("year").textContent = new Date().getFullYear();

// Обработка кнопки "Нажми меня"
const greetBtn = document.getElementById("greetBtn");
const greetOutput = document.getElementById("greetOutput");

const messages = [
  "Привет! Сайт работает!",
  "JavaScript подключён правильно.",
  "Всё готово к разработке."
];

let messageIndex = 0;

greetBtn.addEventListener("click", () => {
  greetOutput.textContent = messages[messageIndex];
  messageIndex = (messageIndex + 1) % messages.length;
});

// --- Дед Мороз: рандомная прогулка по футеру ---
const santa = document.getElementById("santa");

const SANTA_WALK_MS = 16000;  // длительность анимации (совпадает с CSS: santa-walk 6s)
const MIN_GAP_MS = 5000;    // минимум 10 секунд
const MAX_GAP_MS = 10000;    // максимум 40 секунд

// Случайная задержка в диапазоне [10с, 40с]
function randomGap() {
  return Math.floor(Math.random() * (MAX_GAP_MS - MIN_GAP_MS + 1)) + MIN_GAP_MS;
}

function walkSanta() {
  if (!santa) return;

  // Перезапускаем анимацию
  santa.classList.remove("walking");
  void santa.offsetWidth; // форсируем reflow, чтобы анимация сработала заново
  santa.classList.add("walking");

  // После окончания прогулки планируем следующую
  setTimeout(() => {
    santa.classList.remove("walking");
    scheduleNext();
  }, SANTA_WALK_MS);
}

// Планируем следующий запуск через случайный интервал
function scheduleNext() {
  const delay = randomGap();
  setTimeout(walkSanta, delay);
}

// Первый запуск — через короткую задержку (2 с) для наглядности,
// далее — случайный интервал 10–40 с
if (santa) {
  setTimeout(walkSanta, 2000);
}
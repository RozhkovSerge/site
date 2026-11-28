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
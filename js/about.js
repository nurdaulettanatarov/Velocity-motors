/* about.js — страница «О компании».
   R4: проверка формы заявки при отправке (без перезагрузки страницы). */

const requestForm = document.getElementById("request-form");
const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const dateInput = document.getElementById("date");
const successMessage = document.getElementById("form-success");

// Показывает сообщение об ошибке рядом с полем
function showError(input, message) {
  document.getElementById(input.id + "-error").textContent = message;
  input.classList.add("invalid");
}

// Убирает все старые сообщения об ошибках
function clearErrors() {
  requestForm.querySelectorAll(".error").forEach((el) => { el.textContent = ""; });
  requestForm.querySelectorAll(".invalid").forEach((el) => el.classList.remove("invalid"));
}

// Проверяет все поля, возвращает true, если всё верно
function validateForm() {
  clearErrors();
  let isValid = true;

  // Имя: не пустое (пробелы считаются пустым)
  if (nameInput.value.trim() === "") {
    showError(nameInput, "Пожалуйста, введите имя.");
    isValid = false;
  }

  // Телефон: не пустой и формат +7XXXXXXXXXX или 8XXXXXXXXXX
  const phone = phoneInput.value.replace(/[\s()-]/g, "");
  if (phone === "") {
    showError(phoneInput, "Пожалуйста, введите номер телефона.");
    isValid = false;
  } else if (!/^(\+7|8)\d{10}$/.test(phone)) {
    showError(phoneInput, "Введите номер в формате +7 (777) 000-00-00.");
    isValid = false;
  }

  // Проверка по теме: дата тест-драйва не в прошлом
  if (dateInput.value === "") {
    showError(dateInput, "Выберите дату тест-драйва.");
    isValid = false;
  } else {
    const chosen = new Date(dateInput.value + "T00:00:00");
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (chosen < today) {
      showError(dateInput, "Выберите дату с сегодняшнего дня.");
      isValid = false;
    }
  }

  return isValid;
}

requestForm.addEventListener("submit", (event) => {
  event.preventDefault(); // страница не перезагружается
  successMessage.classList.add("hidden");
  if (validateForm()) {
    requestForm.reset();
    successMessage.classList.remove("hidden");
  }
});

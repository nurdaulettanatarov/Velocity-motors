/* common.js — подключается на каждой странице.
   Здесь: избранное (общие функции), R1 бургер-меню, R2 тема. */

// --- Общие функции избранного (используются в catalog.js и для счётчика в шапке) ---
function getFavourites() {
  try {
    const saved = JSON.parse(localStorage.getItem("favourites"));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}

function saveFavourites(list) {
  localStorage.setItem("favourites", JSON.stringify(list));
}

// Показывает количество избранных машин в шапке
function updateFavCount() {
  const counter = document.getElementById("fav-count");
  if (counter) {
    counter.textContent = getFavourites().length;
  }
}

// --- R1: Бургер-меню. Кнопка открывает/закрывает меню, клик по ссылке закрывает ---
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

burger.addEventListener("click", () => nav.classList.toggle("open"));

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

// --- R2: Тёмная/светлая тема. Выбор хранится в localStorage под ключом "theme" ---
const themeButton = document.getElementById("theme-toggle");

function applyTheme(theme) {
  document.body.classList.toggle("light", theme === "light");
  themeButton.textContent = theme === "light" ? "🌙" : "☀️";
}

applyTheme(localStorage.getItem("theme") === "light" ? "light" : "dark");

themeButton.addEventListener("click", () => {
  const newTheme = document.body.classList.contains("light") ? "dark" : "light";
  localStorage.setItem("theme", newTheme);
  applyTheme(newTheme);
});

updateFavCount();

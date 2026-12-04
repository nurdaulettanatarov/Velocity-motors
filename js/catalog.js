/* catalog.js — страница каталога.
   R3: карточки создаются из массива items (data.js), поиск и фильтр по категории.
   Доп. фича «Сортировка»: по цене и по названию в обе стороны.
   Доп. фича «Избранное»: кнопка на карточке, счётчик в шапке, localStorage. */

const carsGrid = document.getElementById("cars-grid");
const searchInput = document.getElementById("search");
const sortSelect = document.getElementById("sort");
const filtersBox = document.getElementById("filters");
const emptyMessage = document.getElementById("empty-message");

// Текущее состояние поиска, фильтра и сортировки
let currentCategory = "all";
let searchText = "";
let sortMode = "default";

function formatPrice(price) {
  return price.toLocaleString("ru-RU") + " ₸";
}

// Одна строка характеристики: "Запас хода <b>550 км</b>"
function createSpec(label, value) {
  const li = document.createElement("li");
  li.textContent = label + " ";
  const b = document.createElement("b");
  b.textContent = value;
  li.append(b);
  return li;
}

// Кнопка «Избранное»: меняет текст и класс в зависимости от состояния
function setFavButtonState(button, isFav) {
  button.textContent = isFav ? "♥ В избранном" : "♡ В избранное";
  button.classList.toggle("active", isFav);
}

// Добавляет или убирает машину из избранного
function toggleFavourite(id, button) {
  let favourites = getFavourites();
  if (favourites.includes(id)) {
    favourites = favourites.filter((favId) => favId !== id);
  } else {
    favourites.push(id);
  }
  saveFavourites(favourites);
  setFavButtonState(button, favourites.includes(id));
  updateFavCount();
}

// Создаёт DOM-элемент карточки машины из объекта данных
function createCard(item) {
  const card = document.createElement("div");
  card.className = "card car";

  const photo = document.createElement("div");
  photo.className = "car-photo";
  const img = document.createElement("img");
  img.src = item.image;
  img.alt = item.name;
  // Если картинки нет в папке images, показываем значок машины
  img.addEventListener("error", () => { photo.textContent = "🚗"; });
  photo.append(img);

  const body = document.createElement("div");
  body.className = "car-body";

  const title = document.createElement("h3");
  title.textContent = item.name;

  const type = document.createElement("p");
  type.className = "gray";
  type.textContent = item.type;

  const specs = document.createElement("ul");
  specs.className = "specs";
  specs.append(
    createSpec("Запас хода", item.range),
    createSpec("Разгон 0-100 км/ч", item.accel),
    createSpec("Мощность", item.power)
  );

  const price = document.createElement("div");
  price.className = "price";
  price.textContent = formatPrice(item.price);

  const actions = document.createElement("div");
  actions.className = "card-actions";

  const orderLink = document.createElement("a");
  orderLink.className = "btn";
  orderLink.href = "about.html";
  orderLink.textContent = "Заказать";

  const favButton = document.createElement("button");
  favButton.type = "button";
  favButton.className = "btn btn-outline";
  setFavButtonState(favButton, getFavourites().includes(item.id));
  favButton.addEventListener("click", () => toggleFavourite(item.id, favButton));

  actions.append(orderLink, favButton);
  body.append(title, type, specs, price, actions);
  card.append(photo, body);
  return card;
}

// Берёт items, фильтрует по категории и поиску, затем сортирует
function getVisibleItems() {
  const visible = items.filter((item) => {
    const matchCategory = currentCategory === "all" || item.category === currentCategory;
    const matchSearch = item.name.toLowerCase().includes(searchText);
    return matchCategory && matchSearch;
  });

  if (sortMode === "price-asc") {
    visible.sort((a, b) => a.price - b.price);
  } else if (sortMode === "price-desc") {
    visible.sort((a, b) => b.price - a.price);
  } else if (sortMode === "name-asc") {
    visible.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortMode === "name-desc") {
    visible.sort((a, b) => b.name.localeCompare(a.name));
  }
  return visible;
}

// Перерисовывает карточки; если ничего нет — показывает сообщение
function renderCards() {
  const visible = getVisibleItems();
  carsGrid.replaceChildren(...visible.map(createCard));
  emptyMessage.classList.toggle("hidden", visible.length > 0);
}

// Поиск: срабатывает при каждом вводе символа
searchInput.addEventListener("input", () => {
  searchText = searchInput.value.trim().toLowerCase();
  renderCards();
});

// Сортировка: выбор в выпадающем списке
sortSelect.addEventListener("change", () => {
  sortMode = sortSelect.value;
  renderCards();
});

// Фильтр: клик по кнопке категории
filtersBox.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  currentCategory = button.dataset.category;
  filtersBox.querySelectorAll(".chip").forEach((chip) => {
    chip.classList.toggle("active", chip === button);
  });
  renderCards();
});

renderCards();

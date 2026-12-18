const deck = document.querySelector("#deck");
const folder = deck.dataset.folder;
const total = Number(deck.dataset.pages);
const pageInput = document.querySelector("[data-page]");
const prev = document.querySelector("[data-prev]");
const next = document.querySelector("[data-next]");
const slot = document.querySelector(".book-slot");
const jump = document.querySelector("[data-jump]");

// Printed page number on each sheet. Covers and the two full-bleed logo photos have no number in the corner; those use 1, 8, 28 and 29. The responsive sheet is also numbered 31.
const printed = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, null];
const slideByPage = new Map();
printed.forEach((page, slide) => {
  if (page != null && !slideByPage.has(page)) slideByPage.set(page, slide);
});

const slides = Array.from({ length: total }, (_, slide) => {
  const image = document.createElement("img");
  const number = String(slide + 1).padStart(2, "0");
  image.src = `${folder}/${number}.jpg?v=5`;
  image.alt = printed[slide] == null
    ? "Contratapa del manual de marca"
    : `Página ${printed[slide]} del manual de marca`;
  image.className = "deck-slide";
  if (slide === 0) image.classList.add("is-on");
  deck.appendChild(image);
  return image;
});

const indexMap = document.createElement("div");
indexMap.className = "index-map";
indexMap.hidden = true;
deck.appendChild(indexMap);

const columns = [
  {
    x: 26,
    width: 33,
    bottom: 94.5,
    items: [
      [36.1, "1. Introducción", 3],
      [41.0, "a. Sobre este manual de identidad", 4],
      [43.3, "b. Sobre el museo", 5],
      [45.6, "c. Contexto", 6],
      [48.2, "2. Marca", 7],
      [51.8, "a. Propósito, Misión y Visión", 8],
      [54.4, "b. Valores", 9],
      [56.7, "c. Personalidad", 10],
      [59.2, "3. Target", 12],
      [63.1, "a. Arquetipo de usuarios", 11],
      [65.4, "b. Arquetipo 1", 11],
      [67.8, "c. Arquetipo 2", 11],
      [70.1, "4. Logotipo", 20],
      [74.2, "a. Isotipo", 21],
      [76.5, "b. Logotipo", 21],
      [78.9, "c. Isologotipo", 21],
      [81.2, "d. Área segura", 21],
      [83.6, "e. Sistema responsive", 21],
      [87.9, "f. Colores", 21],
      [90.3, "g. Positivo negativo", 21],
    ],
  },
  {
    x: 62,
    width: 36,
    bottom: 93.5,
    items: [
      [36.1, "5. Sistema cromático", 34],
      [41.0, "a. Paleta principal", 34],
      [43.3, "b. Paleta digital", 34],
      [45.6, "c. Contrastes", 34],
      [48.0, "6. Sistema tipográfico", 41],
      [52.1, "a. Raleway", 41],
      [54.4, "b. Hoefler Text", 41],
      [56.7, "c. Tipografías para impresión", 41],
      [59.0, "d. Sistema para digital", 41],
      [61.4, "7. Lenguaje visual", 53],
      [65.4, "a. Lenguaje fotográfico", 53],
      [67.8, "b. Líneas y sombras", 53],
      [70.1, "8. Iconografía", 56],
      [74.2, "a. Iconos", 56],
      [76.5, "b. Construcción", 56],
      [78.8, "9. Aplicaciones", 56],
      [82.6, "a. Redes sociales", 56],
      [85.0, "b. Merchandising", 62],
      [87.3, "c. Ticket y entradas", 67],
      [89.7, "d. Otras aplicaciones", 72],
    ],
  },
];

columns.forEach((column) => {
  column.items.forEach((item, itemIndex) => {
    const [top, label, page] = item;
    const nextTop = column.items[itemIndex + 1]?.[0] ?? column.bottom;
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.goto = String(page);
    button.setAttribute("aria-label", `${label}, página ${page}`);
    button.style.left = `${column.x}%`;
    button.style.width = `${column.width}%`;
    button.style.top = `${top}%`;
    button.style.height = `${nextTop - top}%`;
    indexMap.appendChild(button);
  });
});

let index = 0;

function fit() {
  const ratio = 1684 / 1192;
  const availW = slot.clientWidth;
  const availH = slot.clientHeight;
  let width = availH * ratio;
  let height = availH;
  if (width > availW) {
    width = availW;
    height = availW / ratio;
  }
  deck.style.width = `${Math.floor(width)}px`;
  deck.style.height = `${Math.floor(height)}px`;
}

function show(nextIndex) {
  const target = Math.max(0, Math.min(total - 1, nextIndex));
  if (target === index) return;
  slides[index].classList.remove("is-on");
  index = target;
  slides[index].classList.add("is-on");
  prev.disabled = index === 0;
  next.disabled = index === total - 1;
  indexMap.hidden = index !== 1;
  if (document.activeElement !== pageInput) {
    pageInput.value = printed[index] == null ? "" : String(printed[index]);
  }
}

function slideForPage(page) {
  if (slideByPage.has(page)) return slideByPage.get(page);
  let closest = null;
  let distance = Infinity;
  slideByPage.forEach((slide, printedPage) => {
    const gap = Math.abs(printedPage - page);
    if (gap < distance) {
      distance = gap;
      closest = slide;
    }
  });
  return closest;
}

function goToTypedPage() {
  const page = Number.parseInt(pageInput.value, 10);
  if (!Number.isFinite(page)) return;
  const slide = slideForPage(page);
  if (slide == null) return;
  show(slide);
  pageInput.value = printed[index] == null ? "" : String(printed[index]);
}

fit();
prev.disabled = true;
window.addEventListener("resize", fit);

prev.addEventListener("click", () => show(index - 1));
next.addEventListener("click", () => show(index + 1));

jump.addEventListener("submit", (event) => {
  event.preventDefault();
  goToTypedPage();
  pageInput.blur();
});

pageInput.addEventListener("focus", () => pageInput.select());

deck.addEventListener("click", (event) => {
  const link = event.target.closest("[data-goto]");
  if (link) {
    show(slideForPage(Number(link.dataset.goto)));
    return;
  }
  const rect = deck.getBoundingClientRect();
  const x = event.clientX - rect.left;
  show(x < rect.width / 2 ? index - 1 : index + 1);
});

document.addEventListener("keydown", (event) => {
  if (event.target === pageInput) return;
  if (event.key === "ArrowRight" || event.key === "PageDown" || event.key === " ") {
    event.preventDefault();
    show(index + 1);
  }
  if (event.key === "ArrowLeft" || event.key === "PageUp") {
    event.preventDefault();
    show(index - 1);
  }
  if (event.key === "Home") {
    event.preventDefault();
    show(0);
  }
  if (event.key === "End") {
    event.preventDefault();
    show(total - 1);
  }
});

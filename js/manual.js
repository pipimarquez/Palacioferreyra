const deck = document.querySelector("#deck");
const folder = deck.dataset.folder;
const total = Number(deck.dataset.pages);
const count = document.querySelector("[data-count]");
const prev = document.querySelector("[data-prev]");
const next = document.querySelector("[data-next]");
const slot = document.querySelector(".book-slot");

const slides = Array.from({ length: total }, (_, index) => {
  const image = document.createElement("img");
  const number = String(index + 1).padStart(2, "0");
  image.src = `${folder}/${number}.jpg`;
  image.alt = `Lámina ${index + 1} del manual de marca`;
  image.className = "deck-slide";
  if (index === 0) image.classList.add("is-on");
  deck.appendChild(image);
  return image;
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
  count.textContent = `${index + 1} / ${total}`;
  prev.disabled = index === 0;
  next.disabled = index === total - 1;
}

fit();
prev.disabled = true;
window.addEventListener("resize", fit);

prev.addEventListener("click", () => show(index - 1));
next.addEventListener("click", () => show(index + 1));

deck.addEventListener("click", (event) => {
  const rect = deck.getBoundingClientRect();
  const x = event.clientX - rect.left;
  show(x < rect.width / 2 ? index - 1 : index + 1);
});

document.addEventListener("keydown", (event) => {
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

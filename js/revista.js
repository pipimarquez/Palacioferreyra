const root = document.querySelector("[data-revista]");
const pages = JSON.parse(root.dataset.pages);
const sheet = root.querySelector("[data-sheet]");
const count = root.querySelector("[data-count]");
const prevButtons = root.querySelectorAll("[data-prev]");
const nextButtons = root.querySelectorAll("[data-next]");
let index = 0;
let busy = false;

function paint() {
  sheet.querySelector("img").src = pages[index];
  count.textContent = `${index + 1} / ${pages.length}`;
  prevButtons.forEach((button) => {
    button.disabled = index === 0;
  });
  nextButtons.forEach((button) => {
    button.disabled = index === pages.length - 1;
  });
}

function turn(step) {
  const next = index + step;
  if (busy || next < 0 || next >= pages.length) return;
  busy = true;
  const flip = document.createElement("div");
  flip.className = "revista-flip";
  flip.innerHTML = `<img alt="" src="${pages[index]}" /><img class="is-back" alt="" src="${pages[next]}" />`;
  const motion = step < 0 ? "page-turn-back" : "page-turn";
  if (step < 0) flip.style.transformOrigin = "right center";
  sheet.appendChild(flip);
  flip.style.animation = `${motion} 700ms cubic-bezier(0.4, 0.05, 0.2, 1) forwards`;
  window.setTimeout(() => {
    index = next;
    flip.remove();
    paint();
    busy = false;
  }, 700);
}

prevButtons.forEach((button) => button.addEventListener("click", () => turn(-1)));
nextButtons.forEach((button) => button.addEventListener("click", () => turn(1)));

let startX = 0;
sheet.addEventListener("pointerdown", (event) => {
  startX = event.clientX;
});
sheet.addEventListener("pointerup", (event) => {
  const delta = event.clientX - startX;
  if (Math.abs(delta) < 40) return;
  turn(delta < 0 ? 1 : -1);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") turn(1);
  if (event.key === "ArrowLeft") turn(-1);
});

paint();

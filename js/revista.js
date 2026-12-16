const book = document.querySelector("#book");
const folder = book.dataset.folder;
const totalPages = Number(book.dataset.pages);
const pages = Array.from({ length: totalPages }, (_, index) => {
  const number = String(index + 1).padStart(2, "0");
  return `${folder}/${number}.jpg`;
});
const count = document.querySelector("[data-count]");
const prev = document.querySelector("[data-prev]");
const next = document.querySelector("[data-next]");

pages.forEach((src) => {
  const page = document.createElement("div");
  page.className = "page";
  const image = document.createElement("img");
  image.src = src;
  image.alt = "";
  page.appendChild(image);
  book.appendChild(page);
});

function update() {
  const current = pageFlip.getCurrentPageIndex();
  const total = pageFlip.getPageCount();
  const orientation = pageFlip.getOrientation();
  if (orientation === "portrait" || current === 0 || current >= total - 1) {
    count.textContent = `${current + 1} / ${total}`;
  } else {
    count.textContent = `${current + 1}–${Math.min(current + 2, total)} / ${total}`;
  }
  prev.disabled = current <= 0;
  next.disabled = current >= total - 1;
}

const slot = document.querySelector(".book-slot");
const pageRatio = Number(book.dataset.ratio) || 1190 / 842;
const singlePage = book.dataset.single === "true";

function fitBook() {
  const ratio = pageRatio;
  const availW = slot.clientWidth;
  const availH = slot.clientHeight;
  let width = availH * ratio;
  let height = availH;
  if (width > availW) {
    width = availW;
    height = availW / ratio;
  }
  book.style.width = `${Math.floor(width)}px`;
  book.style.height = `${Math.floor(height)}px`;
}

fitBook();

const pageFlip = new St.PageFlip(book, {
  width: singlePage ? 1684 : 595,
  height: singlePage ? 1192 : 842,
  size: "stretch",
  minWidth: singlePage ? 4000 : 200,
  maxWidth: 2400,
  minHeight: singlePage ? 200 : 280,
  maxHeight: 2000,
  drawShadow: true,
  flippingTime: 1000,
  usePortrait: true,
  autoSize: false,
  maxShadowOpacity: 0.35,
  showCover: true,
  mobileScrollSupport: false,
  swipeDistance: 28,
  showPageCorners: true,
  disableFlipByClick: false,
});

book.style.minWidth = "0px";
book.style.minHeight = "0px";
fitBook();

pageFlip.loadFromHTML(book.querySelectorAll(".page"));
pageFlip.update();
pageFlip.on("flip", update);
pageFlip.on("changeOrientation", update);
update();

function turn(step) {
  if (step > 0) pageFlip.flipNext();
  else pageFlip.flipPrev();
}

prev.addEventListener("click", (event) => {
  event.preventDefault();
  event.stopPropagation();
  turn(-1);
});
next.addEventListener("click", (event) => {
  event.preventDefault();
  event.stopPropagation();
  turn(1);
});

window.addEventListener("resize", () => {
  book.style.minWidth = "0px";
  book.style.minHeight = "0px";
  fitBook();
  pageFlip.update();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") pageFlip.flipNext();
  if (event.key === "ArrowLeft") pageFlip.flipPrev();
});

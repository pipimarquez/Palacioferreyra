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

const pageFlip = new St.PageFlip(book, {
  width: 595,
  height: 842,
  size: "stretch",
  minWidth: 280,
  maxWidth: 640,
  minHeight: 396,
  maxHeight: 900,
  drawShadow: true,
  flippingTime: 1400,
  usePortrait: true,
  autoSize: true,
  maxShadowOpacity: 0.35,
  showCover: true,
  mobileScrollSupport: false,
  swipeDistance: 28,
  showPageCorners: true,
  disableFlipByClick: false,
});

pageFlip.loadFromHTML(book.querySelectorAll(".page"));
pageFlip.on("flip", update);
pageFlip.on("changeOrientation", update);
update();

prev.addEventListener("click", () => pageFlip.flipPrev());
next.addEventListener("click", () => pageFlip.flipNext());

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") pageFlip.flipNext();
  if (event.key === "ArrowLeft") pageFlip.flipPrev();
});

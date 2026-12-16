const art = document.querySelector(".entry-pass__art");
if (art) {
  const images = [...art.querySelectorAll("img")];
  let index = 0;
  images[0].classList.add("is-on");
  window.setInterval(() => {
    images[index].classList.remove("is-on");
    index = (index + 1) % images.length;
    images[index].classList.add("is-on");
  }, 2800);
}

const stage = document.querySelector(".brand-manual__stage");
if (stage) {
  const total = 30;
  const sheets = Array.from({ length: total }, (_, index) => {
    const number = String(index + 1).padStart(2, "0");
    return `assets/revista/hojas/${number}.jpg`;
  });
  const images = [...stage.querySelectorAll("img")];
  const count = document.querySelector(".brand-manual__count");
  let index = 0;
  let front = 0;

  function show(next) {
    const incoming = images[1 - front];
    incoming.onload = () => {
      incoming.classList.add("is-on");
      images[front].classList.remove("is-on");
      front = 1 - front;
      index = next;
      count.textContent = `${index + 1} / ${total}`;
    };
    incoming.alt = `Manual de marca, hoja ${next + 1}`;
    incoming.src = sheets[next];
  }

  images[0].src = sheets[0];
  images[0].alt = "Manual de marca, hoja 1";
  images[0].classList.add("is-on");
  count.textContent = `1 / ${total}`;
  window.setInterval(() => show((index + 1) % total), 3200);
}

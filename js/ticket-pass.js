const art = document.querySelector(".entry-pass__art");
if (art) {
  const frames = [
    ["Retrato", "Colección en sala"],
    ["Figura", "Colección en sala"],
    ["Patio", "Colección del palacio"],
    ["Escultura", "Colección permanente"],
  ];
  const images = [...art.querySelectorAll("img")];
  const caption = art.querySelector(".entry-pass__caption");
  let index = 0;

  function show(next) {
    images[index].classList.remove("is-on");
    index = next;
    images[index].classList.add("is-on");
    const [title, place] = frames[index];
    caption.textContent = `${title} · ${place}`;
  }

  images[0].classList.add("is-on");
  show(0);
  window.setInterval(() => show((index + 1) % images.length), 3200);
}

import { readFileSync, writeFileSync, readdirSync } from "node:fs";

const blurb =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas dui id ornare arcu odio ut sem. Cras ornare arcu dui vivamus arcu felis bibendum ut. Porttitor leo a diam.";

const exhibitions = [
  {
    href: "detalle-exposicion.html",
    date: "16. March 2022",
    tag: "Cine en el palacio",
    image: "assets/web/sculpture.png",
    alt: "Escultura en sala",
    title: "Titulo lo suficientemente largo para ocupar al menos 3 lineas",
    body: blurb,
    time: "1 Min",
    place: "Auditorio",
  },
  {
    href: "exposicion-nuevo.html",
    date: "16. March 2022",
    tag: "Nuevo",
    image: "assets/web/sculpture.png",
    alt: "Escultura en sala",
    title: "Titulo",
    body: blurb,
    time: "1 Min",
    place: "Sala 1",
  },
  {
    href: "exposicion-sala.html",
    date: "16. March 2022",
    tag: "Exposición",
    image: "assets/web/sculpture.png",
    alt: "Escultura en sala",
    title: "Titulo lo suficientemente largo para ocupar 2 lineas",
    body: blurb,
    time: "1 Min",
    place: "Sala 2",
  },
];

const events = [
  {
    href: "evento-cine.html",
    date: "16. March 2022",
    tag: "Cine en el palacio",
    image: "assets/web/sculpture.png",
    alt: "Actividad en el palacio",
    title: "Titulo lo suficientemente largo para ocupar al menos 3 lineas",
    body: blurb,
    time: "90 Min",
    place: "Auditorio",
  },
  {
    href: "evento-nuevo.html",
    date: "16. March 2022",
    tag: "Nuevo",
    image: "assets/web/sculpture.png",
    alt: "Actividad en el palacio",
    title: "Titulo",
    body: blurb,
    time: "60 Min",
    place: "Hall",
  },
  {
    href: "evento-sala.html",
    date: "16. March 2022",
    tag: "Exposición",
    image: "assets/web/sculpture.png",
    alt: "Actividad en el palacio",
    title: "Titulo lo suficientemente largo para ocupar 2 lineas",
    body: blurb,
    time: "45 Min",
    place: "Sala 2",
  },
];

const featured = [
  {
    href: "destacado-bordamos.html",
    date: "16. March 2022",
    tag: "Cine en el palacio",
    image: "assets/web/bordamos.png",
    alt: "¿Bordamos? con Laura Rosales",
    title: "Bordamos",
    body: "Proyección de ¿Bordamos? con Laura Rosales en el auditorio del palacio. Función 1.",
    time: "70 Min",
    place: "Auditorio",
  },
  {
    href: "destacado-bordamos-2.html",
    date: "16. March 2022",
    tag: "Cine en el palacio",
    image: "assets/web/bordamos.png",
    alt: "¿Bordamos? con Laura Rosales",
    title: "Bordamos",
    body: "Proyección de ¿Bordamos? con Laura Rosales en el auditorio del palacio. Función 2.",
    time: "70 Min",
    place: "Auditorio",
  },
  {
    href: "destacado-bordamos-3.html",
    date: "16. March 2022",
    tag: "Cine en el palacio",
    image: "assets/web/bordamos.png",
    alt: "¿Bordamos? con Laura Rosales",
    title: "Bordamos",
    body: "Proyección de ¿Bordamos? con Laura Rosales en el auditorio del palacio. Función 3.",
    time: "70 Min",
    place: "Auditorio",
  },
];

const collection = [
  {
    href: "coleccion-alejandro.html",
    date: "En sala",
    tag: "Colección",
    image: "assets/web/sculpture.png",
    alt: "Pieza de la colección",
    title: "Alejandro",
    body: "Pieza de la colección permanente en las salas históricas del Palacio Ferreyra.",
    time: "Visita libre",
    place: "Planta baja",
  },
  {
    href: "coleccion-oficio.html",
    date: "En sala",
    tag: "Colección",
    image: "assets/web/sculpture.png",
    alt: "Pieza de la colección",
    title: "El oficio de la belleza",
    body: "Recorrido por el oficio y los materiales de la colección permanente.",
    time: "Visita libre",
    place: "Sala este",
  },
  {
    href: "coleccion-sala.html",
    date: "En sala",
    tag: "Colección",
    image: "assets/web/sculpture.png",
    alt: "Pieza de la colección",
    title: "Sala este",
    body: "Selección de arte argentino expuesta en la sala este del palacio.",
    time: "Visita libre",
    place: "Sala este",
  },
  {
    href: "coleccion-permanente.html",
    date: "En sala",
    tag: "Colección",
    image: "assets/web/sculpture.png",
    alt: "Pieza de la colección",
    title: "Colección permanente",
    body: "La colección permanente recorre arte argentino en las salas históricas del Palacio Ferreyra.",
    time: "Visita libre",
    place: "Planta baja",
  },
];

function exhibitionCard(item) {
  return `<a class="web-card" href="${item.href}">
              <div class="web-card__meta"><span>${item.date}</span><span class="tag">${item.tag}</span></div>
              <img src="${item.image}" alt="${item.alt}" />
              <div class="web-card__body">
                <h3>${item.title}</h3>
                <p>${item.body}</p>
              </div>
              <p class="web-card__time"><span>Duración</span> ${item.time}</p>
            </a>`;
}

function eventCard(item) {
  return `<a class="web-card" href="${item.href}">
              <img src="${item.image}" alt="${item.alt}" />
              <div class="web-card__meta"><span>${item.date}</span><span class="tag">${item.tag}</span></div>
              <h3>${item.title}</h3>
            </a>`;
}

function filmCard(item) {
  return `<a class="web-card web-card--film" href="${item.href}">
              <img src="${item.image}" alt="${item.alt}" />
              <div class="web-card__meta"><span>${item.date}</span><span class="tag">${item.tag}</span></div>
              <h3>${item.title}</h3>
            </a>`;
}

const source = readFileSync("exposicion.html", "utf8");
const headEnd = source.indexOf("<main");
const footStart = source.indexOf('<footer class="site-footer">');
const prefix = source.slice(0, headEnd);
const suffix = source.slice(footStart);

function shell(title, description, inner) {
  const head = prefix
    .replace(/<title>[^<]*<\/title>/, `<title>${title} — Palacio Ferreyra</title>`)
    .replace(
      /<meta name="description" content="[^"]*"/,
      `<meta name="description" content="${description}"`,
    );
  return `${head}<main class="page">\n${inner}\n        ${suffix}`;
}

function listing({ kicker, title, lead, cardsClass, cards }) {
  return `        <div class="web-wrap listing">
          <p class="crumbs"><a href="index.html">Inicio</a> · ${kicker}</p>
          <div class="web-section__head">
            <h2>${title}</h2>
          </div>
          <p class="listing__lead">${lead}</p>
          <div class="${cardsClass}">
            ${cards}
          </div>
        </div>`;
}

function detail(item, listHref, listName) {
  return `        <section class="band">
          <div>
            <p class="crumbs"><a href="index.html">Inicio</a> · <a href="${listHref}">${listName}</a></p>
            <h1>${item.title}</h1>
            <p>${item.tag} · ${item.date}</p>
          </div>
          <img class="band__photo" src="${item.image}" alt="${item.alt}" />
        </section>
        <article class="detail">
          <div>
            <h2>Descripción</h2>
            <p>${item.body}</p>
            <a class="btn btn--dark" href="ticket.html">Comprar entrada</a>
          </div>
          <aside class="detail__facts">
            <p><strong>Fecha</strong><br>${item.date}</p>
            <p><strong>Lugar</strong><br>${item.place}</p>
            <p><strong>Duración</strong><br>${item.time}</p>
            <p><strong>Tipo</strong><br>${item.tag}</p>
          </aside>
        </article>`;
}

const pages = [
  [
    "exposicion.html",
    "Exposiciones",
    "Listado de exposiciones del Palacio Ferreyra",
    listing({
      kicker: "Exposiciones",
      title: "Exposiciones",
      lead: "Las muestras que están en sala ahora.",
      cardsClass: "web-cards",
      cards: exhibitions.map(exhibitionCard).join("\n            "),
    }),
  ],
  [
    "evento.html",
    "Eventos",
    "Listado de eventos del Palacio Ferreyra",
    listing({
      kicker: "Eventos",
      title: "Eventos",
      lead: "Cine, visitas y actividades en el palacio.",
      cardsClass: "web-cards web-cards--events",
      cards: events.map(eventCard).join("\n            "),
    }),
  ],
  [
    "destacados.html",
    "Destacados",
    "Listado de destacados del Palacio Ferreyra",
    listing({
      kicker: "Destacados",
      title: "Destacados",
      lead: "Las funciones de cine en el palacio.",
      cardsClass: "web-cards web-cards--film",
      cards: featured.map(filmCard).join("\n            "),
    }),
  ],
  [
    "coleccion.html",
    "Colección",
    "Listado de la colección del Palacio Ferreyra",
    listing({
      kicker: "Colección",
      title: "Colección",
      lead: "Arte argentino en las salas históricas del Palacio Ferreyra.",
      cardsClass: "web-cards",
      cards: collection.map(exhibitionCard).join("\n            "),
    }),
  ],
];

for (const item of exhibitions) {
  pages.push([
    item.href,
    item.title,
    `${item.title} — exposición en el Palacio Ferreyra`,
    detail(item, "exposicion.html", "Exposiciones"),
  ]);
}
for (const item of events) {
  pages.push([
    item.href,
    item.title,
    `${item.title} — evento en el Palacio Ferreyra`,
    detail(item, "evento.html", "Eventos"),
  ]);
}
for (const item of featured) {
  pages.push([
    item.href,
    `${item.title} — ${item.body.includes("Función") ? item.body.split(". ").pop() : "Destacado"}`,
    `${item.title} — destacado del Palacio Ferreyra`,
    detail(item, "destacados.html", "Destacados"),
  ]);
}
for (const item of collection) {
  pages.push([
    item.href,
    item.title,
    `${item.title} — colección del Palacio Ferreyra`,
    detail(item, "coleccion.html", "Colección"),
  ]);
}

for (const [file, title, description, inner] of pages) {
  writeFileSync(file, shell(title, description, inner));
}

let index = readFileSync("index.html", "utf8");
index = index.replace(
  `<a href="#exposiciones">Todas`,
  `<a href="exposicion.html">Todas`,
);
index = index.replace(`<a href="#eventos">Todas`, `<a href="evento.html">Todas`);
index = index.replace(
  `<a href="#destacados">Todas`,
  `<a href="destacados.html">Todas`,
);
index = index.replace(
  /<div class="web-cards">[\s\S]*?<\/div>\s*<div class="web-section__head" id="eventos">/,
  `<div class="web-cards">\n            ${exhibitions.map(exhibitionCard).join("\n            ")}\n          </div>\n\n          <div class="web-section__head" id="eventos">`,
);
index = index.replace(
  /<div class="web-cards web-cards--events">[\s\S]*?<\/div>\s*<section class="web-member"/,
  `<div class="web-cards web-cards--events">\n            ${events.map(eventCard).join("\n            ")}\n          </div>\n\n          <section class="web-member"`,
);
index = index.replace(
  /<div class="web-cards web-cards--film">[\s\S]*?<\/div>/,
  `<div class="web-cards web-cards--film">\n            ${featured.map(filmCard).join("\n            ")}\n          </div>`,
);
writeFileSync("index.html", index);

const navLink = `<a href="coleccion.html">Colección</a>`;
const withFeatured = `<a href="coleccion.html">Colección</a>\n                <a href="destacados.html">Destacados</a>`;

for (const name of readdirSync(".")) {
  if (!name.endsWith(".html")) continue;
  let html = readFileSync(name, "utf8");
  if (html.includes("destacados.html") || !html.includes(navLink)) continue;
  html = html.replaceAll(navLink, withFeatured);
  writeFileSync(name, html);
}

console.log(`wrote ${pages.length} pages and linked the home cards`);

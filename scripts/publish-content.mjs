import { readFileSync, writeFileSync } from "node:fs";

const sources = {
  1: ["Turismo de la Ciudad de Córdoba", "https://turismo.cordoba.gob.ar/palacio-ferreyra-museo-evita/"],
  2: ["Museo Evita — colección y Coincidencias extraordinarias", "https://museoevitapalacioferreyra.substack.com/p/el-museo-evita-palacio-ferreyra-renueva"],
  3: ["Museo Evita — colecciones Allievi–Lorenzo y Chateau", "https://museoevitapalacioferreyra.substack.com/p/el-museo-evita-palacio-ferreyra-presenta"],
  4: ["Arte 21 — Universidad Siglo 21", "https://arte.21.edu.ar/"],
  5: ["Swab Barcelona — Colección José Luis Lorenzo", "https://swab.barcelona/es/coleccion-jose-luis-lorenzo/"],
  6: ["Cultural CórdoVA — Club Inkógnito", "https://www.culturalcordova.com.ar/evento/1-club-inkognito-club-de-dibujo-16-00-hs"],
  7: ["Museo Evita — Apertura de Bloque Tres", "https://es.linkedin.com/posts/museo-evita-palacio-ferreya-069351300_inauguraci%C3%B3n-bloque-tres-el-museo-evita-activity-7531428627608137728-Z-kP"],
  8: ["Museo Evita — Misty Soul Choir", "https://es.linkedin.com/posts/museo-evita-palacio-ferreya-069351300_inauguraci%C3%B3n-bloque-tres-misty-soul-activity-7533970348313145346-FcHb"],
  9: ["Museo Evita — Cuenta conmigo", "https://es.linkedin.com/posts/museo-evita-palacio-ferreya-069351300_cine-en-el-palacio-funci%C3%B3n-especial-activity-7532078607523803136-lYNx"],
  10: ["Archivo del museo — agenda de noviembre", "https://www.findglocal.com/AR/C%C3%B3rdoba/351859324838817/Museo-Evita---Palacio-Ferreyra"],
  11: ["Museo Evita — Lo que hacemos en las sombras", "https://museoevitapalacioferreyra.substack.com/p/cine-en-el-palacio-lo-que-hacemos"],
  12: ["Museo Evita — Una canción para mi tierra", "https://museoevitapalacioferreyra.substack.com/p/estreno-en-cine-en-el-palacio-con"],
  13: ["Museo Evita — Pina", "https://museoevitapalacioferreyra.substack.com/p/cine-en-el-palacio-pina-de-win-wenders"],
  14: ["Museo Evita — Argentina x Mondongo", "https://museoevitapalacioferreyra.substack.com/p/argentina-x-mondongo-el-museo-evita"],
  15: ["Museo Evita — Tejido memorial", "https://es.linkedin.com/posts/museo-evita-palacio-ferreya-069351300_inauguraci%C3%B3n-bloque-tres-tejido-memorial-activity-7532422848599003136-IMIS"],
  16: ["Museo Evita — Una isla hecha de agua", "https://es.linkedin.com/posts/museo-evita-palacio-ferreya-069351300_inauguraci%C3%B3n-bloque-tres-una-isla-hecha-activity-7532423427098439680-2Ll2"],
  17: ["Museo Emilio Caraffa — Las cuatro estaciones", "https://museocaraffa.org.ar/coleccion/index.php/2022/04/07/las-cuatro-estaciones-primavera-verano-otono-invierno-poliptico/"],
  18: ["Hoy Día Córdoba — José Malanca", "https://hoydia.com.ar/espectaculos/83752-arte-en-casa-html/"],
  19: ["Museo Nacional de Bellas Artes — Carlos Alonso", "https://media.bellasartes.gob.ar/h/Alonso.pdf"],
  20: ["Agencia Córdoba Cultura — programación de verano", "https://ponelapava.com.ar/contenido/5261/agenda-cultural-de-eventos-del-1-al-6-de-diciembre-de-2026"],
  21: ["Museo Evita — Carlos Alonso habla de Manos anónimas", "https://www.youtube.com/watch?v=8BJmxMSARWE"],
};

const collections = [
  {
    href: "coleccion-provincia.html",
    title: "Colección de arte de la Provincia de Córdoba",
    tag: "Patrimonio provincial",
    mark: "Provincia",
    lead: "De los paisajes de José Malanca a la obra de Antonio Seguí, esta colección permite seguir distintas maneras de mirar y representar Córdoba.",
    body: "El Palacio Ferreyra abrió como museo en 2007 para exhibir obras del patrimonio provincial. Entre los artistas representados se encuentran Emilio Caraffa, Fernando Fader y Benito Quinquela Martín. En 2024, el museo propuso recorrer parte de la colección a partir de cuatro temas: el paisaje, los afectos, la ciudad y la relación entre el cuerpo y el territorio.",
    sources: [1, 2],
  },
  {
    href: "coleccion-esculturas.html",
    title: "Colección de esculturas",
    tag: "Patrimonio provincial · Escultura",
    mark: "Escultura",
    lead: "Un ave, un personaje literario y una sensación dan nombre a tres esculturas de la colección. Sus títulos ofrecen una pista para empezar a mirarlas.",
    body: "En «Gorrión», de Miguel Ángel Budini, podés buscar el contorno que permite reconocer al ave. Frente a «La celestina», de Clara Ferrer Serrano, la atención se desplaza hacia el personaje. «Inquietud», de Sara Galiasso, plantea una pregunta distinta: ¿cómo se le da forma a una emoción?",
    sources: [1],
  },
  {
    href: "coleccion-allievi-lorenzo.html",
    title: "Colección familiar Allievi–Lorenzo",
    tag: "Colección invitada · Archivo 2024",
    mark: "Allievi",
    lead: "Las obras reunidas por Fernando Allievi y María del Carmen Lorenzo llegaron al palacio en la muestra «Todos los caminos conducen a Córdoba».",
    body: "La curadora Natalia Albanese Gisbert puso la colección familiar en conversación con obras del Centro de Arte Contemporáneo Chateau – Antonio Seguí. El escritor Guillermo Daghero imaginó cartas entre personas vinculadas con la exposición. Esas voces acompañaban las piezas y abrían otra forma de conocer a quienes las hicieron, eligieron o conservaron.",
    sources: [3],
  },
  {
    href: "coleccion-chateau.html",
    title: "Colección del Centro de Arte Contemporáneo Chateau – Antonio Seguí",
    tag: "Acervo público invitado",
    mark: "Chateau",
    lead: "El conjunto custodiado por el Chateau permite conocer otra faceta de Antonio Seguí: su trabajo para reunir obras y acercar al público la producción de otros artistas.",
    body: "En 2024, una selección de este patrimonio se presentó en el Palacio Ferreyra. En una sala, las obras de distintas procedencias se encontraban alrededor de la figura humana. En otra, el hilo conductor pasaba por la arquitectura, las calles y las formas de habitar un territorio.",
    sources: [3],
  },
  {
    href: "coleccion-siglo21.html",
    title: "Colección de Arte de la Universidad Siglo 21",
    tag: "Colección universitaria invitada · Archivo 2024",
    mark: "Siglo 21",
    lead: "Esta colección comenzó con artistas de Córdoba y se amplió para incluir obras de arte moderno y contemporáneo del país y del mundo.",
    body: "Parte de su patrimonio pasó por el Palacio Ferreyra en «Coincidencias extraordinarias». La muestra reunió 51 obras de artistas cordobeses procedentes de ocho colecciones. Verlas juntas permitía descubrir artistas y búsquedas que habitualmente se encuentran en espacios distintos.",
    sources: [2, 4],
  },
  {
    href: "coleccion-jose-luis-lorenzo.html",
    title: "Colección José Luis Lorenzo",
    tag: "Colección privada invitada · Archivo 2024",
    mark: "Lorenzo",
    lead: "Fotografías, objetos de diseño, artesanías y antigüedades conviven en esta colección cordobesa que empezó a crecer en los años noventa.",
    body: "José Luis Lorenzo reunió obras de arte contemporáneo con especial interés por la fotografía. Su colección participó en «Coincidencias extraordinarias», la exposición del Palacio Ferreyra que reunió ocho miradas sobre el arte de Córdoba. El conjunto permite pensar qué lleva a alguien a elegir una fotografía, conservar un objeto cotidiano o ver una relación entre ambos.",
    sources: [2, 5],
  },
];

const events = [
  {
    href: "evento-club-inkognito.html",
    title: "Club Inkógnito: una tarde para dibujar",
    iso: "2026-12-09",
    date: "9 de diciembre de 2026",
    time: "16:00",
    place: "Salas del museo",
    tag: "Dibujo",
    extra: "Entrada gratuita",
    lead: "Traé tus materiales y elegí un lugar en la sala. El Club Inkógnito propone una tarde de dibujo libre en compañía.",
    body: "Durante tres horas, ilustradores, estudiantes y personas que dibujan por gusto comparten el museo. Cada participante elige qué observar y cómo llevarlo al papel. Podés seguir el contorno de una obra, probar una técnica o intercambiar ideas con quien dibuja a tu lado.",
    sources: [6],
  },
  {
    href: "evento-bloque-tres.html",
    title: "Apertura de Bloque Tres con Misty Soul Choir",
    iso: "2026-12-03",
    date: "3 de diciembre de 2026",
    time: "19:30",
    place: "Palacio Ferreyra",
    tag: "Inauguración y música",
    extra: "Entrada gratuita",
    lead: "Siete proyectos de arte contemporáneo y una presentación de Misty Soul Choir integraron el programa de apertura del último bloque expositivo de 2026.",
    body: "La propuesta se extendió desde las salas hasta el parque. Entre las novedades estuvieron «Una isla hecha de agua», de Luis González Palma, y «Tejido memorial», de Nopal Estudio. El museo invitó al coro Misty Soul Choir a acompañar la apertura con música en vivo.",
    sources: [7, 8],
  },
  {
    href: "evento-cuenta-conmigo.html",
    title: "Cuenta conmigo: cine en el parque",
    iso: "2026-12-01",
    date: "1 de diciembre de 2026",
    time: "20:30",
    place: "Parque del museo",
    tag: "Cine en el Palacio",
    extra: "Entrada gratuita",
    lead: "«Cuenta conmigo», de Rob Reiner, fue la película elegida para despedir el año de Cine en el Palacio con una función en el parque.",
    body: "Cuatro amigos salen en busca de un chico desaparecido en un pequeño pueblo de Oregón. En el camino aparecen los miedos, las bromas y las confidencias que van a marcar su último verano de infancia. Para esta función, el museo invitó al público a llevar mantas y reposeras.",
    sources: [9],
  },
  {
    href: "evento-diarios-motocicleta.html",
    title: "Diarios de motocicleta",
    iso: "2026-11-24",
    date: "24 de noviembre de 2026",
    time: "18:00",
    place: "Auditorio",
    tag: "Cine en el Palacio",
    extra: "Entrada gratuita",
    lead: "Dos amigos recorren Sudamérica en la película que Walter Salles dedicó al viaje de juventud de Ernesto Guevara y Alberto Granado.",
    body: "La función formó parte de «Viajes: hacia lo desconocido». Gael García Bernal y Rodrigo de la Serna interpretan a los viajeros, cuya mirada sobre el continente cambia a medida que conocen a las personas que viven y trabajan a lo largo de la ruta.",
    sources: [10],
  },
  {
    href: "evento-inteligencia-artificial.html",
    title: "Inteligencia artificial e inteligencia natural: ¿qué nos hace humanos?",
    iso: "2026-11-20",
    date: "20 de noviembre de 2026",
    time: "18:00",
    place: "Auditorio",
    tag: "Charla abierta",
    extra: "Entrada gratuita",
    lead: "¿Puede una máquina comprender lo que dice? Una charla por el Día Mundial de la Filosofía tomó esa pregunta como punto de partida.",
    body: "La propuesta de Nueva Acrópolis Córdoba estuvo a cargo de Franco Soffietti, ingeniero y profesor. El encuentro reunió preguntas de la filosofía y la tecnología sobre la creatividad, el pensamiento y la diferencia entre inteligencia y conciencia.",
    sources: [10],
  },
  {
    href: "evento-sombras.html",
    title: "Lo que hacemos en las sombras",
    iso: "2026-10-20",
    date: "20 de octubre de 2026",
    time: "18:00",
    place: "Palacio Ferreyra",
    tag: "Cine en el Palacio",
    extra: "",
    lead: "Tres vampiros comparten casa y tareas domésticas en esta comedia neozelandesa filmada como si fuera un documental.",
    body: "La película formó parte del ciclo «Modos de ver: realidad y ficción». Sus protagonistas le abren la puerta a un equipo de filmación para mostrarle cómo se convive con siglos de diferencia, cuentas por pagar y hábitos estrictamente nocturnos.",
    sources: [11],
  },
  {
    href: "evento-cancion-tierra.html",
    title: "Una canción para mi tierra",
    iso: "2026-09-29",
    date: "29 de septiembre de 2026",
    time: "18:00",
    place: "Palacio Ferreyra",
    tag: "Cine documental",
    extra: "Entrada gratuita",
    lead: "En escuelas rurales de Córdoba y Santa Fe, un docente propone convertir las preocupaciones ambientales de sus estudiantes en canciones.",
    body: "El documental de Mauricio Albornoz Iniesta sigue al maestro y músico Ramiro Lezcano. De las conversaciones sobre fumigaciones y desmontes nace un proyecto musical que sale del aula y llega al campo. La película fue elegida para cerrar el ciclo «Maestros y discípulos».",
    sources: [12],
  },
  {
    href: "evento-pina.html",
    title: "Pina: la danza de Pina Bausch en el cine",
    iso: "2026-09-22",
    date: "22 de septiembre de 2026",
    time: "18:00",
    place: "Palacio Ferreyra",
    tag: "Cine y danza",
    extra: "",
    lead: "Wim Wenders acerca la cámara a los bailarines para recorrer el universo de la coreógrafa alemana Pina Bausch.",
    body: "¿Qué queda de una maestra en los movimientos de quienes aprendieron con ella? Esa pregunta atraviesa la película y le da un lugar en el ciclo «De maestros y discípulos». La función acercó al público del museo a la danza contemporánea desde el punto de vista del cine.",
    sources: [13],
  },
  {
    href: "evento-argentina-mondongo.html",
    title: "Apertura de Argentina x Mondongo",
    iso: "2026-09-10",
    date: "10 de septiembre de 2026",
    time: "18:30",
    place: "Sala J, segundo piso",
    tag: "Inauguración",
    extra: "",
    lead: "El paisaje de plastilina de Mondongo llegó a Córdoba en una gira federal. La programación de apertura incluyó al músico cordobés Félix San Martín.",
    body: "La muestra reunió la instalación «Argentina» y la pieza «Calavera #3». La primera se extiende a lo largo de quince paneles que los visitantes pueden recorrer buscando detalles en el paisaje. Para la inauguración, Félix San Martín preparó una presentación en el salón principal.",
    sources: [14],
  },
];

const featured = [
  {
    href: "destacado-calaveras-mondongo.html",
    title: "Las calaveras escondidas de Mondongo",
    tag: "Detalle de obra",
    mark: "Mondongo",
    film: true,
    lead: "Acercate al noveno panel de «Argentina». Entre las ramas aparecen pequeñas calaveras que, a primera vista, se confunden con el follaje.",
    body: "Juliana Laffitte y Manuel Mendanha construyeron este paisaje con plastilina sobre madera después de viajar a Entre Ríos. De lejos, la obra se extiende como una sola escena de 45 metros. De cerca, el noveno panel guarda una pista que lo conecta con otra pieza de la muestra: «Calavera #3».",
    sources: [14],
    more: `<p><a href="evento-argentina-mondongo.html">Ver Argentina x Mondongo</a></p>`,
  },
  {
    href: "destacado-tejido-memorial.html",
    title: "Tejido memorial: un telar en el parque",
    tag: "Instalación",
    mark: "Tejido",
    film: true,
    lead: "Fragmentos de barro y metal se unen en una trama de casi cien metros cuadrados pensada para recorrer a pie.",
    body: "María Marta Lara y José Ignacio Gutiérrez, integrantes de Nopal Estudio, crearon esta obra para el parque del museo. Cada fragmento conserva su forma y sus marcas. Al caminar junto al tejido se puede seguir, pieza por pieza, el trabajo de reunirlos.",
    sources: [15],
  },
  {
    href: "destacado-isla-agua.html",
    title: "Una isla hecha de agua: escuchar una imagen",
    tag: "Fotografía y sonido",
    mark: "Isla",
    film: true,
    lead: "En el Cubo de Vidrio y las salas, Luis González Palma propone detenerse a escuchar mientras se mira una fotografía, un retrato o un paisaje.",
    body: "Las fotografías del artista y las instalaciones sonoras realizadas con Sebastián Szyd se cruzan con las obras de la colección permanente. La visita permite volver sobre una misma imagen y descubrir qué cambia cuando también se presta atención a lo que se oye.",
    sources: [16],
  },
  {
    href: "destacado-cuatro-estaciones.html",
    title: "Las cuatro estaciones de José Malanca",
    tag: "Obra del patrimonio",
    mark: "Malanca",
    film: true,
    lead: "¿Qué cambia cuando un pintor vuelve al mismo paisaje en distintas épocas del año? José Malanca respondió con cuatro pinturas de las sierras de Córdoba.",
    body: "Desde su quinta de La Estancita, el artista estudió cómo cambiaban la luz y el color. Pintó «La primavera» en 1949, «El verano» en 1952, «El otoño» en 1953 y «El invierno» en 1954. Para recorrer el conjunto, elegí un punto del paisaje y buscalo en cada pintura.",
    sources: [17, 18],
  },
  {
    href: "destacado-manos-anonimas.html",
    title: "Manos anónimas, de Carlos Alonso",
    tag: "Arte y memoria",
    mark: "Alonso",
    film: true,
    lead: "Carlos Alonso abordó la violencia de la última dictadura argentina en una serie que hoy integra el patrimonio público de Córdoba.",
    body: "Cuando el Palacio Ferreyra abrió como museo en 2007, dedicó una sala a «Manos anónimas». Años después, el museo registró una conversación en la que Alonso cuenta cómo su experiencia y su memoria tomaron forma en estas obras.",
    sources: [19, 21],
    more: `<p><a href="https://www.youtube.com/watch?v=8BJmxMSARWE">Escuchá a Carlos Alonso hablar de la serie</a></p>`,
  },
  {
    href: "destacado-escalera.html",
    title: "La escalera del gran hall",
    tag: "Arquitectura del palacio",
    mark: "Hall",
    film: true,
    lead: "Antes de entrar a las salas, mirá la escalera desde el centro del hall. Desde ahí se entiende cómo se conectaban los pisos de la antigua residencia.",
    body: "El edificio se construyó para la familia Ferreyra y abrió como museo en 2007. La escalera sigue siendo una buena guía para orientarse. Detenete al pie, subí hasta el descanso y volvé a mirar: el mismo hall ofrece dos perspectivas muy distintas.",
    sources: [1],
  },
];

const ref = new Date("2026-12-05T12:00:00-03:00");
const stamp = (iso) => new Date(`${iso}T12:00:00-03:00`);
events.sort((a, b) => {
  const af = stamp(a.iso) >= ref;
  const bf = stamp(b.iso) >= ref;
  if (af !== bf) return af ? -1 : 1;
  return af ? stamp(a.iso) - stamp(b.iso) : stamp(b.iso) - stamp(a.iso);
});

const shellSrc = readFileSync("coleccion.html", "utf8");
const prefix = shellSrc.slice(0, shellSrc.indexOf("<main"));
const suffix = shellSrc.slice(shellSrc.indexOf('<footer class="site-footer">'));

function page(title, description, inner) {
  const head = prefix
    .replace(/<title>[^<]*<\/title>/, `<title>${title} — Palacio Ferreyra</title>`)
    .replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="${description}"`);
  return `${head}<main class="page">\n${inner}\n        ${suffix}`;
}

function sourceLinks(ids) {
  const links = ids
    .map((id) => {
      const [label, url] = sources[id];
      return `<a href="${url}" rel="noopener noreferrer">${label}</a>`;
    })
    .join("<br />");
  return `<p class="detail-sources">Fuentes<br />${links}</p>`;
}

function typeCard(mark, film = false) {
  return `<div class="type-card${film ? "" : ""}" aria-hidden="true">${mark}</div>`;
}

function collectionCard(item) {
  return `<a class="web-card" href="${item.href}">
              <div class="web-card__meta"><span>Colección</span><span class="tag">${item.tag}</span></div>
              ${typeCard(item.mark)}
              <div class="web-card__body">
                <h3>${item.title}</h3>
                <p>${item.lead}</p>
              </div>
            </a>`;
}

function eventCard(item) {
  return `<a class="web-card" href="${item.href}">
              ${typeCard(item.date.replace(/ de \d{4}$/, ""))}
              <div class="web-card__meta"><span>${item.date} · ${item.time}</span><span class="tag">${item.tag}</span></div>
              <h3>${item.title}</h3>
            </a>`;
}

function featureCard(item) {
  return `<a class="web-card web-card--film" href="${item.href}">
              <div class="type-card">${item.mark}</div>
              <div class="web-card__meta"><span>Destacado</span><span class="tag">${item.tag}</span></div>
              <h3>${item.title}</h3>
            </a>`;
}

function listing(kicker, title, lead, klass, cards) {
  return `        <div class="web-wrap listing">
          <p class="crumbs"><a href="index.html">Inicio</a> · ${kicker}</p>
          <div class="web-section__head">
            <h2>${title}</h2>
          </div>
          <p class="listing__lead">${lead}</p>
          <div class="${klass}">
            ${cards}
          </div>
        </div>`;
}

function detail({ item, listHref, listName, facts, more = "" }) {
  return `        <section class="band">
          <div>
            <p class="crumbs"><a href="index.html">Inicio</a> · <a href="${listHref}">${listName}</a></p>
            <h1>${item.title}</h1>
            <p>${item.tag}</p>
          </div>
          <div class="type-card">${item.mark || item.tag}</div>
        </section>
        <article class="detail">
          <div>
            <p>${item.lead}</p>
            <p>${item.body}</p>
            ${more}
            ${sourceLinks(item.sources)}
          </div>
          <aside class="detail__facts">
            ${facts}
          </aside>
        </article>`;
}

writeFileSync(
  "coleccion.html",
  page(
    "Colección",
    "Colecciones del Palacio Ferreyra",
    listing(
      "Colección",
      "Colección",
      "Explorá el patrimonio artístico de Córdoba y las colecciones invitadas que pasaron por el Palacio Ferreyra. Cada ficha cuenta de dónde vienen las obras y qué las vincula con el museo.",
      "web-cards",
      collections.map(collectionCard).join("\n            "),
    ),
  ),
);

writeFileSync(
  "evento.html",
  page(
    "Eventos",
    "Agenda del Palacio Ferreyra",
    listing(
      "Eventos",
      "Eventos",
      "Elegí tu próxima actividad en el palacio o recorré el archivo de funciones, charlas y encuentros del museo.",
      "web-cards web-cards--events",
      events.map(eventCard).join("\n            "),
    ),
  ),
);

writeFileSync(
  "destacados.html",
  page(
    "Destacados",
    "Destacados del Palacio Ferreyra",
    listing(
      "Destacados",
      "Destacados",
      "Una pista escondida en una obra, una historia del edificio y seis maneras de empezar a recorrer el Palacio Ferreyra.",
      "web-cards web-cards--film",
      featured.map(featureCard).join("\n            "),
    ),
  ),
);

for (const item of collections) {
  writeFileSync(
    item.href,
    page(
      item.title,
      item.lead,
      detail({
        item,
        listHref: "coleccion.html",
        listName: "Colección",
        facts: `<p><strong>Etiqueta</strong><br>${item.tag}</p><p><strong>Lugar</strong><br>Palacio Ferreyra</p><p><strong>Tipo</strong><br>Colección</p>`,
      }),
    ),
  );
}

for (const item of events) {
  const upcoming = stamp(item.iso) >= ref;
  writeFileSync(
    item.href,
    page(
      item.title,
      item.lead,
      detail({
        item,
        listHref: "evento.html",
        listName: "Eventos",
        facts: `<p><strong>Fecha</strong><br>${item.date}</p><p><strong>Hora</strong><br>${item.time}</p><p><strong>Lugar</strong><br>${item.place}</p><p><strong>Categoría</strong><br>${item.tag}</p>${item.extra ? `<p><strong>Entrada</strong><br>${item.extra}</p>` : ""}<p><strong>Estado</strong><br>${upcoming ? "Próximo" : "Archivo"}</p>`,
      }),
    ),
  );
}

for (const item of featured) {
  writeFileSync(
    item.href,
    page(
      item.title,
      item.lead,
      detail({
        item,
        listHref: "destacados.html",
        listName: "Destacados",
        facts: `<p><strong>Etiqueta</strong><br>${item.tag}</p><p><strong>Lugar</strong><br>Palacio Ferreyra</p>`,
        more: item.more || "",
      }),
    ),
  );
}

let index = readFileSync("index.html", "utf8");
index = index.replace(
  /<div class="web-cards web-cards--events">[\s\S]*?<\/div>\s*<section class="web-member"/,
  `<div class="web-cards web-cards--events">\n            ${events.slice(0, 3).map(eventCard).join("\n            ")}\n          </div>\n\n          <section class="web-member"`,
);
index = index.replace(
  /<div class="web-cards web-cards--film">[\s\S]*?<section class="web-visit"/,
  `<div class="web-cards web-cards--film">\n            ${featured.slice(0, 3).map(featureCard).join("\n            ")}\n          </div>\n\n          <section class="web-visit"`,
);
writeFileSync("index.html", index);

console.log("events order", events.map((item) => item.iso).join(", "));
console.log("wrote collections", collections.length, "events", events.length, "featured", featured.length);

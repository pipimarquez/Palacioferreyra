import { readFileSync, writeFileSync, readdirSync } from "node:fs";

const groups = [
  {
    label: "Visita",
    href: "visita.html",
    items: [
      ["visita.html", "Planificá tu visita"],
      ["ubicacion.html", "Ubicación"],
      ["tour-gratis.html", "Tour gratis"],
      ["mapa-museo.html", "Mapa del museo"],
      ["accesibilidad.html", "Accesibilidad en el museo"],
    ],
  },
  {
    label: "Miembros",
    href: "hazte-miembro.html",
    items: [
      ["hazte-miembro.html", "Hazte miembro"],
      ["registro.html", "Registro"],
      ["login.html", "Login"],
      ["contrasena.html", "Contraseña"],
      ["seleccion-membresia.html", "Selección de membresía"],
    ],
  },
  {
    label: "Explorá el museo",
    href: "exposicion.html",
    items: [
      ["exposicion.html", "Exposición"],
      ["evento.html", "Evento"],
      ["coleccion.html", "Colección"],
    ],
  },
  {
    label: "Información",
    href: "sobre-el-museo.html",
    items: [
      ["contacto.html", "Contacto"],
      ["sobre-el-museo.html", "Sobre el museo"],
      ["privacidad.html", "Privacidad"],
      ["mapa-del-sitio.html", "Mapa del sitio"],
    ],
  },
  {
    label: "Perfil",
    href: "mi-cuenta.html",
    items: [
      ["mi-cuenta.html", "Mi cuenta"],
      ["mi-membresia.html", "Mi membresía"],
      ["tarjeta-qr.html", "Tarjeta QR de miembro"],
      ["reactivar.html", "Reactivar suscripción"],
    ],
  },
];

const chevron = `<img src="assets/web/chevron.svg" alt="" width="10" height="6" />`;

const nav = `<nav class="site-nav" aria-label="Secciones">
            ${groups
              .map(
                (group) => `<div class="nav-item">
              <button type="button" class="nav-label" data-nav-toggle aria-expanded="false">${group.label}</button>
              <button type="button" class="nav-chevron" data-nav-toggle aria-label="Abrir ${group.label}">
                ${chevron}
              </button>
              <div class="nav-dropdown" hidden>
                ${group.items.map(([href, label]) => `<a href="${href}">${label}</a>`).join("\n                ")}
              </div>
            </div>`,
              )
              .join("\n            ")}
          </nav>`;

const tools = `<div class="site-header__tools">
            <a class="icon-btn" href="buscar.html" aria-label="Buscar">
              <img src="assets/web/search.svg" alt="" />
            </a>
            <a class="icon-btn" href="ticket.html" aria-label="Comprar entradas">
              <img src="assets/web/ticket.svg" alt="" />
            </a>
            <button type="button" class="icon-btn site-header__burger" aria-label="Abrir menú" data-open-menu>
              <img src="assets/web/menu.svg" alt="" />
            </button>
          </div>`;

const mobileNav = `<nav>
          <a href="index.html">Inicio</a>
          ${groups
            .map(
              (group) => `<div class="menu-group">
            <button type="button" class="menu-group__toggle" aria-expanded="false">
              ${group.label}
              <img class="menu-group__chevron" src="assets/web/chevron.svg" alt="" width="10" height="6" />
            </button>
            <div class="menu-group__panel" hidden>
              ${group.items.map(([href, label]) => `<a href="${href}">${label}</a>`).join("\n              ")}
            </div>
          </div>`,
            )
            .join("\n          ")}
          <a href="ticket.html">Ticket</a>
          <a href="buscar.html">Buscador</a>
          <div data-account></div>
        </nav>`;

function shell({ title, description, main, banner = "" }) {
  return `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="assets/web/logo.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="${description}" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Raleway:ital,wght@0,400;0,600;0,700;1,400&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="css/styles.css" />
    <title>${title} — Palacio Ferreyra</title>
  </head>
  <body>
    <div class="app-shell">
      ${banner}
      <header class="site-header">
        <div class="site-header__bar">
          <a class="site-header__brand" href="index.html" aria-label="Inicio Palacio Ferreyra">
            <img class="site-header__logo" src="assets/web/logo.svg" alt="Museo Superior de Arte Evita Palacio Ferreyra" />
          </a>
          ${nav}
          ${tools}
        </div>
      </header>
      <div class="menu-overlay"></div>
      <aside class="menu-panel" aria-hidden="true">
        <button type="button" class="icon-btn" aria-label="Cerrar menú" data-close-menu>✕</button>
        ${mobileNav}
      </aside>
      ${main}
    </div>
    <script src="js/site.js"></script>
  </body>
</html>
`;
}

const pages = [
  ["visita.html", "Visita", "Planificá tu visita", "Martes a domingo de 10:00 a 17:30. Entrada general $5.000. Los miércoles la entrada es gratuita. Av. Hipólito Yrigoyen 511, Nueva Córdoba.", "ubicacion.html", "Ver ubicación"],
  ["ubicacion.html", "Visita", "Ubicación", "El museo está en Av. Hipólito Yrigoyen 511, Nueva Córdoba, Córdoba, Argentina. Se llega en colectivo por el centro y hay bicicleteros sobre la avenida.", "mapa-museo.html", "Ver el mapa"],
  ["tour-gratis.html", "Visita", "Tour gratis", "Los miércoles la entrada es gratuita e incluye una recorrida por la colección permanente, sujeta a aforo.", "visita.html", "Horarios"],
  ["mapa-museo.html", "Visita", "Mapa del museo", "Planta baja: hall, boletería y salas de la colección. Primer piso: exposiciones temporarias y auditorio.", "accesibilidad.html", "Accesibilidad"],
  ["accesibilidad.html", "Visita", "Accesibilidad en el museo", "El acceso principal tiene rampa. Hay baño adaptado en planta baja y asientos en las salas. Escribí antes de tu visita si necesitás otro apoyo.", "contacto.html", "Escribir al museo"],
  ["hazte-miembro.html", "Miembros", "Hazte miembro", "La membresía incluye entradas sin cargo a exposiciones y avisos de eventos. El alta es de mentira: no se cobra nada.", "seleccion-membresia.html", "Elegir membresía"],
  ["registro.html", "Miembros", "Registro", "Dejá tu nombre y un correo para crear la cuenta de demostración.", "login.html", "Ya tengo cuenta"],
  ["contrasena.html", "Miembros", "Contraseña", "La contraseña de la demo necesita una mayúscula, una minúscula y un número. Por ejemplo, Museo123.", "login.html", "Volver a entrar"],
  ["seleccion-membresia.html", "Miembros", "Selección de membresía", "Individual, dúo o grupo familiar. En esta versión la elección queda guardada en el navegador y no genera un pago.", "hazte-miembro.html", "Volver"],
  ["exposicion.html", "Explorá el museo", "Exposición", "Las muestras temporarias cambian durante el año. En la home ves las que están en sala ahora.", "index.html#exposiciones", "Ver en la home"],
  ["evento.html", "Explorá el museo", "Evento", "Cine, visitas y actividades en el palacio. La agenda de la home lista los próximos.", "index.html#eventos", "Ver eventos"],
  ["coleccion.html", "Explorá el museo", "Colección", "La colección permanente recorre arte argentino en las salas históricas del Palacio Ferreyra.", "exposicion.html", "Exposiciones"],
  ["contacto.html", "Información", "Contacto", "Escribinos a hola@palacioferreyra.com o vení a Av. Hipólito Yrigoyen 511, Córdoba.", "sobre-el-museo.html", "Sobre el museo"],
  ["sobre-el-museo.html", "Información", "Sobre el museo", "El Museo Superior de Arte Evita — Palacio Ferreyra ocupa un palacio de Nueva Córdoba. Abre de martes a domingo.", "visita.html", "Planificá tu visita"],
  ["privacidad.html", "Información", "Privacidad", "Esta demo no envía datos a un servidor. El correo del newsletter y la compra de mentira quedan solo en este navegador.", "mapa-del-sitio.html", "Mapa del sitio"],
  ["buscar.html", "Buscador", "Buscador", "Buscá una sala, una exposición o una página del museo. Esta versión lista las secciones del sitio.", "mapa-del-sitio.html", "Ver todas las páginas"],
  ["mi-cuenta.html", "Perfil", "Mi cuenta", "Acá aparece el correo con el que entraste en la demo. Si todavía no entraste, el login es de mentira.", "login.html", "Entrar"],
  ["mi-membresia.html", "Perfil", "Mi membresía", "El estado de la membresía de demostración. No hay débito ni renovación automática.", "seleccion-membresia.html", "Cambiar plan"],
  ["tarjeta-qr.html", "Perfil", "Tarjeta QR de miembro", "La tarjeta muestra un código de visita. En esta versión el código es de ejemplo y no abre un molinete real.", "mi-membresia.html", "Mi membresía"],
  ["reactivar.html", "Perfil", "Reactivar suscripción", "Si la membresía de la demo figura vencida, desde acá se vuelve a activar sin cobrar.", "mi-membresia.html", "Ver membresía"],
  ["ticket.html", "Ticket", "Ticket", "Elegí la fecha, el tipo de entrada y el medio de pago. No se procesa ningún cobro.", "fecha.html", "Elegir fecha"],
];

const footer = `<footer class="site-footer">
        <div class="site-footer__legal">
          <span>Algunos derechos reservados, Museo superior de arte Evita Palacio Ferreyra</span>
          <span class="site-footer__links">
            <a href="sobre-el-museo.html">Sobre el museo</a>
            <a href="contacto.html">Contacto</a>
            <a href="privacidad.html">Privacidad</a>
            <a href="mapa-del-sitio.html">Mapa del sitio</a>
          </span>
        </div>
      </footer>`;

for (const [file, kicker, title, text, nextHref, nextLabel] of pages) {
  const main = `<main class="page">
        <article class="interior">
          <p class="interior__kicker">${kicker}</p>
          <h1>${title}</h1>
          <p>${text}</p>
          <a class="btn btn--dark" href="${nextHref}">${nextLabel}</a>
        </article>
        ${footer}
      </main>`;
  writeFileSync(file, shell({ title, description: `${title} — Palacio Ferreyra`, main }));
}

const mapSections = [
  ["Ticket", [["ticket.html", "Ticket"], ["fecha.html", "Fecha"], ["tipo.html", "Tipo"], ["pago.html", "Pasarela de pago"], ["confirmacion.html", "Confirmación"]]],
  ...groups.map((group) => [group.label, group.items]),
  ["Buscador", [["buscar.html", "Buscador"]]],
];

const mapHtml = mapSections
  .map(
    ([title, items]) => `<section>
            <h2>${title}</h2>
            <ul>
              ${items.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join("\n              ")}
            </ul>
          </section>`,
  )
  .join("\n          ");

writeFileSync(
  "mapa-del-sitio.html",
  shell({
    title: "Mapa del sitio",
    description: "Mapa del sitio — Palacio Ferreyra",
    main: `<main class="page">
        <article class="interior">
          <p class="interior__kicker">Información</p>
          <h1>Mapa del sitio</h1>
          <p>Todas las páginas del sitio, agrupadas como en el mapa de navegación.</p>
          <div class="site-map">
          ${mapHtml}
          </div>
        </article>
        ${footer}
      </main>`,
  }),
);

function checkoutPage({ file, title, body, nextHref, nextLabel }) {
  writeFileSync(
    file,
    shell({
      title,
      description: `${title} — Palacio Ferreyra`,
      banner: `<div class="demo-banner">Demo · compra de mentira · sin pagos reales</div>`,
      main: `<main class="page checkout-shell" data-checkout>
        <h1 class="page-title">${title}</h1>
        ${body}
        <div class="checkout-bar">
          <div class="checkout-bar__total"><span>Pagarás</span><strong data-total>$ 5.000</strong></div>
          <a class="btn btn--dark" data-next href="${nextHref}">${nextLabel}</a>
        </div>
      </main>`,
    }),
  );
}

checkoutPage({
  file: "fecha.html",
  title: "Elegí la fecha",
  nextHref: "tipo.html",
  nextLabel: "Siguiente",
  body: `<div class="date-grid" data-dates></div>`,
});

checkoutPage({
  file: "tipo.html",
  title: "Tipo de entrada",
  nextHref: "pago.html",
  nextLabel: "Siguiente",
  body: `<div class="qty-row">
          <button type="button" class="qty-card is-selected" data-ticket="general">
            <div class="qty-card__top"><strong>General</strong><span>$ 5.000</span></div>
            <p>A partir de los 16 años. Incluye acceso a la colección permanente.</p>
          </button>
          <button type="button" class="qty-card" data-ticket="reduced">
            <div class="qty-card__top"><strong>Reducida</strong><span>$ 2.500</span></div>
            <p>Estudiantes, docentes y jubilados con acreditación.</p>
          </button>
          <button type="button" class="qty-card" data-ticket="free">
            <div class="qty-card__top"><strong>Miércoles gratis</strong><span>$ 0</span></div>
            <p>Entrada gratuita los miércoles. Cupos sujetos a aforo.</p>
          </button>
          <div class="qty-controls" aria-label="Cantidad">
            <button type="button" aria-label="Restar" data-minus>−</button>
            <strong data-quantity>1</strong>
            <button type="button" aria-label="Sumar" data-plus>+</button>
          </div>
        </div>`,
});

checkoutPage({
  file: "pago.html",
  title: "Pasarela de pago",
  nextHref: "confirmacion.html",
  nextLabel: "Confirmar compra",
  body: `<div class="pay-panel">
          <button type="button" class="pay-option" data-method="tarjeta" aria-pressed="false">
            <span class="pay-option__radio"><span data-radio hidden></span></span>
            <span class="pay-option__label">Tarjeta</span>
          </button>
          <button type="button" class="pay-option" data-method="mercadopago" aria-pressed="true">
            <span class="pay-option__radio"><span data-radio></span></span>
            <span class="pay-option__label">Mercado pago</span>
          </button>
          <button type="button" class="pay-option" data-method="paypal" aria-pressed="false">
            <span class="pay-option__radio"><span data-radio hidden></span></span>
            <span class="pay-option__label">Paypal</span>
          </button>
          <p class="pay-note" data-pay-note></p>
        </div>`,
});

writeFileSync(
  "comprar.html",
  `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="refresh" content="0; url=fecha.html" />
    <title>Comprar entradas — Palacio Ferreyra</title>
    <script>location.replace("fecha.html")</script>
  </head>
  <body>
    <p><a href="fecha.html">Continuar a la fecha</a></p>
  </body>
</html>
`,
);

for (const file of readdirSync(".").filter((name) => name.endsWith(".html") && name !== "comprar.html")) {
  let html = readFileSync(file, "utf8");
  if (!html.includes('class="site-nav"')) continue;
  html = html.replace(/<nav class="site-nav"[\s\S]*?<\/nav>/, nav);
  html = html.replace(/<div class="site-header__tools">[\s\S]*?<\/div>/, tools);
  html = html.replace(/<aside class="menu-panel"[\s\S]*?<\/aside>/, `<aside class="menu-panel" aria-hidden="true">
        <button type="button" class="icon-btn" aria-label="Cerrar menú" data-close-menu>✕</button>
        ${mobileNav}
      </aside>`);
  html = html.replaceAll('href="comprar.html"', 'href="ticket.html"');
  html = html.replaceAll('href="index.html#visita">Sobre el museo', 'href="sobre-el-museo.html">Sobre el museo');
  html = html.replaceAll('href="mailto:hola@palacioferreyra.com">Contacto', 'href="contacto.html">Contacto');
  html = html.replaceAll('href="login.html">Privacidad', 'href="privacidad.html">Privacidad');
  writeFileSync(file, html);
}

console.log("pages written");

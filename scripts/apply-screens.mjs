import { readFileSync, writeFileSync, readdirSync } from "node:fs";

const footer = `<footer class="site-footer">
        <div class="site-footer__top">
          <div class="site-footer__identity">
            <img src="assets/web/logo.svg" alt="" />
            <p>Av. Hipólito Yrigoyen 511, Córdoba Argentina<br />Martes a domingos y feriados: De 10:00 a 17:30h<br />Entrada gratis los miercoles</p>
          </div>
          <form class="site-footer__news" data-newsletter>
            <p class="site-footer__kicker">Newsletter</p>
            <h2>Te contamos todas las novedades</h2>
            <label class="field">
              <span class="field__label">Correo electrónico</span>
              <div class="field__control"><input type="email" name="email" required aria-label="Correo electrónico" /></div>
            </label>
            <p class="newsletter__note">Solo enviaremos material del museo no compartiremos tus datos</p>
            <button class="btn btn--dark" type="submit">Enviar</button>
          </form>
        </div>
        <nav class="footer-map" aria-label="Mapa del sitio">
          <div><h2>Ticket</h2><a href="ticket.html">Ticket</a><a href="fecha.html">Fecha</a><a href="tipo.html">Tipo</a><a href="pago.html">Pasarela de pago</a><a href="confirmacion.html">Confirmación</a></div>
          <div><h2>Visita</h2><a href="visita.html">Planificá tu visita</a><a href="ubicacion.html">Ubicación</a><a href="tour-gratis.html">Tour gratis</a><a href="mapa-museo.html">Mapa del museo</a><a href="accesibilidad.html">Accesibilidad</a></div>
          <div><h2>Miembros</h2><a href="hazte-miembro.html">Hazte miembro</a><a href="registro.html">Registro</a><a href="login.html">Login</a><a href="contrasena.html">Contraseña</a><a href="seleccion-membresia.html">Selección de membresía</a></div>
          <div><h2>Explorá el museo</h2><a href="exposicion.html">Exposición</a><a href="detalle-exposicion.html">Ficha de exposición</a><a href="evento.html">Evento</a><a href="coleccion.html">Colección</a></div>
          <div><h2>Información</h2><a href="contacto.html">Contacto</a><a href="sobre-el-museo.html">Sobre el museo</a><a href="privacidad.html">Privacidad</a><a href="mapa-del-sitio.html">Mapa del sitio</a></div>
          <div><h2>Perfil</h2><a href="mi-cuenta.html">Mi cuenta</a><a href="mi-membresia.html">Mi membresía</a><a href="tarjeta-qr.html">Tarjeta QR</a><a href="reactivar.html">Reactivar suscripción</a><a href="buscar.html">Buscador</a></div>
        </nav>
        <div class="socials">
          <a href="#redes" aria-label="Facebook"><img src="assets/web/social-1.svg" alt="" /></a>
          <a href="#redes" aria-label="Instagram"><img src="assets/web/social-2.svg" alt="" /></a>
          <a href="#redes" aria-label="TikTok"><img src="assets/web/social-3.svg" alt="" /></a>
          <a href="#redes" aria-label="X"><img src="assets/web/social-4.svg" alt="" /></a>
          <a href="#redes" aria-label="WhatsApp"><img src="assets/web/social-5.svg" alt="" /></a>
          <a href="#redes" aria-label="YouTube"><img src="assets/web/social-6.svg" alt="" /></a>
          <a href="#redes" aria-label="Telegram"><img src="assets/web/social-7.svg" alt="" /></a>
        </div>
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

const cards = (href) =>
  [1, 2, 3, 4]
    .map(
      () => `<a class="plain-card" href="${href}"><span class="thumb"></span><strong>Nombre</strong><span>Descripción sobre la colección</span></a>`,
    )
    .join("");

const mains = {
  "buscar.html": `<main class="page" data-search>
        <article class="interior search-box">
          <h1>Resultado de busqueda</h1>
          <label class="field"><span class="field__label">Buscar</span><div class="field__control"><input name="q" value="" placeholder="Alejandro" /></div></label>
          <div data-search-out></div>
        </article>
        ${footer}
      </main>`,
  "exposicion.html": `<main class="page">
        <section class="band"><div><p class="crumbs"><a href="index.html">Inicio</a> · Exposiciones</p><h1>Exposiciones</h1><label class="field"><span class="field__label">Buscar</span><div class="field__control"><input placeholder="Nombre de la muestra" /></div></label></div><div class="lofi-shape" aria-hidden="true"></div></section>
        <p class="section-label">En septiembre</p>
        <div class="catalog-4">${cards("detalle-exposicion.html")}</div>
        ${footer}
      </main>`,
  "evento.html": `<main class="page">
        <section class="band"><div><p class="crumbs"><a href="index.html">Inicio</a> · Eventos</p><h1>Eventos</h1><div class="filters"><span>Filtro A</span><span>Filtro B</span><span>Filtro C</span></div></div><div class="lofi-shape" aria-hidden="true"></div></section>
        <p class="section-label">En septiembre</p>
        <div class="catalog-4">${cards("evento.html")}</div>
        ${footer}
      </main>`,
  "coleccion.html": `<main class="page">
        <section class="band"><div><p class="crumbs"><a href="index.html">Inicio</a> · Colección</p><h1>Colección</h1><p>Arte argentino en las salas históricas del Palacio Ferreyra.</p></div><div class="lofi-shape" aria-hidden="true"></div></section>
        <p class="section-label">En sala</p>
        <div class="catalog-4">${cards("detalle-exposicion.html")}</div>
        ${footer}
      </main>`,
  "detalle-exposicion.html": `<main class="page">
        <section class="band"><div><p class="crumbs"><a href="index.html">Inicio</a> · <a href="exposicion.html">Exposición</a> · Nombre</p><h1>Nombre de la exposicion</h1><p>Introducción sobre la exposicion e información destacada</p></div><div class="lofi-shape" aria-hidden="true"></div></section>
        <article class="detail">
          <div><h2>Descripción</h2><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris hendrerit tincidunt enim ut tempus. Cras sollicitudin nisi libero, at pharetra risus porta a.</p><div class="detail-grid"><span class="thumb"></span><span class="thumb"></span><span class="thumb"></span><span class="thumb"></span></div><h2>Título</h2><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum non nisi vel leo laoreet commodo eu id nisl.</p></div>
          <aside class="detail__facts"><p><strong>Fecha</strong><br>24 y 15 de septiembre</p><p><strong>Localización</strong><br>Ala este</p><p><strong>Aforo</strong><br>Descripción sobre la colección</p><p><strong>Accesibilidad</strong><br>Rampa en el acceso y baño adaptado</p></aside>
        </article>
        ${footer}
      </main>`,
  "login.html": `<main class="page split">
        <div class="split__form">
          <p class="crumbs"><a href="index.html">Inicio</a> · Entrar a mi cuenta</p>
          <h1 class="page-title" style="padding-left:0">Entrar a mi cuenta</h1>
          <form class="form-stack" data-login novalidate>
            <label class="field"><span class="field__label">Correo electrónico</span><div class="field__control"><input type="email" name="email" autocomplete="email" required /></div></label>
            <label class="field"><span class="field__label">Contraseña</span><div class="field__control"><input type="password" name="password" autocomplete="current-password" required /><button type="button" class="field__icon-btn" data-toggle-password aria-label="Mostrar contraseña"><img src="assets/visibility.svg" alt="" width="16" height="16" /></button></div><span class="field__hint" data-password-hint hidden>Debe contener al menos una minúscula, una mayúscula y un número</span></label>
            <div class="alert" data-login-error hidden>Contraseña o correo incorrecto</div>
            <button class="btn btn--dark" type="submit">Ingresar</button>
            <a class="link" href="contrasena.html">¿Olvidaste tu contraseña?</a>
          </form>
          <div class="auth-extra"><h2>¿Aún no eres miembro?</h2><a class="btn btn--dark" href="registro.html">Registrarme</a></div>
        </div>
        <div class="split__panel"><div class="lofi-shape" aria-hidden="true"></div></div>
      </main>`,
  "contrasena.html": `<main class="page split">
        <div class="split__form">
          <p class="crumbs"><a href="index.html">Inicio</a> · <a href="login.html">Login</a> · Recuperar contraseña</p>
          <h1>Recuperar contraseña</h1>
          <form class="form-stack" data-recover>
            <label class="field"><span class="field__label">Correo electrónico</span><div class="field__control"><input type="email" required /></div></label>
            <button class="btn btn--dark" type="submit">Enviar nueva contraseña</button>
          </form>
        </div>
        <div class="split__panel"><div class="lofi-shape" aria-hidden="true"></div></div>
      </main>`,
  "nueva-contrasena.html": `<main class="page split">
        <div class="split__form">
          <p class="crumbs"><a href="index.html">Inicio</a> · <a href="login.html">Login</a> · Nueva contraseña</p>
          <h1>Nueva contraseña</h1>
          <p>Tu contraseña nueva ya esta activa</p>
          <a class="btn btn--dark" href="login.html">Entrar a mi cuenta</a>
        </div>
        <div class="split__panel"><div class="lofi-shape" aria-hidden="true"></div></div>
      </main>`,
  "registro.html": `<main class="page split">
        <div class="split__form">
          <p class="crumbs"><a href="index.html">Inicio</a> · Registro</p>
          <p class="steps"><span class="is-done">Datos personales</span><span>Seleccionar membresía</span><span>Pago</span></p>
          <h1>Datos personales</h1>
          <form class="form-stack" action="seleccion-membresia.html">
            <label class="field"><span class="field__label">Nombre</span><div class="field__control"><input required /></div></label>
            <label class="field"><span class="field__label">Apellido</span><div class="field__control"><input required /></div></label>
            <label class="field"><span class="field__label">Correo electrónico</span><div class="field__control"><input type="email" required /></div></label>
            <label class="field"><span class="field__label">Teléfono</span><div class="field__control"><input required /></div></label>
            <label class="field"><span class="field__label">Contraseña</span><div class="field__control"><input type="password" required /></div></label>
            <button class="btn btn--dark" type="submit">Continuar</button>
          </form>
        </div>
        <div class="split__panel"><div class="lofi-shape" aria-hidden="true"></div></div>
      </main>`,
  "seleccion-membresia.html": `<main class="page split">
        <div class="split__form">
          <p class="crumbs"><a href="index.html">Inicio</a> · Registro</p>
          <p class="steps"><span class="is-done">Datos personales</span><span class="is-done">Seleccionar membresía</span><span>Pago</span></p>
          <h1>Seleccionar membresía</h1>
          <a class="member-option" href="pago-membresia.html"><span><strong>Amigo del palacio</strong><br>Ideal para un miembro. $85.000 por año</span></a>
          <a class="member-option" href="pago-membresia.html"><span><strong>Familia del palacio</strong><br>Ideal para familias. $85.000 por año</span></a>
          <a class="member-option" href="pago-membresia.html"><span><strong>Círculo Ferreyra</strong><br>Para investigadores, artistas, curadores y mecenas.</span></a>
          <p>No quiero membresía, pagaré mis entradas cada vez. <a href="ticket.html">Comprar ticket</a></p>
        </div>
        <div class="split__panel"><div class="lofi-shape" aria-hidden="true"></div></div>
      </main>`,
  "pago-membresia.html": `<main class="page split">
        <div class="split__form">
          <p class="crumbs"><a href="index.html">Inicio</a> · Registro</p>
          <p class="steps"><span class="is-done">Datos personales</span><span class="is-done">Seleccionar membresía</span><span class="is-done">Pago</span></p>
          <h1>Datos del pago</h1>
          <form class="form-stack" action="confirmar-membresia.html">
            <div class="filters"><span>Card</span><span>Mercado Pago</span><span>Paypal</span></div>
            <label class="field"><span class="field__label">Nombre</span><div class="field__control"><input required /></div></label>
            <label class="field"><span class="field__label">Número de tarjeta</span><div class="field__control"><input required /></div></label>
            <label class="field"><span class="field__label">Fecha de expiración</span><div class="field__control"><input required /></div></label>
            <label class="field"><span class="field__label">CVC</span><div class="field__control"><input required /></div></label>
            <p>Pagarás $85.000</p>
            <button class="btn btn--dark" type="submit">Continuar</button>
          </form>
        </div>
        <div class="split__panel"><div class="lofi-shape" aria-hidden="true"></div></div>
      </main>`,
  "confirmar-membresia.html": `<main class="page split">
        <div class="split__form">
          <p class="crumbs"><a href="index.html">Inicio</a> · Registro</p>
          <h1>Confirmar pago</h1>
          <p><strong>Membresía</strong><br>Familia del palacio · $85.000 por año</p>
          <p><strong>Datos personales</strong><br>Demo del museo</p>
          <p><strong>Datos del pago</strong><br>Tarjeta de demostración</p>
          <p>Pagarás $85.000. No se cobra nada.</p>
          <a class="btn btn--dark" href="mi-cuenta.html">Pagar</a>
        </div>
        <div class="split__panel"><div class="lofi-shape" aria-hidden="true"></div></div>
      </main>`,
  "hazte-miembro.html": `<main class="page">
        <section class="band"><div><p class="crumbs"><a href="index.html">Inicio</a> · Hazte miembro</p><h1>Hazte miembro</h1><p>El museo también puede ser tuyo</p></div><div class="lofi-shape" aria-hidden="true"></div></section>
        <article class="detail">
          <div>
            <a class="member-option" href="seleccion-membresia.html"><span><strong>Amigo del palacio</strong><br>Ideal para un miembro. Entradas todo el año.</span></a>
            <a class="member-option" href="seleccion-membresia.html"><span><strong>Familia del palacio</strong><br>Ideal para familias. Entradas todo el año.</span></a>
            <a class="member-option" href="seleccion-membresia.html"><span><strong>Círculo Ferreyra</strong><br>Investigadores, artistas, curadores y mecenas.</span></a>
            <p><a class="btn btn--dark" href="registro.html">Registrarme</a> <a class="btn" href="login.html">Entrar a mi cuenta</a></p>
          </div>
          <aside class="detail__facts"><p>Una membresía pensada para quienes quieren visitar el museo durante todo el año y descontar cada nueva exposición.</p><p>Entrada general sin tope durante un año, descuentos en la tienda y aviso de actividades.</p></aside>
        </article>
        ${footer}
      </main>`,
  "mi-cuenta.html": `<main class="page account">
        <div class="split__form">
          <p class="crumbs"><a href="index.html">Inicio</a> · Mi cuenta</p>
          <h1>Mi cuenta</h1>
          <p><strong>Nombre Apellido</strong><br>+54 9 351 000000<br><a href="registro.html">Editar</a></p>
          <p><a href="mi-membresia.html">Membresía Familia del palacio</a></p>
          <p><a href="pago-membresia.html">Método de pago</a></p>
          <p><button type="button" class="menu-link" onclick="localStorage.removeItem('pf-user');location.href='index.html'">Cerrar sesión</button></p>
        </div>
        <aside class="account__side">
          <div class="qr-card"><div class="qr-card__code"></div><strong>Silvia Marquez</strong><br>Familia del palacio<br><a class="btn btn--dark" href="tarjeta-qr.html">Descargar pdf</a></div>
        </aside>
      </main>`,
  "fecha.html": `<main class="page split" data-checkout>
        <div class="split__form">
          <p class="crumbs"><a href="index.html">Inicio</a> · Compra de ticket</p>
          <p class="steps"><span class="is-done">Seleccionar fecha</span><span>Seleccionar entradas</span><span>Datos personales</span><span>Pagar</span></p>
          <h1>Seleccionar fecha</h1>
          <div data-calendar></div>
          <p><a class="btn btn--dark" data-next href="tipo.html">Continuar</a></p>
          <p>Pagarás <strong data-total>$ 5.000</strong></p>
        </div>
        <div class="split__panel"><div class="lofi-shape" aria-hidden="true"></div></div>
      </main>`,
  "tipo.html": `<main class="page split" data-checkout>
        <div class="split__form">
          <p class="crumbs"><a href="fecha.html">Fecha</a> · Tipo</p>
          <h1>Seleccionar el tipo de ticket</h1>
          <div class="line-row"><span><strong>General $5000</strong><br>Acceso a la colección y exposiciones temporarias</span><span><button type="button" data-line-minus="general" aria-label="Restar general">−</button> <strong data-count="general">0</strong> <button type="button" data-line-plus="general" aria-label="Sumar general">+</button></span></div>
          <div class="line-row"><span><strong>Miércoles gratis</strong><br>Acceso general para todo público</span><span><button type="button" data-line-minus="free">−</button> <strong data-count="free">0</strong> <button type="button" data-line-plus="free">+</button></span></div>
          <div class="line-row"><span><strong>Menores de hasta 16 años gratis</strong></span><span><button type="button" data-line-minus="menores">−</button> <strong data-count="menores">0</strong> <button type="button" data-line-plus="menores">+</button></span></div>
          <div class="line-row"><span><strong>Estudiantes gratis</strong></span><span><button type="button" data-line-minus="estudiantes">−</button> <strong data-count="estudiantes">0</strong> <button type="button" data-line-plus="estudiantes">+</button></span></div>
          <div class="line-row"><span><strong>Jubilados gratis</strong></span><span><button type="button" data-line-minus="jubilados">−</button> <strong data-count="jubilados">0</strong> <button type="button" data-line-plus="jubilados">+</button></span></div>
          <div class="line-row"><span><strong>Grupo familiar $10.000</strong></span><span><button type="button" data-line-minus="familiar">−</button> <strong data-count="familiar">0</strong> <button type="button" data-line-plus="familiar">+</button></span></div>
          <div class="line-row"><span><strong>Entrada combinada $8.000</strong></span><span><button type="button" data-line-minus="combinada">−</button> <strong data-count="combinada">0</strong> <button type="button" data-line-plus="combinada">+</button></span></div>
          <p><a class="btn btn--dark" data-next href="pago.html">Continuar</a></p>
          <p>Pagarás <strong data-total>$ 0</strong></p>
        </div>
        <div class="split__panel"><div class="lofi-shape" aria-hidden="true"></div></div>
      </main>`,
};

function setMain(file, main) {
  const html = readFileSync(file, "utf8");
  if (!html.includes("<main")) {
    const fresh = readFileSync("visita.html", "utf8").replace(/<title>[\s\S]*?<\/title>/, `<title>${file}</title>`);
    writeFileSync(file, fresh.replace(/<main[\s\S]*?<\/main>/, main));
    return;
  }
  writeFileSync(file, html.replace(/<main[\s\S]*?<\/main>/, main));
}

for (const [file, main] of Object.entries(mains)) setMain(file, main);

for (const file of readdirSync(".").filter((name) => name.endsWith(".html"))) {
  let html = readFileSync(file, "utf8");
  if (html.includes("<footer")) html = html.replace(/<footer[\s\S]*?<\/footer>/, footer);
  else html = html.replace("</main>", `</main>\n      ${footer}`);
  writeFileSync(file, html);
}

console.log("screens applied");

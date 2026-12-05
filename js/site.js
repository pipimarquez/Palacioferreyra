const USER_KEY = "pf-user";
const PURCHASE_KEY = "pf-purchase";

function readJson(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "null");
  } catch {
    return null;
  }
}

function money(value) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(value);
}

function emptyDraft() {
  return {
    date: "",
    quantity: 1,
    ticketType: "general",
    name: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    method: "mercadopago",
  };
}

function loadDraft() {
  return { ...emptyDraft(), ...(readJson(PURCHASE_KEY) || {}) };
}

function saveDraft(draft) {
  localStorage.setItem(PURCHASE_KEY, JSON.stringify(draft));
}

const PRICES = {
  general: 5000,
  reduced: 2500,
  free: 0,
  menores: 0,
  estudiantes: 0,
  jubilados: 0,
  discapacidad: 0,
  familiar: 10000,
  combinada: 8000,
  educativo: 0,
};

function totalFor(draft) {
  if (draft.lines && Object.keys(draft.lines).length) {
    return Object.entries(draft.lines).reduce(
      (sum, [key, qty]) => sum + (PRICES[key] || 0) * Number(qty || 0),
      0,
    );
  }
  if (draft.ticketType === "free") return 0;
  const unit = PRICES[draft.ticketType] || 5000;
  return unit * (Number(draft.quantity) || 1);
}

function isoDate(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function upcomingDates(count = 6) {
  const dates = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);
  while (dates.length < count) {
    if (cursor.getDay() !== 1) {
      dates.push({
        iso: isoDate(cursor),
        weekday: cursor.toLocaleDateString("es-AR", { weekday: "long" }),
        label: cursor.toLocaleDateString("es-AR", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        }),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return dates;
}

function openMenu() {
  document.querySelector(".menu-overlay")?.classList.add("is-open");
  document.querySelector(".menu-panel")?.classList.add("is-open");
}

function closeMenu() {
  document.querySelector(".menu-overlay")?.classList.remove("is-open");
  document.querySelector(".menu-panel")?.classList.remove("is-open");
}

const AUTH_PAGES = ["mi-cuenta.html", "mi-membresia.html", "tarjeta-qr.html", "reactivar.html"];

function onAuthPage() {
  return AUTH_PAGES.some((name) => location.pathname.endsWith(name));
}

function renderAccount() {
  const user = readJson(USER_KEY);
  const loggedIn = Boolean(user?.email);
  document.querySelectorAll("[data-auth-nav]").forEach((node) => {
    node.hidden = !loggedIn;
    if (!loggedIn) node.classList.remove("is-open");
  });
  if (!loggedIn && onAuthPage()) {
    location.replace("login.html");
    return;
  }
  const slot = document.querySelector("[data-account]");
  if (!slot) return;
  if (loggedIn) {
    slot.innerHTML = `<button type="button" class="menu-link" data-logout>Cerrar sesión (${user.email})</button>`;
    slot.querySelector("[data-logout]")?.addEventListener("click", () => {
      localStorage.removeItem(USER_KEY);
      closeMenu();
      if (onAuthPage()) {
        location.href = "index.html";
        return;
      }
      renderAccount();
    });
    return;
  }
  slot.innerHTML = `<a href="login.html">Entrar a mi cuenta</a>`;
}

function closeDropdowns() {
  document.querySelectorAll(".nav-item.is-open").forEach((item) => {
    item.classList.remove("is-open");
    item.querySelector("[data-nav-toggle]")?.setAttribute("aria-expanded", "false");
    const menu = item.querySelector(".nav-dropdown");
    if (menu) menu.hidden = true;
  });
}

document.querySelectorAll("[data-nav-toggle]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    const item = button.closest(".nav-item");
    const menu = item.querySelector(".nav-dropdown");
    const willOpen = menu.hidden;
    closeDropdowns();
    if (willOpen) {
      item.classList.add("is-open");
      button.setAttribute("aria-expanded", "true");
      menu.hidden = false;
    }
  });
});

document.addEventListener("click", closeDropdowns);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeDropdowns();
});

document.querySelectorAll(".menu-group__toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const group = button.closest(".menu-group");
    const panel = group.querySelector(".menu-group__panel");
    const willOpen = panel.hidden;
    panel.hidden = !willOpen;
    group.classList.toggle("is-open", willOpen);
    button.setAttribute("aria-expanded", String(willOpen));
  });
});

document.querySelector("[data-open-menu]")?.addEventListener("click", openMenu);
document.querySelector("[data-close-menu]")?.addEventListener("click", closeMenu);
document.querySelector(".menu-overlay")?.addEventListener("click", closeMenu);
document.querySelectorAll(".menu-panel a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});
renderAccount();

document.querySelectorAll("[data-newsletter]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const button = form.querySelector("button");
    if (button) button.textContent = "Listo";
  });
});

const loginForm = document.querySelector("[data-login]");
if (loginForm) {
  const email = loginForm.querySelector('input[name="email"]');
  const password = loginForm.querySelector('input[name="password"]');
  const toggle = loginForm.querySelector("[data-toggle-password]");
  const alert = loginForm.querySelector("[data-login-error]");
  const hint = loginForm.querySelector("[data-password-hint]");

  toggle?.addEventListener("click", () => {
    const showing = password.type === "text";
    password.type = showing ? "password" : "text";
    toggle.setAttribute("aria-label", showing ? "Mostrar contraseña" : "Ocultar contraseña");
  });

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const typedEmail = email.value.trim().toLowerCase();
    const typedPassword = password.value.trim();
    const fakeAccounts = {
      "prueba@prueba.com": { password: "preba", name: "Prueba" },
      "prueba2@prueba.com": { password: "prueba", name: "Prueba 2" },
    };
    const account = fakeAccounts[typedEmail];
    const fakeUser = Boolean(account && typedPassword === account.password);
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(typedEmail);
    const passwordOk = fakeUser || (!account && /[a-z]/.test(typedPassword) && /[A-Z]/.test(typedPassword) && /\d/.test(typedPassword));
    const rejected = !emailOk || !passwordOk || typedEmail === "error@demo.com";
    email.closest(".field__control")?.classList.toggle("field__control--error", !emailOk);
    password.closest(".field__control")?.classList.toggle("field__control--error", !passwordOk);
    if (hint) hint.hidden = Boolean(account) || passwordOk || typedPassword.length === 0;
    if (alert) alert.hidden = !rejected;
    if (rejected) return;
    localStorage.setItem(
      USER_KEY,
      JSON.stringify(fakeUser ? { email: typedEmail, name: account.name } : { email: email.value.trim() }),
    );
    window.location.href = "index.html";
  });
}

const checkout = document.querySelector("[data-checkout]");
if (checkout) {
  const draft = loadDraft();
  const dates = upcomingDates(6);
  if (!draft.date) draft.date = dates[0].iso;
  const total = checkout.querySelector("[data-total]");
  const dateGrid = checkout.querySelector("[data-dates]");

  function paint() {
    if (total) total.textContent = money(totalFor(draft));
    const quantity = checkout.querySelector("[data-quantity]");
    if (quantity) quantity.textContent = String(draft.quantity);
    checkout.querySelectorAll("[data-ticket]").forEach((button) => {
      button.classList.toggle("is-selected", button.dataset.ticket === draft.ticketType);
    });
    checkout.querySelectorAll("[data-method]").forEach((button) => {
      const pressed = button.dataset.method === draft.method;
      button.setAttribute("aria-pressed", String(pressed));
      const mark = button.querySelector("[data-radio]");
      if (mark) mark.hidden = !pressed;
    });
    const note = checkout.querySelector("[data-pay-note]");
    if (note) {
      const destination =
        draft.method === "mercadopago" ? "Mercado Pago" : draft.method === "paypal" ? "PayPal" : "la pasarela de tarjeta";
      note.textContent = `Al confirmar te llevamos a ${destination}. Es una compra de mentira, sin pago real.`;
    }
  }

  if (dateGrid) {
    dateGrid.innerHTML = dates
      .map(
        (date) => `
        <button type="button" class="date-card${draft.date === date.iso ? " is-selected" : ""}" data-date="${date.iso}">
          <div class="date-card__top">
            <strong style="text-transform: capitalize">${date.weekday}</strong>
            <span>${money(5000)}</span>
          </div>
          <span>${date.label}</span>
        </button>`,
      )
      .join("");
    dateGrid.addEventListener("click", (event) => {
      const button = event.target.closest("[data-date]");
      if (!button) return;
      draft.date = button.dataset.date;
      saveDraft(draft);
      dateGrid.querySelectorAll("[data-date]").forEach((item) => {
        item.classList.toggle("is-selected", item.dataset.date === draft.date);
      });
    });
  }

  checkout.querySelectorAll("[data-ticket]").forEach((button) => {
    button.addEventListener("click", () => {
      draft.ticketType = button.dataset.ticket;
      saveDraft(draft);
      paint();
    });
  });
  checkout.querySelector("[data-minus]")?.addEventListener("click", () => {
    draft.quantity = Math.max(1, (Number(draft.quantity) || 1) - 1);
    saveDraft(draft);
    paint();
  });
  checkout.querySelector("[data-plus]")?.addEventListener("click", () => {
    draft.quantity = Math.min(10, (Number(draft.quantity) || 1) + 1);
    saveDraft(draft);
    paint();
  });
  checkout.querySelectorAll("[data-method]").forEach((button) => {
    button.addEventListener("click", () => {
      draft.method = button.dataset.method;
      saveDraft(draft);
      paint();
    });
  });

  const calendar = checkout.querySelector("[data-calendar]");
  if (calendar) {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const name = now.toLocaleDateString("es-AR", { month: "long", year: "numeric" });
    const first = new Date(year, month, 1).getDay();
    const days = new Date(year, month + 1, 0).getDate();
    const offset = (first + 6) % 7;
    let cells = "";
    for (let i = 0; i < offset; i += 1) cells += `<span></span>`;
    for (let day = 1; day <= days; day += 1) {
      const date = new Date(year, month, day);
      const iso = isoDate(date);
      const closed = date.getDay() === 1;
      cells += `<button type="button" class="cal__day${draft.date === iso ? " is-selected" : ""}" data-date="${iso}" ${closed ? "disabled" : ""}>${day}</button>`;
    }
    calendar.innerHTML = `<div class="cal"><p class="cal__title">${name}</p><div class="cal__grid"><span>L</span><span>M</span><span>X</span><span>J</span><span>V</span><span>S</span><span>D</span>${cells}</div></div>`;
    calendar.addEventListener("click", (event) => {
      const button = event.target.closest("[data-date]");
      if (!button || button.disabled) return;
      draft.date = button.dataset.date;
      saveDraft(draft);
      calendar.querySelectorAll("[data-date]").forEach((item) => {
        item.classList.toggle("is-selected", item.dataset.date === draft.date);
      });
    });
  }

  draft.lines = draft.lines || {};
  checkout.querySelectorAll("[data-count]").forEach((label) => {
    label.textContent = String(draft.lines[label.dataset.count] || 0);
  });
  checkout.querySelectorAll("[data-line-plus], [data-line-minus]").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.linePlus || button.dataset.lineMinus;
      draft.lines = draft.lines || {};
      const current = Number(draft.lines[key] || 0);
      draft.lines[key] = button.dataset.linePlus ? Math.min(10, current + 1) : Math.max(0, current - 1);
      draft.ticketType = key;
      draft.quantity = draft.lines[key];
      saveDraft(draft);
      const label = checkout.querySelector(`[data-count="${key}"]`);
      if (label) label.textContent = String(draft.lines[key]);
      paint();
    });
  });

  checkout.querySelector("[data-next]")?.addEventListener("click", (event) => {
    if ((dateGrid || calendar) && !draft.date) {
      event.preventDefault();
      return;
    }
    saveDraft(draft);
  });

  paint();
}

const searchPage = document.querySelector("[data-search]");
if (searchPage) {
  const catalog = [
    ["Colección de arte de la Provincia de Córdoba", "Patrimonio provincial", "coleccion-provincia.html"],
    ["Colección de esculturas", "Patrimonio provincial", "coleccion-esculturas.html"],
    ["Club Inkógnito", "Dibujo · 9 de diciembre", "evento-club-inkognito.html"],
    ["Argentina x Mondongo", "Inauguración", "evento-argentina-mondongo.html"],
    ["Las calaveras escondidas de Mondongo", "Detalle de obra", "destacado-calaveras-mondongo.html"],
    ["Manos anónimas", "Carlos Alonso", "destacado-manos-anonimas.html"],
    ["Las cuatro estaciones", "José Malanca", "destacado-cuatro-estaciones.html"],
    ["Exposiciones", "Hasta el 1 de marzo de 2027", "exposicion.html"],
    ["Eventos", "Agenda del museo", "evento.html"],
    ["Colección", "Patrimonio y colecciones invitadas", "coleccion.html"],
  ];
  const input = searchPage.querySelector("input");
  const out = searchPage.querySelector("[data-search-out]");
  function render(query) {
    const q = query.trim().toLowerCase();
    const list = q ? catalog.filter(([title]) => title.toLowerCase().includes(q)) : catalog.slice(0, 2);
    if (q && list.length === 0) {
      out.innerHTML = `<p class="search-empty">Parece que no tenemos nada<br>con ese nombre</p>`;
      return;
    }
    out.innerHTML = list
      .map(
        ([title, text, href]) => `<a class="result" href="${href}"><span class="thumb"></span><span><strong>${title}</strong><br>${text}</span></a>`,
      )
      .join("");
  }
  render(input.value);
  input.addEventListener("input", () => render(input.value));
}

document.querySelector("[data-recover]")?.addEventListener("submit", (event) => {
  event.preventDefault();
  window.location.href = "nueva-contrasena.html";
});

const confirmation = document.querySelector("[data-confirmation]");
if (confirmation) {
  const draft = loadDraft();
  const code = `PF-${(draft.date || "0000").replaceAll("-", "").slice(2)}-${String(draft.quantity).padStart(2, "0")}`;
  const method =
    draft.method === "mercadopago" ? "Mercado Pago" : draft.method === "paypal" ? "PayPal" : "Tarjeta";
  confirmation.querySelector("[data-email]").textContent = draft.email || "tu correo";
  confirmation.querySelector("[data-code]").textContent = code;
  confirmation.querySelector("[data-date]").textContent = draft.date || "—";
  const lines = draft.lines
    ? Object.entries(draft.lines)
        .filter(([, qty]) => Number(qty) > 0)
        .map(([key, qty]) => `${qty} ${key}`)
        .join(", ")
    : "";
  confirmation.querySelector("[data-tickets]").textContent = lines || `${draft.quantity} · ${draft.ticketType}`;
  confirmation.querySelector("[data-amount]").textContent = money(totalFor(draft));
  confirmation.querySelector("[data-method]").textContent = method;
  confirmation.querySelector("[data-reset]")?.addEventListener("click", () => {
    localStorage.removeItem(PURCHASE_KEY);
    window.location.href = "fecha.html";
  });
}

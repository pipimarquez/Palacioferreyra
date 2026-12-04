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

function totalFor(draft) {
  if (draft.ticketType === "free") return 0;
  const unit = draft.ticketType === "reduced" ? 2500 : 5000;
  return unit * draft.quantity;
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

function renderAccount() {
  const slot = document.querySelector("[data-account]");
  if (!slot) return;
  const user = readJson(USER_KEY);
  if (user?.email) {
    slot.innerHTML = `<button type="button" class="menu-link" data-logout>Cerrar sesión (${user.email})</button>`;
    slot.querySelector("[data-logout]")?.addEventListener("click", () => {
      localStorage.removeItem(USER_KEY);
      closeMenu();
      renderAccount();
    });
    return;
  }
  slot.innerHTML = `<a href="login.html">Entrar a mi cuenta</a>`;
}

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
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
    const passwordOk = /[a-z]/.test(password.value) && /[A-Z]/.test(password.value) && /\d/.test(password.value);
    const forcedError = email.value.trim().toLowerCase() === "error@demo.com";
    email.closest(".field__control")?.classList.toggle("field__control--error", !emailOk || forcedError);
    password.closest(".field__control")?.classList.toggle("field__control--error", !passwordOk || forcedError);
    if (hint) hint.hidden = passwordOk || password.value.length === 0;
    if (alert) alert.hidden = emailOk && passwordOk && !forcedError;
    if (!emailOk || !passwordOk || forcedError) return;
    localStorage.setItem(USER_KEY, JSON.stringify({ email: email.value.trim() }));
    window.location.href = "index.html";
  });
}

const checkout = document.querySelector("[data-checkout]");
if (checkout) {
  const draft = loadDraft();
  const dates = upcomingDates(6);
  if (!draft.date) draft.date = dates[0].iso;
  let step = 1;

  checkout.querySelector("form")?.addEventListener("submit", (event) => event.preventDefault());

  const dateGrid = checkout.querySelector("[data-dates]");
  const total = checkout.querySelector("[data-total]");
  const next = checkout.querySelector("[data-next]");
  const datosError = checkout.querySelector("[data-datos-error]");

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

  checkout.querySelectorAll("[data-ticket]").forEach((button) => {
    button.addEventListener("click", () => {
      draft.ticketType = button.dataset.ticket;
      saveDraft(draft);
      paint();
    });
  });

  checkout.querySelector("[data-minus]")?.addEventListener("click", () => {
    draft.quantity = Math.max(1, draft.quantity - 1);
    saveDraft(draft);
    paint();
  });
  checkout.querySelector("[data-plus]")?.addEventListener("click", () => {
    draft.quantity = Math.min(10, draft.quantity + 1);
    saveDraft(draft);
    paint();
  });

  ["name", "lastName", "email", "phone", "password"].forEach((field) => {
    const input = checkout.querySelector(`[name="${field}"]`);
    if (!input) return;
    input.value = draft[field];
    input.addEventListener("input", () => {
      draft[field] = input.value;
      saveDraft(draft);
    });
  });

  checkout.querySelectorAll("[data-method]").forEach((button) => {
    button.addEventListener("click", () => {
      draft.method = button.dataset.method;
      saveDraft(draft);
      paint();
    });
  });

  const titles = ["Elegí la fecha", "Cantidad de entradas", "Datos personales", "Elegí el medio de pago"];

  function paint() {
    const title = checkout.querySelector(".page-title");
    if (title) title.textContent = titles[step - 1];
    checkout.querySelectorAll("[data-step-panel]").forEach((panel) => {
      panel.hidden = Number(panel.dataset.stepPanel) !== step;
    });
    checkout.querySelectorAll("[data-dot]").forEach((dot) => {
      const number = Number(dot.dataset.dot);
      dot.classList.toggle("stepper__dot--current", number === step);
      dot.classList.toggle("stepper__dot--done", number < step);
      dot.classList.toggle("stepper__dot--todo", number > step);
      dot.textContent = number < step ? "✓" : String(number);
    });
    checkout.querySelectorAll("[data-line]").forEach((line) => {
      line.classList.toggle("stepper__line--done", Number(line.dataset.line) < step);
    });
    checkout.querySelectorAll("[data-ticket]").forEach((button) => {
      button.classList.toggle("is-selected", button.dataset.ticket === draft.ticketType);
    });
    checkout.querySelectorAll("[data-method]").forEach((button) => {
      const pressed = button.dataset.method === draft.method;
      button.setAttribute("aria-pressed", String(pressed));
      const mark = button.querySelector("[data-radio]");
      if (mark) mark.hidden = !pressed;
    });
    const quantity = checkout.querySelector("[data-quantity]");
    if (quantity) quantity.textContent = String(draft.quantity);
    if (total) total.textContent = money(totalFor(draft));
    const note = checkout.querySelector("[data-pay-note]");
    if (note) {
      const destination =
        draft.method === "mercadopago" ? "mercado pago" : draft.method === "paypal" ? "PayPal" : "el checkout de tarjeta";
      note.textContent = `En la próxima pantalla cuando confirmes la compra te redirigiremos a ${destination} (simulado).`;
    }
    if (next) next.textContent = step < 4 ? "Siguiente" : "Confirmar compra";
    if (datosError && step !== 3) datosError.hidden = true;
  }

  next?.addEventListener("click", () => {
    if (step === 3) {
      const complete = ["name", "lastName", "email", "phone", "password"].every((field) => draft[field].trim());
      if (datosError) datosError.hidden = complete;
      ["name", "lastName", "email", "phone", "password"].forEach((field) => {
        const input = checkout.querySelector(`[name="${field}"]`);
        input?.closest(".field__control")?.classList.toggle("field__control--error", !draft[field].trim());
      });
      if (!complete) return;
    }
    if (step < 4) {
      step += 1;
      paint();
      return;
    }
    localStorage.setItem(
      USER_KEY,
      JSON.stringify({
        email: draft.email,
        name: [draft.name, draft.lastName].filter(Boolean).join(" "),
      }),
    );
    saveDraft(draft);
    window.location.href = "confirmacion.html";
  });

  paint();
}

const confirmation = document.querySelector("[data-confirmation]");
if (confirmation) {
  const draft = loadDraft();
  const code = `PF-${(draft.date || "0000").replaceAll("-", "").slice(2)}-${String(draft.quantity).padStart(2, "0")}`;
  const method =
    draft.method === "mercadopago" ? "Mercado Pago" : draft.method === "paypal" ? "PayPal" : "Tarjeta";
  confirmation.querySelector("[data-email]").textContent = draft.email || "tu correo";
  confirmation.querySelector("[data-code]").textContent = code;
  confirmation.querySelector("[data-date]").textContent = draft.date || "—";
  confirmation.querySelector("[data-tickets]").textContent = `${draft.quantity} · ${draft.ticketType}`;
  confirmation.querySelector("[data-amount]").textContent = money(totalFor(draft));
  confirmation.querySelector("[data-method]").textContent = method;
  confirmation.querySelector("[data-reset]")?.addEventListener("click", () => {
    localStorage.removeItem(PURCHASE_KEY);
    window.location.href = "comprar.html";
  });
}

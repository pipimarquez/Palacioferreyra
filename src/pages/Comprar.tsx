import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Stepper } from "../components/Stepper";
import { setUser } from "../lib/auth";
import {
  formatMoney,
  loadDraft,
  saveDraft,
  totalFor,
  upcomingDates,
  type PurchaseDraft,
} from "../lib/purchase";

export function Comprar() {
  const navigate = useNavigate();
  const dates = useMemo(() => upcomingDates(6), []);
  const [step, setStep] = useState(1);
  const [datosError, setDatosError] = useState(false);
  const [draft, setDraft] = useState<PurchaseDraft>(() => {
    const loaded = loadDraft();
    if (!loaded.date) loaded.date = dates[0]?.iso ?? "";
    return loaded;
  });

  const total = totalFor(draft);

  function update(partial: Partial<PurchaseDraft>) {
    setDraft((prev) => {
      const next = { ...prev, ...partial };
      saveDraft(next);
      return next;
    });
  }

  function canAdvanceFromDatos() {
    return Boolean(
      draft.name.trim() &&
        draft.lastName.trim() &&
        draft.email.trim() &&
        draft.phone.trim() &&
        draft.password.trim(),
    );
  }

  function next() {
    if (step === 3 && !canAdvanceFromDatos()) {
      setDatosError(true);
      return;
    }
    setDatosError(false);
    setStep((s) => Math.min(4, s + 1));
  }

  function onFinish(e: FormEvent) {
    e.preventDefault();
    if (draft.email) {
      setUser({
        email: draft.email,
        name: [draft.name, draft.lastName].filter(Boolean).join(" "),
      });
    }
    saveDraft(draft);
    navigate("/confirmacion");
  }

  return (
    <div className="page checkout-shell">
      <h1 className="page-title">
        {step === 1 && "Elegí la fecha"}
        {step === 2 && "Cantidad de entradas"}
        {step === 3 && "Datos personales"}
        {step === 4 && "Elegí el medio de pago"}
      </h1>
      <Stepper current={step} />

      <div className="checkout-body">
        {step === 1 && (
          <div className="date-grid">
            {dates.map((d) => (
              <button
                key={d.iso}
                type="button"
                className={`date-card${draft.date === d.iso ? " is-selected" : ""}`}
                onClick={() => update({ date: d.iso })}
              >
                <div className="date-card__top">
                  <strong style={{ textTransform: "capitalize" }}>{d.weekday}</strong>
                  <span>{formatMoney(5000)}</span>
                </div>
                <span>{d.label}</span>
              </button>
            ))}
          </div>
        )}

        {step === 2 && (
          <div className="qty-row">
            <button
              type="button"
              className={`qty-card${draft.ticketType === "general" ? " is-selected" : ""}`}
              onClick={() => update({ ticketType: "general" })}
            >
              <div className="qty-card__top">
                <strong>General</strong>
                <span>{formatMoney(5000)}</span>
              </div>
              <p>A partir de los 16 años. Incluye acceso a la colección permanente.</p>
            </button>
            <button
              type="button"
              className={`qty-card${draft.ticketType === "reduced" ? " is-selected" : ""}`}
              onClick={() => update({ ticketType: "reduced" })}
            >
              <div className="qty-card__top">
                <strong>Reducida</strong>
                <span>{formatMoney(2500)}</span>
              </div>
              <p>Estudiantes, docentes y jubilados con acreditación.</p>
            </button>
            <button
              type="button"
              className={`qty-card${draft.ticketType === "free" ? " is-selected" : ""}`}
              onClick={() => update({ ticketType: "free" })}
            >
              <div className="qty-card__top">
                <strong>Miércoles gratis</strong>
                <span>{formatMoney(0)}</span>
              </div>
              <p>Entrada gratuita los miércoles. Cupos sujetos a aforo.</p>
            </button>

            <div className="qty-controls" aria-label="Cantidad">
              <button
                type="button"
                aria-label="Restar"
                onClick={() => update({ quantity: Math.max(1, draft.quantity - 1) })}
              >
                −
              </button>
              <strong>{draft.quantity}</strong>
              <button
                type="button"
                aria-label="Sumar"
                onClick={() => update({ quantity: Math.min(10, draft.quantity + 1) })}
              >
                +
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <form
            className="form-stack"
            onSubmit={(e) => {
              e.preventDefault();
              next();
            }}
          >
            <label className="field">
              <span className="field__label">Nombre</span>
              <div className={`field__control${datosError && !draft.name.trim() ? " field__control--error" : ""}`}>
                <input
                  required
                  value={draft.name}
                  onChange={(e) => update({ name: e.target.value })}
                />
              </div>
            </label>
            <label className="field">
              <span className="field__label">Apellido</span>
              <div className={`field__control${datosError && !draft.lastName.trim() ? " field__control--error" : ""}`}>
                <input
                  required
                  value={draft.lastName}
                  onChange={(e) => update({ lastName: e.target.value })}
                />
              </div>
            </label>
            <label className="field">
              <span className="field__label">Correo electronico</span>
              <div className={`field__control${datosError && !draft.email.trim() ? " field__control--error" : ""}`}>
                <input
                  type="email"
                  required
                  value={draft.email}
                  onChange={(e) => update({ email: e.target.value })}
                />
              </div>
            </label>
            <label className="field">
              <span className="field__label">Telefono</span>
              <div className={`field__control${datosError && !draft.phone.trim() ? " field__control--error" : ""}`}>
                <input
                  required
                  value={draft.phone}
                  onChange={(e) => update({ phone: e.target.value })}
                />
              </div>
            </label>
            <label className="field">
              <span className="field__label">Contraseña</span>
              <div className={`field__control${datosError && !draft.password.trim() ? " field__control--error" : ""}`}>
                <input
                  type="password"
                  required
                  value={draft.password}
                  onChange={(e) => update({ password: e.target.value })}
                />
              </div>
            </label>
            {datosError && <div className="alert">Completá todos los campos para continuar</div>}
            <button className="sr-only" type="submit">
              Continuar
            </button>
          </form>
        )}

        {step === 4 && (
          <div className="pay-panel">
            {(
              [
                ["tarjeta", "Tarjeta"],
                ["mercadopago", "Mercado pago"],
                ["paypal", "Paypal"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                className="pay-option"
                onClick={() => update({ method: value })}
                aria-pressed={draft.method === value}
              >
                <span className="pay-option__radio">
                  {draft.method === value ? <span /> : null}
                </span>
                <span className="pay-option__label">{label}</span>
              </button>
            ))}
            <p className="pay-note">
              En la próxima pantalla cuando confirmes la compra te redirigiremos a{" "}
              {draft.method === "mercadopago"
                ? "mercado pago"
                : draft.method === "paypal"
                  ? "PayPal"
                  : "el checkout de tarjeta"}{" "}
              (simulado).
            </p>
          </div>
        )}
      </div>

      <div className="checkout-bar">
        <div className="checkout-bar__total">
          <span>Pagarás</span>
          <strong>{formatMoney(total)}</strong>
        </div>
        {step < 4 ? (
          <button
            className="btn btn--dark btn--block"
            type="button"
            onClick={next}
            disabled={step === 1 && !draft.date}
          >
            Siguiente
          </button>
        ) : (
          <button className="btn btn--dark btn--block" type="button" onClick={onFinish}>
            Confirmar compra
          </button>
        )}
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";
import { clearDraft, formatMoney, loadDraft, totalFor } from "../lib/purchase";

export function Confirmacion() {
  const draft = loadDraft();
  const total = totalFor(draft);
  const code = `PF-${(draft.date || "0000").replaceAll("-", "").slice(2)}-${String(
    draft.quantity,
  ).padStart(2, "0")}`;

  return (
    <div className="page">
      <div className="success">
        <h1>Ya tienes tus entradas</h1>
        <p>
          Compra de mentira confirmada. Te enviamos el comprobante a{" "}
          <strong>{draft.email || "tu correo"}</strong> (simulado).
        </p>

        <div className="ticket-stub">
          <strong>Palacio Ferreyra</strong>
          <dl>
            <dt>Código</dt>
            <dd>{code}</dd>
            <dt>Fecha</dt>
            <dd>{draft.date || "—"}</dd>
            <dt>Entradas</dt>
            <dd>
              {draft.quantity} · {draft.ticketType}
            </dd>
            <dt>Total</dt>
            <dd>{formatMoney(total)}</dd>
            <dt>Pago</dt>
            <dd>
              {draft.method === "mercadopago"
                ? "Mercado Pago"
                : draft.method === "paypal"
                  ? "PayPal"
                  : "Tarjeta"}
            </dd>
          </dl>
        </div>

        <Link
          className="btn btn--primary btn--block"
          to="/"
          onClick={() => {
            // Keep draft for demo revisit unless user clears
          }}
        >
          Volver al inicio
        </Link>
        <button
          className="btn btn--dark btn--block"
          type="button"
          onClick={() => {
            clearDraft();
            window.location.href = `${import.meta.env.BASE_URL}comprar`;
          }}
        >
          Nueva compra
        </button>
      </div>
    </div>
  );
}

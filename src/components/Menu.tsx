import { Link } from "react-router-dom";
import { getUser, setUser } from "../lib/auth";

type MenuProps = {
  open: boolean;
  onClose: () => void;
};

export function Menu({ open, onClose }: MenuProps) {
  const user = getUser();

  return (
    <>
      <div
        className={`menu-overlay${open ? " is-open" : ""}`}
        onClick={onClose}
        aria-hidden={!open}
      />
      <aside className={`menu-panel${open ? " is-open" : ""}`} aria-hidden={!open}>
        <button type="button" className="icon-btn" aria-label="Cerrar menú" onClick={onClose}>
          ✕
        </button>
        <nav>
          <Link to="/" onClick={onClose}>
            Inicio
          </Link>
          <Link to="/comprar" onClick={onClose}>
            Comprar entradas
          </Link>
          <a href="/#exposiciones" onClick={onClose}>
            Exposiciones
          </a>
          <a href="/#eventos" onClick={onClose}>
            Eventos
          </a>
          <a href="/#visita" onClick={onClose}>
            Planificá tu visita
          </a>
          <a href="/#miembro" onClick={onClose}>
            Hacete miembro
          </a>
          {user ? (
            <button
              type="button"
              className="menu-link"
              onClick={() => {
                setUser(null);
                onClose();
              }}
            >
              Cerrar sesión ({user.email})
            </button>
          ) : (
            <Link to="/login" onClick={onClose}>
              Entrar a mi cuenta
            </Link>
          )}
        </nav>
        <p style={{ fontSize: 12, lineHeight: 1.4, color: "rgba(12,26,30,.7)" }}>
          Demo de mentira: el login y la compra no procesan pagos reales.
        </p>
      </aside>
    </>
  );
}

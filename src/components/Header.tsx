import { Link } from "react-router-dom";
import { asset } from "../lib/asset";

type HeaderProps = {
  onOpenMenu: () => void;
};

const links = [
  { to: "/#visita", label: "Visita" },
  { to: "/login", label: "Miembros" },
  { to: "/#exposiciones", label: "Explorá el museo" },
  { to: "/#visita", label: "Información" },
];

export function Header({ onOpenMenu }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="site-header__bar">
        <Link to="/" className="site-header__brand" aria-label="Inicio Palacio Ferreyra">
          <img
            className="site-header__logo"
            src={asset("/assets/web/logo.svg")}
            alt="Museo Superior de Arte Evita Palacio Ferreyra"
          />
        </Link>
        <nav className="site-nav" aria-label="Secciones">
          {links.map((link) => (
            <Link key={link.label} to={link.to}>
              {link.label}
              <img src={asset("/assets/web/chevron.svg")} alt="" width={10} height={6} />
            </Link>
          ))}
        </nav>
        <div className="site-header__tools">
          <button type="button" className="icon-btn" aria-label="Buscar">
            <img src={asset("/assets/web/search.svg")} alt="" />
          </button>
          <Link to="/comprar" className="icon-btn" aria-label="Comprar entradas">
            <img src={asset("/assets/web/ticket.svg")} alt="" />
          </Link>
          <button type="button" className="icon-btn" aria-label="Abrir menú" onClick={onOpenMenu}>
            <img src={asset("/assets/web/menu.svg")} alt="" />
          </button>
        </div>
      </div>
    </header>
  );
}

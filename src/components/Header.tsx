import { Link } from "react-router-dom";
import { asset } from "../lib/asset";

type HeaderProps = {
  onOpenMenu: () => void;
};

export function Header({ onOpenMenu }: HeaderProps) {
  return (
    <header className="site-header">
      <Link to="/" className="site-header__brand" aria-label="Inicio Palacio Ferreyra">
        <img className="site-header__logo" src={asset("/assets/logo.svg")} alt="Museo Superior de Arte Evita Palacio Ferreyra" />
      </Link>
      <div className="site-header__actions">
        <Link to="/comprar" className="icon-btn" aria-label="Comprar entradas">
          <img src={asset("/assets/icon-ticket.svg")} alt="" />
        </Link>
        <button type="button" className="icon-btn" aria-label="Abrir menú" onClick={onOpenMenu}>
          <img src={asset("/assets/icon-menu.svg")} alt="" />
        </button>
      </div>
    </header>
  );
}

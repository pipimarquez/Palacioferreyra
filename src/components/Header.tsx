import { Link } from "react-router-dom";

type HeaderProps = {
  onOpenMenu: () => void;
};

const navLinks = [
  { href: "/#visita", label: "Visita" },
  { href: "/#miembro", label: "Miembros" },
  { href: "/#exposiciones", label: "Explorá el museo" },
  { href: "/#info", label: "Información" },
];

export function Header({ onOpenMenu }: HeaderProps) {
  return (
    <header className="site-header">
      <Link to="/" className="site-header__brand" aria-label="Inicio Palacio Ferreyra">
        <img
          className="site-header__logo"
          src="/assets/logo.svg"
          alt="Museo Superior de Arte Evita Palacio Ferreyra"
        />
      </Link>

      <nav className="site-header__nav" aria-label="Principal">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <div className="site-header__actions">
        <Link to="/comprar" className="btn btn--primary site-header__cta">
          Comprar entradas
        </Link>
        <Link to="/comprar" className="icon-btn" aria-label="Comprar entradas">
          <img src="/assets/icon-ticket.svg" alt="" />
        </Link>
        <button type="button" className="icon-btn" aria-label="Abrir menú" onClick={onOpenMenu}>
          <img src="/assets/icon-menu.svg" alt="" />
        </button>
      </div>
    </header>
  );
}

import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";

const socials = [
  {
    href: "https://www.instagram.com/museoevitapalacioferreyra/",
    src: "/assets/social-ig.svg",
    label: "Instagram",
  },
  { href: "#", src: "/assets/social-fb.svg", label: "Facebook" },
  { href: "#", src: "/assets/social-tt.svg", label: "TikTok" },
  { href: "#", src: "/assets/social-x.svg", label: "X" },
  { href: "#", src: "/assets/social-wa.svg", label: "WhatsApp" },
  { href: "#", src: "/assets/social-yt.svg", label: "YouTube" },
  { href: "#", src: "/assets/social-tg.svg", label: "Telegram" },
];

export function Footer() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        <div>
          <img className="site-footer__logo" src="/assets/logo.svg" alt="" />
          <p className="site-footer__info">
            Av. Hipólito Yrigoyen 511, Córdoba Argentina. Martes a domingos y feriados: de 10:00 a
            17:30 h. Entrada gratis los miércoles.
          </p>
        </div>

        <div>
          <h2>Te contamos todas las novedades</h2>
          <form className="newsletter" onSubmit={onSubmit}>
            <label className="field">
              <span className="field__label">Correo electrónico</span>
              <div className="field__control">
                <input
                  type="email"
                  name="email"
                  placeholder="mail"
                  required
                  aria-label="Correo electrónico"
                />
              </div>
            </label>
            <p className="newsletter__note">Solo enviamos noticias del museo. No compartimos tus datos.</p>
            <button className="btn btn--dark" type="submit">
              {sent ? "¡Listo!" : "Enviar"}
            </button>
          </form>
        </div>
      </div>

      <div className="socials">
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            aria-label={s.label}
            target={s.href.startsWith("http") ? "_blank" : undefined}
            rel={s.href.startsWith("http") ? "noreferrer" : undefined}
          >
            <img src={s.src} alt="" />
          </a>
        ))}
      </div>

      <div className="site-footer__legal">
        <span>Algunos derechos reservados, Museo Superior de Arte Evita Palacio Ferreyra</span>
        <Link to="/">Sobre el museo</Link>
        <a href="mailto:hola@palacioferreyra.com">Contacto</a>
        <Link to="/login">Privacidad</Link>
      </div>
    </footer>
  );
}

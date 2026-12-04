import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { asset } from "../lib/asset";

const socials = [
  { src: "/assets/web/social-1.svg", label: "Facebook" },
  { src: "/assets/web/social-2.svg", label: "Instagram" },
  { src: "/assets/web/social-3.svg", label: "TikTok" },
  { src: "/assets/web/social-4.svg", label: "X" },
  { src: "/assets/web/social-5.svg", label: "WhatsApp" },
  { src: "/assets/web/social-6.svg", label: "YouTube" },
  { src: "/assets/web/social-7.svg", label: "Telegram" },
];

const copy =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas dui id ornare arcu odio ut sem. Cras ornare arcu dui vivamus arcu felis bibendum ut. Porttitor leo a diam.";

const exposiciones = [
  {
    tag: "Cine en el palacio",
    title: "Titulo lo suficientemente largo para ocupar al menos 3 lineas",
    body: copy,
  },
  { tag: "Nuevo", title: "Titulo", body: copy },
  {
    tag: "Exposición",
    title: "Titulo lo suficientemente largo para ocupar 2 lineas",
    body: copy,
  },
];

const eventos = [
  { tag: "Cine en el palacio", title: "Titulo lo suficientemente largo para ocupar al menos 3 lineas" },
  { tag: "Nuevo", title: "Titulo" },
  { tag: "Exposición", title: "Titulo lo suficientemente largo para ocupar 2 lineas" },
];

function SectionHead({ id, title }: { id: string; title: string }) {
  return (
    <div className="web-section__head" id={id}>
      <h2>{title}</h2>
      <a href={`#${id}`}>
        Todas <img src={asset("/assets/arrow-right.svg")} alt="" width={16} height={16} />
      </a>
    </div>
  );
}

export function Home() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className="page">
      <section className="web-hero">
        <div className="web-hero__copy">
          <h1>Bienvenido al museo superior de arte Evita Palacio Ferreyra</h1>
          <div className="web-hero__actions">
            <Link className="btn btn--ghost" to="/comprar">
              Comprar entrada
            </Link>
            <a className="btn btn--dark" href="#visita">
              Planificá tu visita
            </a>
          </div>
        </div>
        <img
          className="web-hero__photo"
          src={asset("/assets/web/hero.png")}
          alt="Fachada del Palacio Ferreyra con una escultura amarilla en el jardín"
        />
      </section>

      <div className="web-wrap">
        <SectionHead id="exposiciones" title="Exposiciones" />
        <div className="web-cards">
          {exposiciones.map((item) => (
            <article className="web-card" key={item.title}>
              <div className="web-card__meta">
                <span>16. March 2022</span>
                <span className="tag">{item.tag}</span>
              </div>
              <img src={asset("/assets/web/sculpture.png")} alt="" />
              <div className="web-card__body">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
              <p className="web-card__time">
                <span>Duración</span> 1 Min
              </p>
            </article>
          ))}
        </div>

        <SectionHead id="eventos" title="Eventos" />
        <div className="web-cards web-cards--events">
          {eventos.map((item) => (
            <article className="web-card" key={item.title}>
              <img src={asset("/assets/web/sculpture.png")} alt="" />
              <div className="web-card__meta">
                <span>16. March 2022</span>
                <span className="tag">{item.tag}</span>
              </div>
              <h3>{item.title}</h3>
            </article>
          ))}
        </div>

        <section className="web-member" aria-labelledby="miembro-title">
          <div>
            <h2 id="miembro-title">Hazte miembro</h2>
            <p>Disfruta de entradas gratis a exposiciones y eventos exclusivos</p>
          </div>
          <img src={asset("/assets/web/miembro.png")} alt="Visitante en una sala del museo" />
        </section>

        <SectionHead id="destacados" title="Destacados" />
        <div className="web-cards web-cards--film">
          {["Bordamos", "Bordamos", "Bordamos"].map((title, index) => (
            <article className="web-card web-card--film" key={`${title}-${index}`}>
              <img src={asset("/assets/web/bordamos.png")} alt="¿Bordamos? con Laura Rosales" />
              <div className="web-card__meta">
                <span>16. March 2022</span>
                <span className="tag">Cine en el palacio</span>
              </div>
              <h3>{title}</h3>
            </article>
          ))}
        </div>

        <section className="web-visit" id="visita">
          <h2>Planificá tu visita</h2>
          <p>
            Martes a domingo de 10:00 a 17:30. Entrada general $5.000. Los miércoles la entrada es
            gratuita. Av. Hipólito Yrigoyen 511, Nueva Córdoba.
          </p>
          <Link className="btn btn--dark" to="/comprar">
            Comprar entradas
          </Link>
        </section>
      </div>

      <footer className="site-footer">
        <div className="site-footer__top">
          <div className="site-footer__identity">
            <img src={asset("/assets/web/logo.svg")} alt="" />
            <p>
              Av. Hipólito Yrigoyen 511, Córdoba Argentina
              <br />
              Martes a domingos y feriados: De 10:00 a 17:30h
              <br />
              Entrada gratis los miercoles
            </p>
          </div>
          <form className="site-footer__news" onSubmit={onSubmit}>
            <p className="site-footer__kicker">Newsletter</p>
            <h2>Te contamos todas las novedades</h2>
            <label className="field">
              <span className="field__label">Correo electrónico</span>
              <div className="field__control">
                <input type="email" name="email" required aria-label="Correo electrónico" />
              </div>
            </label>
            <p className="newsletter__note">
              Solo enviaremos material del museo no compartiremos tus datos
            </p>
            <button className="btn btn--dark" type="submit">
              {sent ? "Listo" : "Enviar"}
            </button>
          </form>
        </div>
        <div className="socials">
          {socials.map((item) => (
            <a key={item.label} href="#redes" aria-label={item.label}>
              <img src={asset(item.src)} alt="" />
            </a>
          ))}
        </div>
        <div className="site-footer__legal">
          <span>Algunos derechos reservados, Museo superior de arte Evita Palacio Ferreyra</span>
          <span className="site-footer__links">
            <Link to="/#visita">Sobre el museo</Link>
            <a href="mailto:hola@palacioferreyra.com">Contacto</a>
            <Link to="/login">Privacidad</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}

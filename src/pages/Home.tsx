import { Link } from "react-router-dom";
import { Footer } from "../components/Footer";
import { events, exhibitions, promos } from "../data/exhibitions";

export function Home() {
  const featured = exhibitions.slice(0, 4);
  const moreShows = exhibitions.slice(4);

  return (
    <div className="page">
      <section className="hero">
        <div className="hero__copy">
          <p className="hero__brand">Museo Superior de Arte Evita</p>
          <h1>Palacio Ferreyra</h1>
          <p className="hero__lead">
            Bienvenido al museo. Arquitectura, colección provincial y arte contemporáneo en el
            corazón de Nueva Córdoba.
          </p>
          <div className="hero__actions">
            <Link className="btn btn--primary" to="/comprar">
              Comprar entrada
            </Link>
            <a className="btn btn--dark" href="#visita">
              Planificá tu visita
            </a>
          </div>
        </div>
        <div className="hero__media">
          <img
            src="/assets/hero.jpg"
            alt="Fachada del Palacio Ferreyra, Museo Superior de Arte Evita"
          />
        </div>
      </section>

      <section className="section" id="exposiciones">
        <div className="section__head">
          <div>
            <p className="section__eyebrow">Ahora en salas</p>
            <h2>Exposiciones</h2>
          </div>
          <a href="#muestras">
            Todas <img src="/assets/arrow-right.svg" alt="" width={16} height={16} />
          </a>
        </div>
        <div className="card-grid">
          {featured.map((item) => (
            <article className="card" key={item.id}>
              <div className="card__media" style={{ background: item.tone }}>
                <img src={item.cover} alt="" />
              </div>
              <div className="card__meta">
                <span>{item.dateLabel}</span>
                <span className="tag">{item.tag}</span>
              </div>
              <h3 className="card__title">{item.title}</h3>
              <p className="card__artist">{item.artist}</p>
              <p className="card__summary">{item.summary}</p>
              <p className="card__location">{item.location}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--tight" id="muestras">
        <div className="section__head">
          <div>
            <p className="section__eyebrow">Bloque 3</p>
            <h2>Más muestras</h2>
          </div>
        </div>
        <div className="card-grid card-grid--dense">
          {moreShows.map((item) => (
            <article className="card card--compact" key={item.id}>
              <div className="card__media" style={{ background: item.tone }}>
                <img src={item.cover} alt="" />
              </div>
              <div className="card__meta">
                <span>{item.dateLabel}</span>
                <span className="tag">{item.tag}</span>
              </div>
              <h3 className="card__title">{item.title}</h3>
              <p className="card__artist">{item.artist}</p>
              <p className="card__location">{item.location}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="eventos">
        <div className="section__head">
          <div>
            <p className="section__eyebrow">Agenda</p>
            <h2>Eventos</h2>
          </div>
          <a href="#eventos">
            Todas <img src="/assets/arrow-right.svg" alt="" width={16} height={16} />
          </a>
        </div>
        <div className="card-grid">
          {events.map((item) => (
            <article className="card" key={item.id}>
              <div className="card__media">
                <img src={item.cover} alt="" />
                {item.play ? <img className="card__play" src="/assets/play.svg" alt="" /> : null}
              </div>
              <div className="card__meta">
                <span>{item.dateLabel}</span>
                <span className="tag">{item.tag}</span>
              </div>
              <h3 className="card__title">{item.title}</h3>
              <p className="card__summary">{item.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="member-banner" id="miembro" aria-labelledby="miembro-title">
        <div>
          <h2 id="miembro-title">Hacete miembro</h2>
          <p>Disfrutá de entradas gratis a exposiciones y eventos exclusivos</p>
          <div className="member-banner__actions">
            <Link className="btn btn--primary" to="/login">
              Entrar / Registrarse
            </Link>
          </div>
        </div>
        <img src="/assets/miembro.png" alt="Visitante mirando una maqueta iluminada del palacio" />
      </section>

      <section className="section" id="promos">
        <div className="section__head">
          <div>
            <p className="section__eyebrow">Beneficios</p>
            <h2>Promociones</h2>
          </div>
        </div>
        <div className="promo-grid">
          {promos.map((promo) => (
            <article className="promo-card" key={promo.id}>
              <h3>{promo.title}</h3>
              <p>{promo.detail}</p>
              <Link className="btn btn--dark" to="/comprar">
                IR
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="visita">
        <div className="visit-panel">
          <div>
            <p className="section__eyebrow">Planificá tu visita</p>
            <h2>Horarios y tarifas</h2>
            <p className="visit-panel__text">
              Martes a domingo y feriados de 10:00 a 17:30. Entrada general $5.000. Los miércoles la
              entrada es gratuita. Av. Hipólito Yrigoyen 511, Nueva Córdoba.
            </p>
            <ul className="visit-panel__list">
              <li>Menores de 16, estudiantes, jubilados y personas con discapacidad: gratis</li>
              <li>Entrada combinada (Ferreyra + Caraffa + Dionisi): $10.000</li>
              <li>Seguí la programación en @museoevitapalacioferreyra</li>
            </ul>
            <Link className="btn btn--dark" to="/comprar">
              Comprar entradas
            </Link>
          </div>
          <aside className="visit-panel__aside" id="info">
            <h3>Cómo llegar</h3>
            <p>
              Nueva Córdoba, a pasos del Paseo del Buen Pastor y del circuito de museos de la
              provincia.
            </p>
            <h3>Accesibilidad</h3>
            <p>Consultá en recepción recorridos accesibles y visitas educativas grupales.</p>
          </aside>
        </div>
      </section>

      <Footer />
    </div>
  );
}

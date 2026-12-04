import { Link } from "react-router-dom";
import { Footer } from "../components/Footer";
import { asset } from "../lib/asset";

export function Home() {
  return (
    <div className="page">
      <section className="hero">
        <h1>Bienvenido al Museo superior de Arte Evita Palacio Ferreyra</h1>
        <div className="hero__media">
          <img
            src={asset("/assets/hero.png")}
            alt="Fachada del Palacio Ferreyra con una escultura contemporánea en el jardín"
          />
        </div>
        <div className="hero__actions">
          <Link className="btn btn--primary" to="/comprar">
            Comprar entrada
          </Link>
          <a className="btn btn--dark" href="#visita">
            Planificá tu visita
          </a>
        </div>
      </section>

      <section className="section" id="exposiciones">
        <div className="section__head">
          <h2>Exposiciones</h2>
          <a href="#exposiciones">
            Todas <img src={asset("/assets/arrow-right.svg")} alt="" width={16} height={16} />
          </a>
        </div>
        <article className="card">
          <div className="card__media">
            <img src={asset("/assets/expo-oficio.png")} alt="Obra de la exposición El oficio de la belleza" />
          </div>
          <div className="card__meta">
            <span>16. March 2022</span>
            <span className="tag">Cine en el palacio</span>
          </div>
          <h3 className="card__title">El oficio de la belleza</h3>
        </article>
      </section>

      <section className="section" id="eventos">
        <div className="section__head">
          <h2>Eventos</h2>
          <a href="#eventos">
            Todas <img src={asset("/assets/arrow-right.svg")} alt="" width={16} height={16} />
          </a>
        </div>
        <article className="card">
          <div className="card__media">
            <img src={asset("/assets/evento-sombra.png")} alt="Escultura geométrica roja" />
          </div>
          <div className="card__meta">
            <span>18. March 2022</span>
            <span className="tag">Cine en el palacio</span>
          </div>
          <h3 className="card__title">La sombra del vacio en el palacio</h3>
        </article>
      </section>

      <section className="member-banner" aria-labelledby="miembro-title">
        <div>
          <h2 id="miembro-title">Hazte miembro</h2>
          <p>Disfruta de entradas gratis a exposiciones y eventos exclusivos</p>
          <div style={{ marginTop: 16 }}>
            <Link className="btn btn--primary" to="/login">
              Entrar / Registrarse
            </Link>
          </div>
        </div>
        <img src={asset("/assets/miembro.png")} alt="Visitante mirando una maqueta iluminada del palacio" />
      </section>

      <section className="section">
        <div className="section__head">
          <h2>Eventos</h2>
          <a href="#eventos">
            Todas <img src={asset("/assets/arrow-right.svg")} alt="" width={16} height={16} />
          </a>
        </div>
        <article className="card">
          <div className="card__media">
            <img src={asset("/assets/bordamos.jpg")} alt="Retrato promocional de Bordamos" />
            <img className="card__play" src={asset("/assets/play.svg")} alt="" />
          </div>
          <div className="card__meta">
            <span>16. March 2022</span>
            <span className="tag">Cine en el palacio</span>
          </div>
          <h3 className="card__title">Bordamos</h3>
        </article>
      </section>

      <section className="section" id="visita">
        <div className="section__head">
          <h2>Planificá tu visita</h2>
        </div>
        <p style={{ lineHeight: 1.5, maxWidth: "40ch", marginBottom: 16 }}>
          Martes a domingo de 10:00 a 17:30. Entrada general $5.000. Los miércoles la entrada es
          gratuita. Av. Hipólito Yrigoyen 511, Nueva Córdoba.
        </p>
        <Link className="btn btn--dark" to="/comprar">
          Comprar entradas
        </Link>
      </section>

      <Footer />
    </div>
  );
}

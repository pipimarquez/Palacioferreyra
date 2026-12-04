export type Exhibition = {
  id: string;
  title: string;
  artist: string;
  tag: string;
  dateLabel: string;
  until: string;
  location: string;
  summary: string;
  cover: string;
  tone: string;
};

export type EventItem = {
  id: string;
  title: string;
  tag: string;
  dateLabel: string;
  summary: string;
  cover: string;
  play?: boolean;
};

export type Promo = {
  id: string;
  title: string;
  detail: string;
};

/** Bloque 3 y muestras vigentes (dic. 2026), según agenda oficial y prensa cultural. */
export const exhibitions: Exhibition[] = [
  {
    id: "mondongo",
    title: "Argentina X Mondongo",
    artist: "Colectivo Mondongo",
    tag: "Instalación",
    dateLabel: "Hasta 31 ene 2027",
    until: "2027-01-31",
    location: "Salas del museo",
    summary:
      "Instalación de 45 metros en plastilina y la pieza inédita Calaveras #3, en gira federal con ArtHaus.",
    cover: "/assets/covers/mondongo.svg",
    tone: "#1a0f0c",
  },
  {
    id: "aveta",
    title: "Azul de ultramar",
    artist: "Hugo Aveta",
    tag: "Hackear la colección",
    dateLabel: "Continúa en verano",
    until: "2027-03-01",
    location: "Hall central",
    summary:
      "Una gran vela de galeón suspendida en el hall: fragmento de mar en una ciudad sin puerto.",
    cover: "/assets/covers/azul-ultramar.svg",
    tone: "#0b2a4a",
  },
  {
    id: "mussano",
    title: "Toda variante es un olvido",
    artist: "Eugenia González Mussano",
    tag: "Bloque 3",
    dateLabel: "Hasta 1 mar 2027",
    until: "2027-03-01",
    location: "Subsuelo",
    summary: "Poética de la memoria y la variación en la renovación expositiva del museo.",
    cover: "/assets/covers/variante-olvido.svg",
    tone: "#3d1f1a",
  },
  {
    id: "egea",
    title: "De flores, pájaros y suerte",
    artist: "Fabio Egea",
    tag: "Bloque 3",
    dateLabel: "Hasta 1 mar 2027",
    until: "2027-03-01",
    location: "Subsuelo",
    summary: "Una mirada sensible sobre lo cotidiano, el azar y la naturaleza en clave contemporánea.",
    cover: "/assets/covers/flores-pajaros.svg",
    tone: "#1f3d2a",
  },
  {
    id: "fogaca",
    title: "Caos in itinere",
    artist: "Gerson Fogaça",
    tag: "Bloque 3",
    dateLabel: "Hasta 1 mar 2027",
    until: "2027-03-01",
    location: "Salas",
    summary: "El artista brasileño despliega un recorrido sobre el caos en tránsito y el cuerpo en movimiento.",
    cover: "/assets/covers/caos-itinere.svg",
    tone: "#4a1020",
  },
  {
    id: "palma",
    title: "Una isla hecha de agua",
    artist: "Luis González Palma",
    tag: "Bloque 3",
    dateLabel: "Hasta 1 mar 2027",
    until: "2027-03-01",
    location: "Salas",
    summary: "Fotografía y materia sensible para pensar identidad, territorio y memoria.",
    cover: "/assets/covers/isla-agua.svg",
    tone: "#16324a",
  },
  {
    id: "videla",
    title: "Préstamos para un reverso posible",
    artist: "Soledad Videla",
    tag: "Bloque 3",
    dateLabel: "Hasta 1 mar 2027",
    until: "2027-03-01",
    location: "Salas",
    summary: "Una propuesta que interroga archivos, reversos y lecturas posibles del patrimonio.",
    cover: "/assets/covers/prestamos.svg",
    tone: "#2c2438",
  },
  {
    id: "nopal",
    title: "Tejido memorial",
    artist: "Nopal Estudio",
    tag: "Bloque 3 · Parque",
    dateLabel: "Hasta 1 mar 2027",
    until: "2027-03-01",
    location: "Parque del museo",
    summary: "Intervención en el parque que teje memoria colectiva en diálogo con el edificio.",
    cover: "/assets/covers/tejido-memorial.svg",
    tone: "#24301c",
  },
  {
    id: "coleccion",
    title: "La colección de una idea",
    artist: "Colecciones provinciales",
    tag: "Curaduría",
    dateLabel: "Hasta 1 mar 2027",
    until: "2027-03-01",
    location: "Salas K, L y M · 3.er piso",
    summary:
      "Revisita a los acervos del Museo Emilio Caraffa y el Centro de Arte Contemporáneo Antonio Seguí.",
    cover: "/assets/covers/coleccion-idea.svg",
    tone: "#3a2a12",
  },
];

export const events: EventItem[] = [
  {
    id: "cine-almodovar",
    title: "Ciclo Almodóvar: amor, dolor, pasión y deseo",
    tag: "Cine en el palacio",
    dateLabel: "Programación de cine",
    summary: "Proyecciones en el museo, con títulos del ciclo dedicados a Pedro Almodóvar.",
    cover: "/assets/evento-sombra.png",
  },
  {
    id: "cuadro-magico",
    title: "El cuadro mágico",
    tag: "Educación",
    dateLabel: "Actividades en sala",
    summary: "Propuesta del equipo de educación para activar la colección con teatro y juego.",
    cover: "/assets/bordamos.jpg",
    play: true,
  },
  {
    id: "bloque-3",
    title: "Inauguración Bloque 3",
    tag: "Apertura",
    dateLabel: "3 dic 2026 · 19:30",
    summary: "Última propuesta expositiva del año: siete muestras de artistas locales, nacionales e internacionales.",
    cover: "/assets/hall.jpg",
  },
];

export const promos: Promo[] = [
  {
    id: "escuela",
    title: "50% OFF para grupos escolares",
    detail: "Reservá con anticipación y coordiná la visita educativa.",
  },
  {
    id: "jubilados",
    title: "Gratis para jubilados",
    detail: "Con documentación correspondiente, todos los días.",
  },
  {
    id: "combinada",
    title: "Tres museos al precio de 2",
    detail: "Entrada combinada Palacio Ferreyra, Caraffa y Dionisi.",
  },
];

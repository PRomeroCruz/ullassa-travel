/**
 * Viajes de autor. Datos sacados de la web actual de Ullassa Travel.
 * Más adelante vendrán de Firebase; mientras tanto, para añadir o cambiar
 * un viaje basta con editar este archivo.
 */

export type ItineraryStage = {
  /** Ej: "Días 1–2" o "Día 3" */
  days: string;
  title: string;
  description: string;
};

export type GalleryImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Autor de la foto (las de Unsplash no lo exigen, pero es un detalle profesional). */
  credit?: string;
};

export type TripExtra = {
  title: string;
  price: number;
};

export type Trip = {
  /** Se mantiene igual que en la web actual para no perder posicionamiento en Google. */
  slug: string;
  destination: string;
  title: string;
  /** Línea corta bajo el destino en las tarjetas. */
  subtitle: string;
  /** Foto principal, dentro de /public. */
  image: string;
  /**
   * Qué parte de la foto se prioriza al recortarla (CSS object-position).
   * Ej: "center 30%" para enseñar más la parte de arriba.
   */
  imagePosition?: string;
  imageCredit?: string;
  /** Fotos extra para la galería de la ficha del viaje. */
  gallery?: GalleryImage[];
  /** Formato ISO: AAAA-MM-DD */
  startDate: string;
  endDate: string;
  days: number;
  nights: number;
  /** Precio por persona en euros, impuestos incluidos. */
  price: number;
  groupMin: number;
  groupMax: number;
  status: "abierto" | "últimas plazas" | "completo";
  coordination: string;
  intro: string;
  /** Para quién está pensado, si aplica. */
  audience?: string;
  highlights: string[];
  itinerary: ItineraryStage[];
  included: string[];
  notIncluded: string[];
  /** Nivel físico. Si se omite, no se muestra la sección. */
  level?: string[];
  extras?: TripExtra[];
};

/** Ordenados por fecha de salida. */
export const trips: Trip[] = [
  {
    slug: "patagonia",
    destination: "Patagonia",
    title: "Patagonia: de las ballenas al fin del mundo",
    subtitle: "Chile y Argentina",
    image: "/images/viajes/patagonia-cuernos-del-paine.webp",
    imageCredit: "Marek Piwnicki",
    gallery: [
      { src: "/images/viajes/patagonia/torres-del-paine-guanacos.webp", alt: "Guanacos frente a las Torres del Paine", width: 1600, height: 1028, credit: "Alex Wolowiecki" },
      { src: "/images/viajes/patagonia/guanaco-torres-del-paine.webp", alt: "Guanaco en Torres del Paine con las montañas al fondo", width: 1600, height: 1105, credit: "Joshua Woroniecki" },
    ],
    startDate: "2027-03-17",
    endDate: "2027-04-02",
    days: 17,
    nights: 15,
    price: 4695,
    groupMin: 8,
    groupMax: 14,
    status: "abierto",
    coordination: "Eva acompaña al grupo de principio a fin.",
    intro:
      "Fiordos, glaciares, montañas y la Tierra del Fuego en un viaje de autor por Chile y Argentina. De Santiago a Buenos Aires pasando por Punta Arenas, Puerto Natales, El Calafate y Ushuaia, combinando los grandes paisajes con tiempo para disfrutarlos y la mejor comida local.",
    highlights: [
      "Avistamiento de ballenas en el Parque Marino Francisco Coloane",
      "Dos días completos en Torres del Paine, con navegación por el Lago Grey",
      "Glaciar Perito Moreno desde las pasarelas y desde el agua",
      "Ushuaia, Tierra del Fuego y el Canal Beagle",
      "Ruta de la Centolla en 4x4 con almuerzo de centolla",
    ],
    itinerary: [
      {
        days: "Días 1–2",
        title: "Santiago de Chile",
        description: "Tour privado por el centro histórico, Mercado Central y almuerzo incluido.",
      },
      {
        days: "Días 3–5",
        title: "Punta Arenas y el Estrecho de Magallanes",
        description:
          "Avistamiento de ballenas en el Parque Marino Francisco Coloane y navegación a Isla Magdalena.",
      },
      {
        days: "Días 6–8",
        title: "Puerto Natales y Torres del Paine",
        description:
          "Cueva del Milodón, almuerzo en el parque y navegación por el Lago Grey hasta el frente del glaciar.",
      },
      {
        days: "Días 9–10",
        title: "El Calafate y Perito Moreno",
        description:
          "Tarde rural con cena en Nativo Experience, pasarelas del Perito Moreno y Safari Náutico.",
      },
      {
        days: "Días 11–13",
        title: "Ushuaia y Tierra del Fuego",
        description:
          "Parque Nacional, navegación por el Canal Beagle hasta la Isla de los Lobos y Ruta de la Centolla en 4x4.",
      },
      {
        days: "Días 14–17",
        title: "Buenos Aires y vuelta a casa",
        description: "Dos noches en la ciudad, un día libre y traslado al aeropuerto.",
      },
    ],
    included: [
      "15 noches en hoteles, en habitación doble compartida",
      "Traslados privados en cada destino y paso fronterizo Chile–Argentina con tasas de aduana",
      "Excursiones y navegaciones del itinerario (sujetas a la meteorología)",
      "Entradas a la Cueva del Milodón y a los parques nacionales de Torres del Paine, Los Glaciares y Tierra del Fuego",
      "Almuerzo en Santiago y en Torres del Paine, cena en Nativo Experience y almuerzo de centolla",
      "Guías locales, asistencia en destino y seguro de asistencia en viaje",
    ],
    notIncluded: [
      "Vuelos internacionales e internos",
      "Tasas aeroportuarias",
      "Comidas, bebidas y excursiones no indicadas en el itinerario",
      "Propinas y gastos personales",
      "Seguro de cancelación (se puede contratar aparte)",
    ],
    level: [
      "No hace falta experiencia en senderismo.",
      "En Torres del Paine hay miradores, lagos y paseos sencillos, no trekkings exigentes.",
      "Algunas jornadas son largas por las distancias. Basta con calzado cómodo y costumbre de caminar.",
    ],
  },
  {
    slug: "bali",
    destination: "Bali",
    title: "Bali en grupo reducido, para desconectar y volver a sentirte",
    subtitle: "Con Eva G.",
    image: "/images/viajes/bali-ulun-danu-bratan.webp",
    imagePosition: "center 45%",
    imageCredit: "Aron Visuals",
    gallery: [
      { src: "/images/viajes/bali/tegallalang.webp", alt: "Terrazas de arroz de Tegallalang", width: 1400, height: 1400, credit: "Alana Harris" },
      { src: "/images/viajes/bali/ulun-danu-bratan.webp", alt: "Templo Ulun Danu Bratan entre la niebla", width: 1600, height: 1066, credit: "Bao Menglong" },
      { src: "/images/viajes/bali/tegallalang-aereo.webp", alt: "Vista aérea de los arrozales de Tegallalang", width: 1050, height: 1400, credit: "Evgenii Rychkin" },
      { src: "/images/viajes/bali/arrozal-templo.webp", alt: "Pequeño santuario en un arrozal balinés", width: 1600, height: 1200, credit: "Who’s Denilo" },
      { src: "/images/viajes/bali/arrozales-palmeras.webp", alt: "Arrozales y palmeras vistos desde el aire", width: 1400, height: 1050, credit: "Michaela Böhm Rimakova" },
      { src: "/images/viajes/bali/arrozales-selva.webp", alt: "Arrozales escondidos en la selva de Bali", width: 1199, height: 1600, credit: "Silas Baisch" },
    ],
    startDate: "2027-05-15",
    endDate: "2027-05-27",
    days: 13,
    nights: 11,
    price: 2195,
    groupMin: 4,
    groupMax: 12,
    status: "abierto",
    coordination:
      "Eva G., con guía local balinés de habla hispana y asistencia 24 h en castellano e inglés.",
    intro:
      "Rituales de purificación, templos, arrozales y tiempo para descansar. Un viaje que combina la Bali más espiritual con días de mar y snorkel en Gili Meno, a un ritmo pausado y con acompañamiento desde antes de la salida.",
    audience: "Pensado para mujeres que quieren bajar el ritmo y viajar en grupo reducido.",
    highlights: [
      "Ritual de purificación Melukat",
      "Templo de Tirta Empul y ceremonia privada con un sacerdote local",
      "Terrazas de arroz de Tegallalang y Jatiluwih",
      "Templo del Lago, Ulun Danu Bratan",
      "Snorkel en Gili Meno y el museo submarino Nest",
    ],
    itinerary: [
      {
        days: "Días 1–2",
        title: "Ubud: empezar a parar",
        description: "Llegada, ritual de purificación Melukat y masaje balinés de 60 minutos.",
      },
      {
        days: "Día 3",
        title: "Bali arqueológico y sagrado",
        description:
          "Tegallalang, Gunung Kawi, Tirta Empul y ceremonia privada con un sacerdote en Kenderan.",
      },
      {
        days: "Días 4–5",
        title: "Norte de Bali y día libre en Ubud",
        description: "Ulun Danu Bratan, una cascada, el banyan sagrado y los arrozales de Jatiluwih.",
      },
      {
        days: "Días 6–8",
        title: "Gili Meno: mar, calma y snorkel",
        description: "Días de isla sin prisas y un tour de snorkel de dos horas.",
      },
      {
        days: "Días 9–13",
        title: "Jimbaran y vuelta a casa",
        description: "Último tramo junto al mar, día libre, cenas de pescado fresco y traslado al aeropuerto.",
      },
    ],
    included: [
      "Alojamientos con encanto en habitación doble compartida: Ubud, Gili Meno y Jimbaran",
      "Desayunos diarios",
      "Traslados privados y barco rápido de ida y vuelta a Gili Meno",
      "Guía local, coordinación y asistencia 24 h",
      "Entradas a templos y parajes del itinerario",
      "Ritual Melukat, ceremonia con sacerdote y masaje balinés",
      "Tour de snorkel en Gili Meno y regalo de bienvenida",
      "Videollamada previa y grupo de WhatsApp",
    ],
    notIncluded: [
      "Vuelos internacionales desde España (te asesoramos)",
      "Seguro de viaje y médico, obligatorio (5 % de descuento con nuestros colaboradores)",
      "Almuerzos y cenas",
      "Visado de Indonesia (unos 35 USD, se paga en el aeropuerto)",
      "Gastos personales, actividades opcionales y propinas",
    ],
  },
  {
    slug: "peru-trekking-salkantay",
    destination: "Perú",
    title: "Perú: Valle Sagrado, Trekking Salkantay y Machu Picchu",
    subtitle: "Valle Sagrado y Trekking Salkantay",
    image: "/images/viajes/peru-laguna-humantay.webp",
    imageCredit: "Giacomo Buzzao",
    gallery: [
      { src: "/images/viajes/peru-trekking-salkantay/laguna-humantay.webp", alt: "Laguna Humantay entre nubes", width: 1200, height: 1600, credit: "Luis Lanca" },
    ],
    startDate: "2027-06-24",
    endDate: "2027-07-06",
    days: 13,
    nights: 11,
    price: 1987,
    groupMin: 5,
    groupMax: 10,
    status: "abierto",
    coordination: "Eva G. junto a Herber, guía local, y un coordinador de Ullassa.",
    intro:
      "Del Valle Sagrado a Machu Picchu caminando por la ruta del Salkantay, con campamentos bajo las estrellas y una jornada de convivencia con una comunidad andina. No hace falta experiencia previa en trekking.",
    highlights: [
      "Llegar caminando a Machu Picchu tras el trekking Salkantay",
      "Abra Salkantay (unos 4.630 m) y Laguna Humantay",
      "Campamentos bajo las estrellas con cocina de montaña",
      "Cusco, Chinchero, Moray, las salineras de Maras, Ollantaytambo y Pisac",
      "Jornada de convivencia con una comunidad andina",
    ],
    itinerary: [
      {
        days: "Días 1–4",
        title: "Cusco y Valle Sagrado",
        description:
          "Aclimatación y visitas a Cusco, Chinchero, Moray, las salineras de Maras, Urubamba, Ollantaytambo y Pisac.",
      },
      {
        days: "Días 5–9",
        title: "Trekking Salkantay y Machu Picchu",
        description:
          "Cuatro días de trekking con campamentos, paso del Abra Salkantay, Laguna Humantay, descanso en Aguas Calientes y entrada a Machu Picchu.",
      },
      {
        days: "Días 10–13",
        title: "Tradición andina y regreso",
        description: "Jornada con una comunidad andina y últimas horas en Cusco.",
      },
    ],
    included: [
      "11 noches en alojamientos locales y campamentos de montaña, en habitación doble compartida",
      "Desayunos y las comidas indicadas, incluida la cocina de montaña durante el trekking",
      "Traslados terrestres en transporte privado",
      "Guía local y coordinador de Ullassa durante todo el viaje",
      "Entradas y permisos: Machu Picchu, trekking Salkantay, Maras y centros arqueológicos",
      "Videollamada previa y grupo privado de WhatsApp",
    ],
    notIncluded: [
      "Vuelos internacionales y vuelos internos (te ayudamos a buscarlos)",
      "Seguro de viaje obligatorio con cobertura por encima de 4.000 m (5 % de descuento con IATI y Heymondo)",
      "Comidas y bebidas no indicadas en el itinerario",
      "Gastos personales, actividades opcionales y propinas",
      "Caballo durante el trekking",
    ],
    level: [
      "Hace falta buena condición física y costumbre de caminar varias horas seguidas.",
      "No es un viaje técnico ni necesitas experiencia en trekkings de varios días.",
      "Algunos tramos son exigentes, sobre todo el segundo día. Altitud máxima: unos 4.630 m.",
    ],
    extras: [{ title: "Extensión a la Amazonía (opcional)", price: 694 }],
  },
  {
    slug: "mexico",
    destination: "México",
    title: "México en el Día de Muertos",
    subtitle: "Fiesta de Muertos",
    image: "/images/viajes/mexico-papel-picado.webp",
    imagePosition: "center 30%",
    imageCredit: "Edgar Cavazos",
    gallery: [
      { src: "/images/viajes/mexico/dia-de-muertos-velas.webp", alt: "Velas en un panteón durante el Día de Muertos", width: 1600, height: 1069, credit: "Caleb Hernández Belmonte" },
      { src: "/images/viajes/mexico/dia-de-muertos-panteon.webp", alt: "Panteón iluminado en la noche de Día de Muertos", width: 1069, height: 1600, credit: "Caleb Hernández Belmonte" },
      { src: "/images/viajes/mexico/holbox-columpio.webp", alt: "Columpio sobre el mar en Holbox", width: 1200, height: 1600, credit: "Alejandro Pérez" },
      { src: "/images/viajes/mexico/holbox-calle.webp", alt: "Calle de Holbox", width: 1067, height: 1600, credit: "Nicole Arango Lang" },
    ],
    startDate: "2027-10-22",
    endDate: "2027-11-04",
    days: 13,
    nights: 12,
    price: 2797,
    groupMin: 6,
    groupMax: 10,
    status: "abierto",
    coordination: "Eva te acompaña durante todo el recorrido.",
    intro:
      "Chiapas, la Selva Lacandona, la península de Yucatán y la isla de Holbox, coincidiendo con el Día de Muertos. Naturaleza, cultura maya y descanso en un mismo viaje, con la organización y el acompañamiento incluidos.",
    highlights: [
      "Vivir el Día de Muertos con las comunidades locales",
      "Cañón del Sumidero, con paredes de más de 1.000 metros",
      "Comunidades mayas de Chamula y Zinacantán",
      "Selva Lacandona",
      "Uxmal, Chichén Itzá y cenotes",
      "Holbox, una isla sin coches en el Caribe",
    ],
    itinerary: [
      {
        days: "Días 1–2",
        title: "Cancún, Chiapas y el Cañón del Sumidero",
        description: "Bienvenida, traslado a Chiapas y navegación por el cañón.",
      },
      {
        days: "Día 3",
        title: "Chamula y Zinacantán",
        description: "Visita a dos comunidades indígenas de los Altos de Chiapas.",
      },
      {
        days: "Días 4–7",
        title: "Selva Lacandona",
        description: "Caminatas, navegación y actividades en el agua, durmiendo en cabañas en plena naturaleza.",
      },
      {
        days: "Días 8–10",
        title: "Yucatán maya",
        description: "Uxmal, cenote Mucuyché, Izamal, Valladolid, Chichén Itzá y cenote Yokdzonot.",
      },
      {
        days: "Días 11–13",
        title: "Holbox y regreso",
        description: "Tiempo libre en la isla y vuelta a casa.",
      },
    ],
    included: [
      "12 noches de alojamiento, con cabañas en la Selva Lacandona",
      "Todos los desayunos y todas las comidas en la Selva Lacandona",
      "Seguro de asistencia médica en viaje",
      "Entradas a todas las actividades del itinerario",
      "Transporte terrestre y ferry a Holbox",
      "Acompañamiento de Eva durante todo el viaje",
    ],
    notIncluded: [
      "Vuelos internacionales e internos",
      "Seguro de cancelación (se puede contratar aparte)",
      "Comidas no indicadas en el itinerario",
      "Tasas turísticas y aeroportuarias",
      "Bebidas, compras y propinas",
    ],
    level: [
      "No requiere una forma física especial ni experiencia previa.",
      "Incluye caminatas cortas y sencillas, kayak y un descenso en balsa por aguas tranquilas.",
    ],
  },
];

export function getTrip(slug: string): Trip | undefined {
  return trips.find((trip) => trip.slug === slug);
}

import { formatDateRange } from "@/lib/format";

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

/** Destacado: una línea, o un título con su explicación (se muestra como tarjeta). */
export type Highlight = string | { title: string; text: string };

/** Parada de la ruta, con las noches que se pasan en ella. */
export type RouteStop = {
  place: string;
  nights: number;
  note?: string;
};

/** Rasgo del viaje ("Cómo es el viaje"): ritmo, grupo, clima… */
export type TripFeature = {
  title: string;
  text: string;
};

/** Salida con fecha propia (circuitos con varias fechas). */
export type Departure = {
  /** AAAA-MM-DD */
  date: string;
  double: number;
  single?: number;
};

export type TripExtra = {
  title: string;
  price: number;
  /** Aclaración, p. ej. condiciones de una excursión opcional. */
  note?: string;
};

export type TripHotel = {
  city: string;
  name: string;
};

export type TripFlight = {
  date: string;
  code: string;
  route: string;
};

export type Trip = {
  /** Se mantiene igual que en la web actual para no perder posicionamiento en Google. */
  slug: string;
  destination: string;
  title: string;
  /** Línea corta bajo el destino en las tarjetas. */
  subtitle: string;
  /** Tipo de viaje. Por defecto, "Viaje de autor". */
  category?: "Viaje de autor" | "Circuito en grupo" | "Circuito sénior";
  /**
   * Foto principal, dentro de /public. Si falta, se muestra un fondo de color
   * con el nombre del destino y el viaje no sale en el pase de fotos de la portada.
   */
  image?: string;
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
  nights?: number;
  /** Precio por persona en euros, impuestos incluidos (el más bajo si hay varias salidas). */
  price: number;
  /** Suplemento por habitación individual, si lo hay. */
  singleSupplement?: number;
  /** Ciudad de salida, si el viaje incluye vuelos desde España. */
  departureCity?: string;
  groupMin?: number;
  groupMax?: number;
  status: "abierto" | "últimas plazas" | "completo";
  coordination: string;
  intro: string;
  /** Para quién está pensado, si aplica. */
  audience?: string;
  highlights: Highlight[];
  route?: RouteStop[];
  features?: TripFeature[];
  /** Si hay varias fechas de salida: startDate es la primera y endDate la vuelta de la última. */
  departures?: Departure[];
  itinerary: ItineraryStage[];
  included: string[];
  notIncluded: string[];
  /** Nivel físico. Si se omite, no se muestra la sección. */
  level?: string[];
  extras?: TripExtra[];
  hotels?: TripHotel[];
  flights?: TripFlight[];
  /** Notas en letra pequeña al final de la ficha. */
  notes?: string[];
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
    coordination: "Eva va contigo de principio a fin, con guías locales en cada destino.",
    intro:
      "Fiordos, glaciares, montañas y la Tierra del Fuego en un viaje de autor por Chile y Argentina. De Santiago a Buenos Aires pasando por Punta Arenas, Puerto Natales, El Calafate y Ushuaia, combinando los grandes paisajes con tiempo para disfrutarlos y la mejor comida local.",
    highlights: [
      { title: "Ballenas jorobadas", text: "Navegación por el Parque Marino Francisco Coloane, si el mar acompaña." },
      { title: "Torres del Paine", text: "Dos jornadas con guía privado y navegación por el Lago Grey hasta el glaciar." },
      { title: "Glaciar Perito Moreno", text: "Pasarelas y navegación hasta la pared de hielo." },
      { title: "Ushuaia", text: "Canal Beagle, Isla de los Lobos y Ruta de la Centolla en 4x4." },
    ],
    route: [
      { place: "Santiago", nights: 2 },
      { place: "Punta Arenas", nights: 3, note: "Ballenas" },
      { place: "Puerto Natales", nights: 3, note: "Torres del Paine" },
      { place: "El Calafate", nights: 2, note: "Perito Moreno" },
      { place: "Ushuaia", nights: 3, note: "Fin del mundo" },
      { place: "Buenos Aires", nights: 2 },
    ],
    features: [
      { title: "No hace falta ser senderista", text: "Sin caminatas exigentes. Los días son largos por las distancias." },
      { title: "Grupo de 8 a 14 personas", text: "Habitación doble compartida. No hay opción individual." },
      { title: "Otoño austral", text: "Menos gente que en verano, unas 12 horas de luz y viento: vestimos por capas." },
      { title: "Eva, contigo todo el viaje", text: "Con guías locales en destino y asistencia durante todo el programa." },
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
      "15 noches en 6 hoteles",
      "Traslados privados y cruce de frontera",
      "Excursiones, navegaciones y entradas del programa",
      "Guías locales y asistencia en destino",
      "Seguro de asistencia en viaje",
    ],
    notIncluded: [
      "Vuelos (Eva te ayuda a comprarlos cuando el grupo esté confirmado)",
      "Comidas y bebidas que no figuren en el programa",
      "Propinas y gastos personales",
      "Seguro de cancelación (opcional)",
    ],
  },
  {
    slug: "sri-lanka",
    destination: "Sri Lanka",
    title: "Encantos de Sri Lanka",
    subtitle: "Templos, plantaciones de té y costa",
    category: "Circuito sénior",
    startDate: "2027-04-20",
    endDate: "2027-06-24",
    days: 10,
    price: 1710,
    departureCity: "Madrid",
    departures: [
      { date: "2027-04-20", double: 1790, single: 2230 },
      { date: "2027-05-04", double: 1710, single: 2115 },
      { date: "2027-05-18", double: 1735, single: 2140 },
      { date: "2027-06-01", double: 1745, single: 2155 },
      { date: "2027-06-15", double: 1880, single: 2285 },
    ],
    status: "abierto",
    coordination: "Guía local de habla hispana durante todo el circuito.",
    intro:
      "Templos, plantaciones de té y costa en un circuito de 10 días pensado para viajeros sénior, con hoteles de 4*, pensión completa y el trayecto en tren entre montañas de Ambewela a Ella. Cinco salidas desde Madrid entre abril y junio de 2027.",
    audience: "Circuito sénior, con todo organizado y pensión completa.",
    highlights: [
      "Polonnaruwa y los budas de Gal Vihara",
      "Templos rupestres de Dambulla y el Templo del Diente de Buda en Kandy",
      "Fábrica de té de Ceilán en la región de Nuwara Eliya",
      "Tren panorámico entre montañas de Ambewela a Ella",
      "Elephant Transit Home, centro de rehabilitación de crías de elefante",
      "Los pescadores sobre pilotes y el fuerte de Galle",
    ],
    itinerary: [
      { days: "Día 1", title: "Madrid → Colombo", description: "Salida en vuelo regular hacia Colombo, vía una ciudad intermedia. Noche, almuerzo y cena a bordo." },
      { days: "Día 2", title: "Colombo → Habarana", description: "Llegada y visita panorámica de Colombo: Ayuntamiento, plaza de la Independencia, templo Gangaramaya, Pettah, Cinnamon Gardens y Galle Face Green. Continuación a Habarana, cena y alojamiento." },
      { days: "Día 3", title: "Polonnaruwa", description: "Visita a Polonnaruwa, con los budas de Gal Vihara y la Cámara del Consejo de Nissankamalla. Almuerzo y cena. Opcionales: fortaleza de Sigiriya por la mañana (en el paquete opcional) y safari en Minneriya por la tarde." },
      { days: "Día 4", title: "Dambulla → Matale → Kandy", description: "Templos rupestres de Dambulla y jardín de especias en Matale, con té de hierbas. Almuerzo. En Kandy, Templo del Diente de Buda y espectáculo de danza tradicional. Cena y alojamiento." },
      { days: "Día 5", title: "Kandy → Ella", description: "Región de Nuwara Eliya y visita a una fábrica de té de Ceilán. Almuerzo y visita de la ciudad. Tren panorámico desde Ambewela a Ella, sujeto a disponibilidad. Cena y alojamiento." },
      { days: "Día 6", title: "Ella → Buduruwagala → Udawalawe", description: "Parada en la cascada Ravana y visita al templo de Buduruwagala, con esculturas talladas en roca. Almuerzo, cena y alojamiento." },
      { days: "Día 7", title: "Udawalawe", description: "Visita a Elephant Transit Home, centro de rehabilitación de crías de elefante. Almuerzo. Safari en jeep opcional en el Parque Nacional de Udawalawe (en el paquete opcional). Cena y alojamiento." },
      { days: "Día 8", title: "Galle → Balapitiya → Beruwala", description: "Parada para ver a los pescadores sobre pilotes y visita al casco histórico y al fuerte de Galle. Almuerzo. Paseo en barco por el río Madu y continuación a Beruwala. Cena y alojamiento." },
      { days: "Día 9", title: "Beruwala", description: "Excursión a un criadero de tortugas. Tiempo libre para disfrutar de la playa y del hotel, con almuerzo y cena." },
      { days: "Día 10", title: "Beruwala → Colombo → Madrid", description: "Traslado al aeropuerto de Colombo y vuelo de regreso vía una ciudad intermedia. Llegada a Madrid." },
    ],
    included: [
      "Vuelos regulares en clase turista y traslados aeropuerto–hotel–aeropuerto",
      "Hoteles de 4* y pensión completa según itinerario",
      "Transporte con aire acondicionado, guía local de habla hispana y entradas a las visitas incluidas",
      "Agua embotellada durante la ruta, paquete de bienvenida y seguro de viaje",
      "Tasas de aeropuerto y suplemento de carburante (525 €, sujetos a modificación)",
    ],
    notIncluded: [
      "Visado",
      "Bebidas, propinas y gastos personales",
      "Permisos de foto o vídeo",
      "Paquete de excursiones opcional",
    ],
    extras: [
      {
        title: "Paquete de excursiones opcional",
        price: 155,
        note: "Fortaleza de Sigiriya y safari en Udawalawe. Tarifa al reservar junto con el viaje.",
      },
    ],
    hotels: [
      { city: "Habarana", name: "Habarana Village by Cinnamon 4*" },
      { city: "Kandy", name: "Grand Kandyan Hotel 4*" },
      { city: "Ella", name: "Oakray Ella Gap Hotel 4*" },
      { city: "Udawalawe", name: "Grand Udawalawa Hotel 4*" },
      { city: "Beruwala", name: "Eden Resort and Spa 4*" },
    ],
    notes: [
      "Precios por persona, con tasas aéreas. Hoteles previstos o similares.",
      "El orden de las visitas puede variar. Las comidas pueden servirse en hoteles o restaurantes.",
      "Si no hay billetes para el tren a Ella, el trayecto se hará en autobús.",
      "Las excursiones opcionales solicitadas en destino van aparte y quedan sujetas a disponibilidad.",
      "Sujeto a disponibilidad y a condiciones especiales de contratación y anulación.",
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
    slug: "china-de-leyenda",
    destination: "China",
    title: "China de leyenda",
    subtitle: "Las montañas de Avatar y los pueblos del Fénix",
    category: "Circuito en grupo",
    image: "/images/viajes/china-zhangjiajie.webp",
    imageCredit: "Joshua Sortino",
    gallery: [
      { src: "/images/viajes/china-de-leyenda/teleferico-tianmen.webp", alt: "Teleférico entre los acantilados de la montaña Tianmen", width: 1600, height: 1067, credit: "Emanuele Bono" },
      { src: "/images/viajes/china-de-leyenda/puente-de-cristal.webp", alt: "Puente de cristal sobre el Gran Cañón de Zhangjiajie", width: 1600, height: 1051, credit: "Sergio Kian" },
      { src: "/images/viajes/china-de-leyenda/carretera-tianmen.webp", alt: "Carretera de las 99 curvas en la montaña Tianmen", width: 1067, height: 1600, credit: "Texco Kwok" },
    ],
    startDate: "2027-06-15",
    endDate: "2027-06-28",
    days: 14,
    nights: 12,
    price: 3160,
    singleSupplement: 482,
    departureCity: "Madrid",
    status: "abierto",
    coordination: "Guía acompañante desde Madrid y asistente local de habla hispana.",
    intro:
      "Un circuito de 14 días por la China más espectacular: la Pekín imperial, los guerreros de Xi'an, las montañas que inspiraron Avatar en Zhangjiajie y los pueblos antiguos de Furong y Fenghuang, para terminar en Shanghái. Con vuelos desde Madrid y guía desde el origen.",
    highlights: [
      "Cena casera en un hutong de Pekín, preparando jiaozi con una familia local",
      "Gran Muralla en Juyongguan, Ciudad Prohibida y Palacio de Verano",
      "Ejército de Terracota en Xi'an",
      "Las montañas de Avatar en Zhangjiajie y la Puerta del Cielo de Tianmen",
      "Los pueblos antiguos de Furong y Fenghuang",
      "Shanghái: Jardín de Yu, Nanjing Road y el río Huangpu",
    ],
    itinerary: [
      { days: "Día 1", title: "Madrid → Pekín", description: "Salida de Madrid en vuelo regular de Cathay Pacific, con escala en Hong Kong. Noche a bordo." },
      { days: "Día 2", title: "Llegada a Pekín", description: "Recepción y traslado al hotel. Visita a un hutong con una familia local, preparación de jiaozi y cena casera. Panorámica exterior del Estadio Nacional, conocido como Nido de Pájaro." },
      { days: "Día 3", title: "Pekín imperial", description: "Plaza de Tian'anmen, Ciudad Prohibida y Templo de los Lamas Yonghe. Almuerzo en restaurante local, ceremonia del té y paseo por Wangfujing." },
      { days: "Día 4", title: "Gran Muralla y Palacio de Verano", description: "Visita a la Gran Muralla en el tramo de Juyongguan y a una fábrica de perlas. Almuerzo local. Palacio de Verano, jardines imperiales y lago Kunming." },
      { days: "Día 5", title: "Pekín → Xi'an", description: "Iniciación al tai chi y visita al Templo del Cielo. Almuerzo tipo pícnic a bordo del tren bala a Xi'an. Traslado al hotel." },
      { days: "Día 6", title: "Xi'an y la Terracota", description: "Visita al Ejército de Terracota y almuerzo local. Iniciación a la caligrafía china, exterior de la Gran Pagoda del Ganso Salvaje y panorámica de la muralla y las torres del Tambor y de la Campana. Paseo por el Barrio Musulmán." },
      { days: "Día 7", title: "Xi'an → Zhangjiajie", description: "Traslado al aeropuerto y vuelo a Zhangjiajie. Recepción y traslado al hotel. Almuerzo o cena en restaurante local, según el horario del vuelo." },
      { days: "Día 8", title: "Parque Nacional de Zhangjiajie", description: "Ascensor panorámico Bailong y miradores de Yuanjiajie. Almuerzo local y visita a la montaña Tianzi, entre los pilares de roca de Zhangjiajie." },
      { days: "Día 9", title: "Gran Cañón y lago Baofeng", description: "Senderos del Gran Cañón de Zhangjiajie y posibilidad de cruzar el puente colgante de cristal. Almuerzo local. Visita al lago Baofeng y regreso al hotel." },
      { days: "Día 10", title: "Tianmen → Furong", description: "Teleférico, senderos de montaña, posibilidad de recorrer tramos de cristal y visita a la Puerta del Cielo, con la carretera de las 99 curvas. Almuerzo local. En Furong, calle histórica junto a la cascada, Palacio Tuwang y vistas desde el Palacio Xing." },
      { days: "Día 11", title: "Furong → Fenghuang", description: "Paseo en barco por el río Tuojiang, entre casas sobre pilotes y murallas. Almuerzo local. Recorrido por la ciudad antigua y visita al Puente de Rocas Saltarinas si las condiciones lo permiten. Traslado al hotel." },
      { days: "Día 12", title: "Fenghuang → Shanghái", description: "Mañana libre en Fenghuang. Almuerzo local, traslado a la estación y tren bala a Shanghái. Recepción y traslado al hotel." },
      { days: "Día 13", title: "Shanghái", description: "Templo del Buda de Jade, Jardín de Yu, mercado y fábrica de seda. Almuerzo local. Paseo por la Ciudad Antigua y Nanjing Road. Por la noche, crucero opcional por el Huangpu." },
      { days: "Día 14", title: "Shanghái → Madrid", description: "Desayuno para llevar y traslado al aeropuerto. Vuelo con Cathay Pacific vía Hong Kong y llegada a Madrid." },
    ],
    included: [
      "Vuelos internacionales con Cathay Pacific, tasas incluidas (441 €) y 20 kg de equipaje facturado",
      "Vuelo Xi'an–Zhangjiajie en clase turista y tren bala Pekín–Xi'an y Fenghuang–Shanghái",
      "Guía acompañante desde origen, asistente de habla hispana y traslados y visitas en vehículo privado",
      "Régimen según programa, con 10 almuerzos y 1 cena",
      "Excursiones y entradas indicadas, dos botellas de agua por persona y día, y seguro de inclusión",
    ],
    notIncluded: [
      "Suplemento de habitación individual (482 €)",
      "Crucero nocturno opcional por el Huangpu",
      "Propinas, gastos personales y servicios sin especificar",
    ],
    extras: [
      {
        title: "Crucero nocturno por el Huangpu (opcional)",
        price: 55,
        note: "Tarifa para 20–24 personas, mínimo 10 participantes.",
      },
    ],
    hotels: [
      { city: "Pekín", name: "Grand Skylight Hotel 4*" },
      { city: "Xi'an", name: "Golden Flower Hotel 4*" },
      { city: "Zhangjiajie", name: "National Scenic Sunshine Resort Hotel Zhangjiajie 5*" },
      { city: "Furong", name: "Blossomy & Picturesque 4*" },
      { city: "Fenghuang", name: "Chengyun Yuexi Resort 4*" },
      { city: "Shanghái", name: "Metropark Shanghái Jichen Hotel 4*" },
    ],
    flights: [
      { date: "15 jun", code: "CX372", route: "Madrid 12:25 → Hong Kong 06:55 (+1 día)" },
      { date: "16 jun", code: "CX390", route: "Hong Kong 09:00 → Pekín 12:25" },
      { date: "28 jun", code: "CX361", route: "Shanghái 08:35 → Hong Kong 11:25" },
      { date: "28 jun", code: "CX297", route: "Hong Kong 13:20 → Madrid 21:55" },
    ],
    notes: [
      "Hoteles previstos o similares. Horarios de vuelo locales y sujetos a cambios.",
      "El orden de las excursiones puede cambiar sin afectar a su contenido.",
      "Precio sujeto a disponibilidad y a variaciones de los servicios terrestres.",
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

/** Fecha de hoy en España, en formato AAAA-MM-DD. */
function todayInSpain(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid" }).format(new Date());
}

/** true si el viaje ya ha terminado. */
export function isPastTrip(trip: Trip, today = todayInSpain()): boolean {
  return trip.endDate < today;
}

/**
 * Viajes que aún no han terminado, en orden de salida.
 * Se usa en los listados: un viaje desaparece solo de la web al día siguiente de terminar.
 */
export function getUpcomingTrips(): Trip[] {
  const today = todayInSpain();
  return trips
    .filter((trip) => !isPastTrip(trip, today))
    .sort((a, b) => a.startDate.localeCompare(b.startDate));
}

export function getTrip(slug: string): Trip | undefined {
  return trips.find((trip) => trip.slug === slug);
}

const MONTHS_LONG = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

/**
 * Texto de fechas para tarjetas y menús.
 * Una salida: "15–27 may 2027". Varias: "5 salidas, abril–junio 2027".
 */
export function tripDates(trip: Trip): string {
  if (trip.departures && trip.departures.length > 1) {
    const first = Number(trip.departures[0].date.slice(5, 7)) - 1;
    const last = Number(trip.departures.at(-1)!.date.slice(5, 7)) - 1;
    const year = trip.departures[0].date.slice(0, 4);
    const months = first === last ? MONTHS_LONG[first] : `${MONTHS_LONG[first]}–${MONTHS_LONG[last]}`;
    return `${trip.departures.length} salidas, ${months} ${year}`;
  }
  return formatDateRange(trip.startDate, trip.endDate);
}

/** "13 días, 11 noches" o solo "10 días" si no se indican las noches. */
export function tripDuration(trip: Trip): string {
  return trip.nights ? `${trip.days} días, ${trip.nights} noches` : `${trip.days} días`;
}

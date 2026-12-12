import type { GalleryImage } from "@/data/trips";
import { todayInSpain } from "@/lib/dates";

/**
 * Escapadas: viajes por libre (vuelo + hotel + traslados), cruceros y paquetes,
 * sin grupo ni acompañante. Precios por persona en euros, de los carteles de Ullassa.
 */

export type Airport = "Barcelona" | "Bilbao" | "Madrid" | "Málaga" | "Sevilla" | "Valencia";

export type PackageHotel = {
  name: string;
  /** SA: solo alojamiento. AD: alojamiento y desayuno. */
  board: "SA" | "AD";
  /** Precio desde, por aeropuerto de salida. Si falta un aeropuerto, no hay salida desde ahí. */
  prices: Partial<Record<Airport, number>>;
};

export type TravelPackage = {
  slug: string;
  destination: string;
  /** Título largo para la ficha (si no, se usa el destino). */
  title?: string;
  subtitle: string;
  /** Etiqueta del cartel: "Salida especial de Navidad", "Escapada de primavera"… */
  tag?: string;
  /** Texto de fechas: "Enero–junio 2027", "21–28 diciembre 2026"… */
  season: string;
  /** Último día en que se puede reservar (AAAA-MM-DD). Al día siguiente desaparece de la web. */
  bookableUntil: string;
  days: number;
  nights: number;
  /** Vuelos o barco, tal como se muestra en los datos clave. */
  transport: string;
  /** Régimen: "Todo incluido", "Paquete de bebidas Easy"… */
  board?: string;
  /** Detalle de salidas: "Lunes, viernes y domingos desde Madrid". */
  departureInfo?: string;
  /** Aeropuertos de salida, si el precio cambia según el aeropuerto. */
  airports?: Airport[];
  intro: string;
  included: string[];
  /** Puertos o paradas, en orden (cruceros). */
  route?: string[];
  /** Tabla de precios por hotel y aeropuerto. Si falta, se usa priceFrom. */
  hotels?: PackageHotel[];
  priceFrom?: number;
  /** false si el precio del cartel es cerrado (no "desde"). */
  priceIsFrom?: boolean;
  /** Aclaración del precio: "por persona en habitación doble"… */
  priceNote?: string;
  notes?: string[];
  /** Foto, dentro de /public. Si falta, la tarjeta usa el fondo de marca. */
  image?: string;
  imagePosition?: string;
  imageCredit?: string;
  gallery?: GalleryImage[];
};

export const packages: TravelPackage[] = [
  {
    slug: "navidad-antillas",
    destination: "Antillas",
    title: "Navidad en las Antillas",
    subtitle: "Crucero de Navidad por el Caribe",
    tag: "Salida especial de Navidad",
    season: "21–28 diciembre 2026",
    bookableUntil: "2026-12-20",
    days: 8,
    nights: 7,
    transport: "Crucero MSC Opera",
    board: "Paquete de bebidas Easy",
    departureInfo: "Salida en lunes desde La Romana (República Dominicana)",
    intro:
      "Una Navidad diferente navegando por el Caribe a bordo del MSC Opera. Embarque en La Romana y siete noches entre islas: Isla Catalina, la bahía de Samaná, Virgin Gorda, Saint Kitts y Sint Maarten.",
    route: ["La Romana", "Isla Catalina", "Bahía de Samaná", "Virgin Gorda", "Basseterre", "Philipsburg"],
    included: [
      "7 noches de crucero en camarote interior Bella",
      "Tasas portuarias",
      "Cuota de servicio de hotel obligatoria",
      "Paquete de bebidas Easy",
    ],
    priceFrom: 980,
    priceIsFrom: false,
    priceNote: "por persona en camarote interior Bella, ocupación doble",
    notes: [
      "En camarotes de ocupación múltiple, la selección de bebidas se aplica a todos los ocupantes.",
      "Consulta disponibilidad, precio y condiciones de vuelos y traslados en avión o autobús, así como ofertas compatibles.",
      "Tarifa sujeta a disponibilidad. Seguro de viaje aparte.",
    ],
    image: "/images/por-libre/antillas-islote.webp",
    imageCredit: "Golden Pearvilla",
    gallery: [
      { src: "/images/por-libre/antillas/bahia-veleros.webp", alt: "Bahía del Caribe con veleros fondeados al atardecer", width: 1600, height: 1200, credit: "Rick Jamison" },
      { src: "/images/por-libre/antillas/atardecer.webp", alt: "Atardecer en una playa tropical de arena dorada", width: 1600, height: 1064, credit: "Sean Oulashin" },
    ],
  },
  {
    slug: "zanzibar",
    destination: "Zanzíbar",
    subtitle: "Iberostar Selection Zanzibar 5*",
    tag: "Escapada de primavera",
    season: "Marzo y abril 2027",
    bookableUntil: "2027-04-30",
    days: 9,
    nights: 7,
    transport: "Qatar Airways desde Madrid",
    board: "Todo incluido",
    departureInfo: "Salidas garantizadas desde Madrid: lunes, viernes y domingos",
    intro:
      "Playas de arena blanca y aguas turquesa en el océano Índico, con siete noches en un resort de 5 estrellas en régimen de todo incluido. Vuelos desde Madrid, traslados y seguro de viaje ya resueltos.",
    included: [
      "Vuelos desde Madrid con Qatar Airways y tasas de aeropuerto",
      "7 noches en el Iberostar Selection Zanzibar 5* en régimen de todo incluido",
      "Traslados",
      "Seguro de viaje",
    ],
    priceFrom: 1950,
    priceNote: "por persona en habitación doble",
    notes: [
      "Precio desde por persona en habitación doble, para determinadas salidas.",
      "Tarifa dinámica, sujeta a cambios y disponibilidad.",
    ],
    image: "/images/por-libre/zanzibar-playa.webp",
    imageCredit: "Mulberry Digital",
    gallery: [
      { src: "/images/por-libre/zanzibar/ngalawa.webp", alt: "Pescadores con una barca de vela tradicional en la orilla", width: 1600, height: 1064, credit: "Crispin Jones" },
      { src: "/images/por-libre/zanzibar/hamaca.webp", alt: "Hamaca entre palmeras frente al mar turquesa", width: 1600, height: 1066, credit: "Danai Tsoutreli" },
      { src: "/images/por-libre/zanzibar/playa-barcas.webp", alt: "Playa con sombrillas de paja y barcas de pescadores en el agua", width: 1200, height: 1600, credit: "Olga Budko" },
    ],
  },
  {
    slug: "azores",
    destination: "Azores",
    image: "/images/por-libre/azores-sete-cidades.webp",
    imageCredit: "Martin Munk",
    gallery: [
      { src: "/images/por-libre/azores/islote-vila-franca.webp", alt: "Islote de Vila Franca do Campo, un cráter volcánico en el mar", width: 1600, height: 1200, credit: "Fernando Strabuli" },
      { src: "/images/por-libre/azores/faro-arnel.webp", alt: "Faro de Arnel sobre los acantilados verdes de Nordeste", width: 1600, height: 1066, credit: "Damir Babacic" },
      { src: "/images/por-libre/azores/costa-volcanica.webp", alt: "Costa volcánica de Azores con prados verdes junto al mar", width: 1600, height: 1066, credit: "Damir Babacic" },
    ],
    subtitle: "São Miguel, Portugal",
    tag: "Viaje por libre",
    season: "Enero–junio 2027",
    bookableUntil: "2027-06-30",
    days: 8,
    nights: 7,
    transport: "TAP vía Lisboa",
    airports: ["Barcelona", "Bilbao", "Madrid", "Málaga", "Sevilla", "Valencia"],
    intro:
      "Lagos volcánicos, cascadas y naturaleza en estado puro en la isla de São Miguel. Tú eliges las fechas y el hotel; nosotros nos ocupamos de vuelos, alojamiento y traslados.",
    included: [
      "Vuelos y tasas",
      "Maleta facturada de 23 kg",
      "7 noches de hotel",
      "Traslados aeropuerto–hotel–aeropuerto",
      "Seguro de viaje",
    ],
    hotels: [
      { name: "The Lince Azores 4*", board: "AD", prices: { Barcelona: 699, Bilbao: 759, Madrid: 679, Málaga: 619, Sevilla: 669, Valencia: 729 } },
      { name: "MS Vila Nova 3*", board: "SA", prices: { Barcelona: 519, Bilbao: 559, Madrid: 479, Málaga: 559, Sevilla: 549, Valencia: 549 } },
      { name: "Canadiano Urban Nature 3*", board: "AD", prices: { Barcelona: 549, Bilbao: 609, Madrid: 529, Málaga: 609, Sevilla: 589, Valencia: 579 } },
      { name: "Solar do Conde Garden 3*", board: "SA", prices: { Barcelona: 469, Bilbao: 519, Madrid: 439, Málaga: 519, Sevilla: 499, Valencia: 499 } },
      { name: "Acorsonho Apt. Turísticos 4*", board: "SA", prices: { Barcelona: 519, Bilbao: 569, Madrid: 489, Málaga: 569, Sevilla: 559, Valencia: 549 } },
      { name: "VIP Executive Azores 4*", board: "SA", prices: { Barcelona: 549, Bilbao: 589, Madrid: 509, Málaga: 599, Sevilla: 579, Valencia: 579 } },
      { name: "VIP Executive Ponta Delgada 4*", board: "AD", prices: { Barcelona: 549, Bilbao: 599, Madrid: 519, Málaga: 599, Sevilla: 589, Valencia: 579 } },
      { name: "Neat Avenida 3*", board: "SA", prices: { Barcelona: 559, Bilbao: 609, Madrid: 529, Málaga: 629, Sevilla: 599, Valencia: 599 } },
      { name: "Vale do Navio 4*", board: "AD", prices: { Barcelona: 579, Bilbao: 619, Madrid: 549, Málaga: 629, Sevilla: 609, Valencia: 609 } },
    ],
  },
  {
    slug: "madeira",
    destination: "Madeira",
    image: "/images/por-libre/madeira-valle.webp",
    imageCredit: "Graphic Node",
    gallery: [
      { src: "/images/por-libre/madeira/pueblo-flores.webp", alt: "Pueblo de Madeira entre montañas verdes y flores", width: 1067, height: 1600, credit: "Barbora Dostálová" },
      { src: "/images/por-libre/madeira/buganvillas.webp", alt: "Casas blancas de Madeira con buganvillas en primer plano", width: 1067, height: 1600, credit: "Barbora Dostálová" },
      { src: "/images/por-libre/madeira/funchal.webp", alt: "Funchal vista desde el mar", width: 1066, height: 1600, credit: "Rumman Amin" },
    ],
    subtitle: "Portugal",
    tag: "Viaje por libre",
    season: "Enero–junio 2027",
    bookableUntil: "2027-06-30",
    days: 8,
    nights: 7,
    transport: "TAP vía Lisboa",
    airports: ["Barcelona", "Bilbao", "Málaga", "Sevilla", "Valencia"],
    intro:
      "Montañas sobre el mar, senderos entre nubes y el encanto de Funchal. Un viaje por libre con todo lo importante resuelto: vuelos, hotel y traslados.",
    included: [
      "Vuelos y tasas aeroportuarias",
      "Maleta facturada de 23 kg",
      "7 noches en hotel de 3 o 4 estrellas",
      "Traslados aeropuerto–hotel–aeropuerto",
      "Seguro de viaje",
    ],
    hotels: [
      { name: "Dorisol Estrelicia 3*", board: "AD", prices: { Barcelona: 589, Bilbao: 639, Málaga: 629, Sevilla: 629, Valencia: 619 } },
      { name: "Santa Cruz Village 4*", board: "AD", prices: { Barcelona: 659, Bilbao: 709, Málaga: 719, Sevilla: 739, Valencia: 739 } },
      { name: "Allegro Madeira – Adults Only 4*", board: "AD", prices: { Barcelona: 799, Bilbao: 839, Málaga: 849, Sevilla: 859, Valencia: 829 } },
      { name: "Muthu Raga Madeira 4*", board: "SA", prices: { Barcelona: 559, Bilbao: 599, Málaga: 609, Sevilla: 839, Valencia: 839 } },
      { name: "Hotel do Campo 4*", board: "AD", prices: { Barcelona: 799, Bilbao: 849, Málaga: 849, Sevilla: 839, Valencia: 829 } },
      { name: "Garajau Madeira 3*", board: "SA", prices: { Barcelona: 499, Bilbao: 559, Málaga: 559, Sevilla: 569, Valencia: 539 } },
      { name: "The Editory Garden Carmo Funchal 3*", board: "SA", prices: { Barcelona: 649, Bilbao: 709, Málaga: 719, Sevilla: 699, Valencia: 699 } },
    ],
  },
  {
    slug: "cabo-verde",
    destination: "Cabo Verde",
    image: "/images/por-libre/cabo-verde-barcas.webp",
    imageCredit: "Florian K",
    gallery: [
      { src: "/images/por-libre/cabo-verde/paseo-palmeras.webp", alt: "Paseo con palmeras y puestos de colores junto a la playa", width: 1600, height: 1064, credit: "Florian K" },
      { src: "/images/por-libre/cabo-verde/costa.webp", alt: "Costa escarpada de Cabo Verde frente al Atlántico", width: 1600, height: 1067, credit: "Dominique Josse" },
      { src: "/images/por-libre/cabo-verde/calle.webp", alt: "Calle con casas de colores, palmeras y un taxi", width: 1200, height: 1600, credit: "Martin Widenka" },
      { src: "/images/por-libre/cabo-verde/playa-palmera.webp", alt: "Playa de arena blanca con palmeras y mar turquesa", width: 1200, height: 1600, credit: "Victor Svistunov" },
    ],
    subtitle: "Playas del Atlántico",
    tag: "Viaje por libre",
    season: "Enero–junio 2027",
    bookableUntil: "2027-06-30",
    days: 8,
    nights: 7,
    transport: "TAP vía Lisboa",
    airports: ["Barcelona", "Bilbao", "Madrid", "Málaga", "Sevilla", "Valencia"],
    intro:
      "Sol, aguas turquesa y ritmo isleño frente al Atlántico. Elige entre hoteles de 3 a 5 estrellas y te organizamos vuelos, alojamiento y traslados.",
    included: [
      "Vuelos, tasas aeroportuarias y TSA",
      "Maleta facturada de 23 kg",
      "7 noches en hotel de 3 a 5 estrellas",
      "Traslados aeropuerto–hotel–aeropuerto",
      "Seguro de viaje",
    ],
    hotels: [
      { name: "Hotel Porto Antigo 3*", board: "SA", prices: { Barcelona: 589, Bilbao: 649, Madrid: 589, Málaga: 639, Sevilla: 639, Valencia: 799 } },
      { name: "Hotel Da Luz 3*", board: "AD", prices: { Barcelona: 699, Bilbao: 749, Madrid: 699, Málaga: 749, Sevilla: 749, Valencia: 899 } },
      { name: "Hotel LIVVO Budha Beach 4*", board: "AD", prices: { Barcelona: 779, Bilbao: 799, Madrid: 779, Málaga: 799, Sevilla: 799, Valencia: 979 } },
      { name: "Oasis Salinas Sea 5*", board: "AD", prices: { Barcelona: 919, Bilbao: 969, Madrid: 929, Málaga: 969, Sevilla: 969, Valencia: 1129 } },
      { name: "Ouril Pontao Hotel 3*", board: "AD", prices: { Barcelona: 699, Bilbao: 749, Madrid: 699, Málaga: 749, Sevilla: 749, Valencia: 899 } },
      { name: "Hotel Dunas de Sal 4*", board: "AD", prices: { Barcelona: 749, Bilbao: 829, Madrid: 749, Málaga: 829, Sevilla: 829, Valencia: 959 } },
      { name: "Hotel Morabeza 4*", board: "AD", prices: { Barcelona: 949, Bilbao: 999, Madrid: 949, Málaga: 999, Sevilla: 999, Valencia: 1159 } },
      { name: "Murdeira Village Resort 3*", board: "AD", prices: { Barcelona: 749, Bilbao: 799, Madrid: 749, Málaga: 799, Sevilla: 799, Valencia: 959 } },
    ],
  },
];

/** Precio más bajo ("desde"): el mínimo de la tabla de hoteles, o el precio fijo del cartel. */
export function lowestPrice(pkg: TravelPackage, airport?: Airport): number {
  if (!pkg.hotels) return pkg.priceFrom ?? 0;
  const values = pkg.hotels.flatMap((hotel) =>
    airport ? [hotel.prices[airport]] : Object.values(hotel.prices),
  );
  return Math.min(...values.filter((value): value is number => typeof value === "number"));
}

export function isExpiredPackage(pkg: TravelPackage, today = todayInSpain()): boolean {
  return pkg.bookableUntil < today;
}

/** Escapadas que aún se pueden reservar, de la que antes caduca a la que más dura. */
export function getAvailablePackages(): TravelPackage[] {
  const today = todayInSpain();
  return packages
    .filter((pkg) => !isExpiredPackage(pkg, today))
    .sort((a, b) => a.bookableUntil.localeCompare(b.bookableUntil));
}

export function getPackage(slug: string): TravelPackage | undefined {
  return packages.find((pkg) => pkg.slug === slug);
}

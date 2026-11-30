/**
 * Datos centrales de la agencia.
 * Más adelante los viajes vendrán de Firebase; mientras tanto viven aquí
 * para que toda la web lea de un único sitio.
 */

export type SocialNetwork = "instagram" | "facebook" | "tiktok";

export type Trip = {
  /** Se mantiene igual que en la web actual para no perder posicionamiento en Google. */
  slug: string;
  destination: string;
  title: string;
  /** Línea corta bajo el destino en las tarjetas. */
  subtitle: string;
  /**
   * Foto de portada del viaje, dentro de /public. Ej: "/images/viajes/bali.webp".
   * Mientras no exista, la tarjeta muestra un hueco con el nombre del destino.
   */
  image?: string;
  /** Formato ISO: AAAA-MM-DD */
  startDate: string;
  endDate: string;
};

export type NavItem = {
  label: string;
  href: string;
};

export const site = {
  name: "Ullassa Travel",
  url: "https://ullassatravel.com",
  description:
    "Viajes de autor transformadores y únicos en grupos reducidos. Desconecta, crece y vive.",
  claim: "Viajes diseñados para detener el tiempo.",
  founder: "Eva G.",
  contact: {
    email: "hola@ullassatravel.com",
    phone: "+34 623 00 13 30",
    phoneHref: "tel:+34623001330",
    whatsapp:
      "https://api.whatsapp.com/message/ZCIR5CSKM2JCO1?autoload=1&app_absent=0",
  },
  social: [
    { network: "instagram", label: "Instagram", href: "https://www.instagram.com/ullassa.travel/" },
    { network: "facebook", label: "Facebook", href: "https://www.facebook.com/ullassatravel" },
    { network: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@ullassa.travel" },
  ] satisfies { network: SocialNetwork; label: string; href: string }[],
  developer: {
    name: "Pablo Romero Cruz",
    url: "https://www.linkedin.com/in/pablo-romero-cruz-708b95419",
  },
} as const;

/** Ordenados por fecha de salida. */
export const trips: Trip[] = [
  {
    slug: "patagonia",
    destination: "Patagonia",
    title: "Patagonia 2027: Chile y Argentina",
    subtitle: "Chile y Argentina",
    image: "/images/viajes/patagonia.webp",
    startDate: "2027-03-17",
    endDate: "2027-04-02",
  },
  {
    slug: "bali",
    destination: "Bali",
    title: "Bali 2027 con Eva G.",
    subtitle: "Con Eva G.",
    image: "/images/viajes/bali.webp",
    startDate: "2027-05-15",
    endDate: "2027-05-27",
  },
  {
    slug: "peru-trekking-salkantay",
    destination: "Perú",
    title: "Perú 2027: Valle Sagrado y Trekking Salkantay",
    subtitle: "Valle Sagrado y Trekking Salkantay",
    image: "/images/viajes/peru-trekking-salkantay.webp",
    startDate: "2027-06-24",
    endDate: "2027-07-06",
  },
  {
    slug: "mexico",
    destination: "México",
    title: "México 2027: Fiesta de Muertos",
    subtitle: "Fiesta de Muertos",
    image: "/images/viajes/mexico.webp",
    startDate: "2027-10-22",
    endDate: "2027-11-04",
  },
];

/** Enlaces del menú principal (además de "Viajes de autor", que tiene desplegable). */
export const mainNav: NavItem[] = [
  { label: "Viajes a medida", href: "/viajes-a-medida" },
  { label: "Sobre mí", href: "/sobre-mi" },
];

export const legalNav: NavItem[] = [
  { label: "Aviso legal", href: "/aviso-legal" },
  { label: "Privacidad", href: "/politica-de-privacidad" },
  { label: "Cookies", href: "/politica-de-cookies" },
  { label: "Condiciones", href: "/terminos-y-condiciones" },
];

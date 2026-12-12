/**
 * Datos centrales de la agencia.
 * Más adelante los viajes vendrán de Firebase; mientras tanto viven aquí
 * para que toda la web lea de un único sitio.
 */

export type SocialNetwork = "instagram" | "facebook" | "tiktok";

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
  /** Datos legales del titular (aparecen en el aviso legal y la política de privacidad). */
  legal: {
    owner: "Eva María García Jiménez",
    tradeName: "Ullassa Travel",
    nif: "77329969J",
    address: "Calle Mijas, 5, 23005 Jaén (España)",
    license: "C.I.AN. 23.8114-2",
    privacyEmail: "lopd@ullassatravel.com",
    updatedAt: "30 de noviembre de 2026",
  },
  developer: {
    name: "Pablo Romero Cruz",
    url: "https://www.linkedin.com/in/pablo-romero-cruz-708b95419",
  },
} as const;

/** Enlaces del menú principal (además de "Viajes de autor", que tiene desplegable). */
export const mainNav: NavItem[] = [
  { label: "Escapadas", href: "/viajes-por-libre" },
  { label: "Viajes a medida", href: "/viajes-a-medida" },
  { label: "Sobre mí", href: "/sobre-mi" },
];

export const legalNav: NavItem[] = [
  { label: "Aviso legal", href: "/aviso-legal" },
  { label: "Privacidad", href: "/politica-de-privacidad" },
  { label: "Cookies", href: "/politica-de-cookies" },
  { label: "Condiciones generales", href: "/condiciones-generales" },
];

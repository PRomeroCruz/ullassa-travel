/**
 * Contenido de la portada. Los textos salen de la web actual de Ullassa Travel.
 */

export type Principle = {
  title: string;
  text: string;
};

export const principles: Principle[] = [
  {
    title: "Grupos reducidos",
    text: "Formas parte del grupo, no eres un número. Viajamos pocos para poder vivir cada lugar de cerca.",
  },
  {
    title: "Sin intermediarios",
    text: "Trabajo directamente con agencias y guías locales, con contacto real con la cultura del destino.",
  },
  {
    title: "Sin prisas",
    text: "Itinerarios flexibles que dejan sitio a lo imprevisto: un café sin planear o una pausa para mirar.",
  },
  {
    title: "Acompaño, no dirijo",
    text: "Me ocupo de los detalles y de cualquier imprevisto con calma, para que tú solo pienses en disfrutar.",
  },
];

export type Faq = {
  question: string;
  answer: string;
};

export const faqs: Faq[] = [
  {
    question: "¿Puedo apuntarme a un viaje en grupo si viajo sol@?",
    answer:
      "Claro que sí. La gran mayoría de nuestros viajeros se apuntan solos, y en pocos días el grupo se convierte en una experiencia compartida.",
  },
  {
    question: "¿En qué se diferencia un viaje de autor de un paquete turístico tradicional?",
    answer:
      "Viajamos en grupos reducidos, lejos del turismo masivo, con rutas flexibles y tiempo para disfrutar. Trabajamos directamente con guías locales, sin intermediarios. Aquí no viajas con prisas: viajas para sentir el destino.",
  },
  {
    question: "¿Es necesario tener una gran preparación física o experiencia previa?",
    answer:
      "No. Nuestros viajes consisten en disfrutar del camino, no en batir récords. Si algún trekking pide una forma física concreta, lo explicamos en la página de ese viaje.",
  },
  {
    question: "¿Qué significa exactamente viajar con el estilo Ullassa?",
    answer:
      "Ullassa es el arte de contemplar la naturaleza sin juzgarla: conectar de verdad con el entorno. Cada viaje es un tiempo para desconectar de la rutina y reconectar contigo.",
  },
  {
    question: "¿Y si quiero viajar solo con mi pareja, familia o grupo de amigos?",
    answer:
      "Para eso están los viajes a medida: diseñamos un itinerario totalmente personalizado para tu grupo, cuidando cada detalle.",
  },
];

export type Partner = {
  name: string;
  logo: string;
  description: string;
  /** Enlace de afiliado. Si falta, el logo se muestra sin enlace. */
  href?: string;
  width: number;
  height: number;
};

export const partners: Partner[] = [
  {
    name: "IATI Seguros",
    logo: "/images/colaboradores/iati.png",
    description: "Seguro de viaje",
    href: "https://www.iatiseguros.com/?r=20811290321816",
    width: 376,
    height: 174,
  },
  {
    name: "Holafly",
    logo: "/images/colaboradores/holafly.png",
    description: "eSIM con descuento para viajeros de Ullassa",
    href: "https://esim.holafly.com/es/?ref=mjfkotq&discount=ullassa%20travel%20planner&utm_source=ullassa%20travel%20planner_&utm_medium=affiliation&utm_campaign=",
    width: 495,
    height: 133,
  },
  {
    name: "Heymondo",
    logo: "/images/colaboradores/heymondo.png",
    description: "Seguro de viaje",
    // Pide a Eva su enlace de afiliado de Heymondo y ponlo aquí
    width: 584,
    height: 120,
  },
];

export const customDestinations = [
  { name: "Marruecos", image: "/images/a-medida/marruecos.webp", width: 1400, height: 934 },
  { name: "Japón", image: "/images/a-medida/japon.webp", width: 934, height: 1400 },
  { name: "Costa Rica", image: "/images/a-medida/costa-rica.webp", width: 933, height: 1400 },
];

/** Cómo apuntarse a un viaje en grupo, tal como lo explica Eva. Es un proceso en orden. */
export const signupSteps = [
  { title: "Formulario", text: "Lo rellenas aquí mismo. No es una reserva." },
  { title: "Charla con Eva", text: "Os conocéis y le cuentas qué buscas." },
  { title: "Si encaja", text: "Eva te explica los pasos de reserva por escrito." },
];

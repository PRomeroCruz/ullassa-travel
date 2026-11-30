import type { Metadata } from "next";
import Image from "next/image";
import ContactForm from "@/components/forms/ContactForm";
import SocialIcon from "@/components/icons/SocialIcon";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ButtonLink from "@/components/ui/ButtonLink";
import { customDestinations } from "@/data/home";
import { site } from "@/data/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Viajes a medida",
  description:
    "Diseñamos un itinerario 100 % personalizado para ti, tu pareja, tu familia o tu grupo de amigos, cuidando cada detalle. Cuéntanos tu idea.",
  alternates: { canonical: "/viajes-a-medida" },
};

const audiences = [
  { title: "En pareja", text: "Un viaje pensado para dos, a vuestro ritmo." },
  { title: "En familia", text: "Itinerarios que funcionan para pequeños y mayores." },
  { title: "Con amigos", text: "Vuestro grupo, vuestras fechas y vuestro plan." },
  { title: "Grupos privados", text: "Asociaciones, equipos o celebraciones especiales." },
];

const steps = [
  {
    title: "Cuéntanos tu idea",
    text: "Destino, fechas, ritmo y lo que os apetece vivir. Aunque solo tengas una intuición, nos sirve para empezar.",
  },
  {
    title: "Diseñamos tu ruta",
    text: "Preparamos una propuesta a vuestra medida, trabajando directamente con guías y agencias locales.",
  },
  {
    title: "La ajustamos juntos",
    text: "Revisamos la propuesta contigo y la cambiamos hasta que sea exactamente vuestro viaje.",
  },
  {
    title: "Viajas tranquilo",
    text: "Te acompañamos antes y durante el viaje para que solo tengas que pensar en disfrutar.",
  },
];

export default function CustomTripsPage() {
  return (
    <>
      <section className={styles.hero}>
        <Image
          src="/images/a-medida/avion-nubes.webp"
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} />
        <div className={`container ${styles.heroContent}`}>
          <Breadcrumbs light items={[{ label: "Inicio", href: "/" }, { label: "Viajes a medida" }]} />
          <h1 className={styles.heroTitle}>Tu viaje, diseñado solo para ti</h1>
          <p className={styles.heroLead}>
            Un itinerario 100 % personalizado para ti, tu pareja, tu familia o tu grupo de amigos,
            cuidando cada detalle.
          </p>
          <div className={styles.heroActions}>
            <ButtonLink href="#solicitud" variant="light">
              Cuéntanos tu idea
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="para-quien">
        <div className="container">
          <h2 id="para-quien" className={styles.title}>
            Para quién
          </h2>
          <ul className={styles.audiences}>
            {audiences.map((item) => (
              <li key={item.title} className={styles.audience}>
                <h3 className={styles.audienceTitle}>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${styles.section} ${styles.stepsSection}`} aria-labelledby="como-funciona">
        <div className="container">
          <h2 id="como-funciona" className={styles.title}>
            Cómo funciona
          </h2>
          {/* Es un proceso en orden: aquí sí tiene sentido numerar */}
          <ol className={styles.steps}>
            {steps.map((step, index) => (
              <li key={step.title} className={styles.step}>
                <span className={styles.stepNumber} aria-hidden="true">
                  {index + 1}
                </span>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="inspiracion">
        <div className="container">
          <h2 id="inspiracion" className={styles.title}>
            Cualquier destino, a tu manera
          </h2>
          <ul className={styles.inspiration}>
            {customDestinations.map((place) => (
              <li key={place.name} className={styles.place}>
                <Image
                  src={place.image}
                  alt={place.name}
                  fill
                  sizes="(min-width: 48rem) 33vw, 90vw"
                  className={styles.placeImage}
                />
                <span className={styles.placeName}>{place.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="solicitud" className={`${styles.section} ${styles.formSection}`} aria-labelledby="solicitud-titulo">
        <div className={`container ${styles.formLayout}`}>
          <div>
            <h2 id="solicitud-titulo" className={styles.title}>
              Empecemos a darle forma
            </h2>
            <p className={styles.formLead}>
              Rellena el formulario y te responderemos personalmente. Si lo prefieres, escríbenos
              directamente.
            </p>
            <ul className={styles.direct}>
              <li>
                <a href={site.contact.whatsapp} target="_blank" rel="noopener noreferrer">
                  <SocialIcon name="whatsapp" className={styles.directIcon} />
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${site.contact.email}`}>
                  <SocialIcon name="mail" className={styles.directIcon} />
                  {site.contact.email}
                </a>
              </li>
              <li>
                <a href={site.contact.phoneHref}>
                  <SocialIcon name="phone" className={styles.directIcon} />
                  {site.contact.phone}
                </a>
              </li>
            </ul>
          </div>
          <div className={styles.formCard}>
            <ContactForm kind="medida" />
          </div>
        </div>
      </section>
    </>
  );
}

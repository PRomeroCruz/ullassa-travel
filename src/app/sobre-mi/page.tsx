import type { Metadata } from "next";
import Image from "next/image";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ButtonLink from "@/components/ui/ButtonLink";
import { principles } from "@/data/home";
import { getUpcomingTrips } from "@/data/trips";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Sobre mí",
  description:
    "Soy Eva G., travel planner con más de 15 años en el turismo. Diseño viajes de autor en grupos reducidos, sin intermediarios y sin prisas.",
  alternates: { canonical: "/sobre-mi" },
};



/** Cifras: las dos últimas salen de los viajes programados, así se actualizan solas. */
function getFacts() {
  const trips = getUpcomingTrips();
  const largestGroup = Math.max(0, ...trips.map((trip) => trip.groupMax ?? 0));
  return [
    { value: "+15", label: "años trabajando en el turismo" },
    { value: "2022", label: "el año en que empezó a nacer Ullassa" },
    ...(largestGroup ? [{ value: String(largestGroup), label: "viajeros por grupo, como máximo" }] : []),
    { value: String(trips.length), label: "viajes en grupo programados" },
  ];
}

/** La primera foto (vertical) ocupa dos filas; las otras dos, apaisadas, van a su derecha. */
const photos = [
  { src: "/images/eva/eva-peru.webp", alt: "Eva con los brazos abiertos en Sacsayhuamán, Perú", sizes: "(min-width: 48rem) 40vw, 90vw", position: "center" },
  { src: "/images/eva/eva-mirador.webp", alt: "Eva sonriendo en un mirador", sizes: "(min-width: 48rem) 55vw, 90vw", position: "center 30%" },
  { src: "/images/grupos/grupo-desierto.webp", alt: "Uno de los grupos de Ullassa celebrando en las dunas del desierto", sizes: "(min-width: 48rem) 55vw, 90vw", position: "center 60%" },
];

export default function AboutPage() {
  return (
    <>
      <section className={styles.header}>
        <div className={`container ${styles.headerInner}`}>
          <div>
            <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Sobre mí" }]} />
            <h1 className={styles.title}>
              Detrás de cada viaje en grupo hay una historia: la tuya.
            </h1>
            <p className={styles.lead}>
              Soy Eva, la travel planner detrás de Ullassa Travel. Diseño viajes para vivirlos, no
              para tachar lugares de una lista.
            </p>
          </div>
          <figure className={styles.portrait}>
            <Image
              src="/images/eva/eva-valle-sagrado.webp"
              alt="Eva bajo un arco de flores en el Valle Sagrado, Perú"
              fill
              sizes="(min-width: 64rem) 34vw, 90vw"
              loading="eager"
              className={styles.portraitImage}
            />
          </figure>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="historia">
        <div className={`container ${styles.story}`}>
          <h2 id="historia" className={styles.sectionTitle}>
            Conóceme un poco antes de viajar conmigo
          </h2>
          <div className={styles.storyText}>
            <p>
              Llevo más de 15 años en el turismo. Trabajé en agencias de viajes y en oficinas de
              información turística, y durante todo ese tiempo me frustraba lo mismo: los viajes
              tradicionales están llenos de intermediarios, y cuando surge un problema es muy
              difícil resolverlo.
            </p>
            <p>
              Cuando cerró la agencia en la que trabajaba, decidí cambiar de rumbo. Quería vivir los
              viajes, no solo venderlos: crear experiencias lentas, en grupos pequeños y con
              contacto real con la cultura y la naturaleza de cada lugar. En 2022 la idea empezó a
              tomar forma, y así nació Ullassa.
            </p>
            <p>
              Hoy trabajo directamente con agencias y guías locales, combino los lugares imprescindibles
              con senderos y rincones menos conocidos, y dejo que sea el grupo quien marque el ritmo.
            </p>
          </div>
        </div>

        <div className={`container ${styles.photos}`}>
          {photos.map((photo) => (
            <figure key={photo.src} className={styles.photo}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={photo.sizes}
                className={styles.photoImage}
                style={{ objectPosition: photo.position }}
              />
            </figure>
          ))}
        </div>
      </section>

      <section className={styles.factsSection} aria-label="Ullassa en cifras">
        <div className="container">
          <dl className={styles.facts}>
            {getFacts().map((fact) => (
              <div key={fact.label} className={styles.fact}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="como-viajo">
        <div className="container">
          <h2 id="como-viajo" className={styles.sectionTitle}>
            Así son los viajes que diseño
          </h2>
          <ul className={styles.principles}>
            {principles.map((item) => (
              <li key={item.title} className={styles.principle}>
                <h3 className={styles.principleTitle}>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${styles.section} ${styles.role}`} aria-labelledby="coordinador">
        <div className={`container ${styles.roleInner}`}>
          <h2 id="coordinador" className={styles.sectionTitle}>
            ¿Cuál es el papel de un coordinador?
          </h2>
          <div>
            <p className={styles.roleQuote}>Acompaña, no dirige.</p>
            <p className={styles.roleText}>
              El coordinador está para que tú no tengas que preocuparte de nada: se ocupa de los
              detalles, resuelve los imprevistos con calma y cuida del grupo, pero deja espacio para
              que cada persona viva el viaje a su manera.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className={`container ${styles.ctaInner}`}>
          <h2 className={styles.ctaTitle}>¿Viajamos juntos?</h2>
          <div className={styles.ctaActions}>
            <ButtonLink href="/viajes-de-autor" variant="light">
              Ver próximas salidas
            </ButtonLink>
            <ButtonLink href="/contacto" variant="outlineLight">
              Escribirme
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}

import Image from "next/image";
import type { ReactNode } from "react";
import styles from "./PageHero.module.css";

type PageHeroProps = {
  /** Foto de fondo. Sin foto, se usa el azul de la marca. */
  image?: string;
  imagePosition?: string;
  /** "tall" para cabeceras grandes con foto; "compact" para las de color liso. */
  size?: "tall" | "compact";
  /** Deja hueco abajo para la barra de datos clave (FactsBar) que se monta encima. */
  withFacts?: boolean;
  children: ReactNode;
};

/**
 * Cabecera común de las fichas (viajes, por libre, a medida):
 * foto con acercamiento lento, degradado para leer el texto y contenido abajo.
 */
export default function PageHero({
  image,
  imagePosition,
  size = "tall",
  withFacts = false,
  children,
}: PageHeroProps) {
  const className = [
    styles.hero,
    image ? styles.withImage : styles.plain,
    size === "compact" ? styles.compact : "",
    withFacts ? styles.withFacts : "",
  ].join(" ");

  return (
    <section className={className}>
      {image && (
        <>
          <Image
            src={image}
            alt=""
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            className={styles.image}
            style={{ objectPosition: imagePosition }}
          />
          <div className={styles.overlay} />
        </>
      )}
      <div className={`container ${styles.content}`}>{children}</div>
    </section>
  );
}

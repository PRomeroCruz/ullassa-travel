import Image from "next/image";
import { site } from "@/data/site";
import styles from "./Community.module.css";

/** Fotos de grupos reales y la voz de un viajero. */
export default function Community() {
  const instagram = site.social.find((item) => item.network === "instagram");

  return (
    <section className={styles.section} aria-labelledby="comunidad-titulo">
      <div className={`container ${styles.inner}`}>
        <div className={styles.head}>
          <h2 id="comunidad-titulo" className={styles.title}>
            Llegas con desconocidos, vuelves con amigos.
          </h2>
          <p className={styles.lead}>
            La mayoría de nuestros viajeros se apuntan solos. Lo que se llevan, además de los
            paisajes, es el grupo.
          </p>
        </div>

        <div className={styles.gallery}>
          <figure className={styles.wide}>
            <Image
              src="/images/grupos/grupo-desierto.webp"
              alt="Grupo de viajeros de Ullassa saltando de alegría en las dunas del desierto al atardecer"
              width={768}
              height={536}
              sizes="(min-width: 64rem) 55vw, 100vw"
              className={styles.image}
            />
          </figure>
          <figure className={styles.tall}>
            <Image
              src="/images/grupos/grupo-peru.webp"
              alt="Grupo de viajeros de Ullassa posando entre muros incas en Perú"
              width={700}
              height={900}
              sizes="(min-width: 64rem) 30vw, 60vw"
              className={styles.image}
            />
          </figure>

          <figure className={styles.testimonial}>
            <blockquote>
              <p>Las personas son las que hacen las experiencias únicas.</p>
            </blockquote>
            <figcaption>Carlos, viajero de Ullassa</figcaption>
          </figure>
        </div>

        {instagram && (
          <a href={instagram.href} target="_blank" rel="noopener noreferrer" className={styles.more}>
            Más opiniones y fotos de viajeros en Instagram
          </a>
        )}
      </div>
    </section>
  );
}

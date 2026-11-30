import Image from "next/image";
import { partners } from "@/data/home";
import styles from "./Partners.module.css";

/** Colaboradores recomendados: seguro de viaje y eSIM. */
export default function Partners() {
  return (
    <section className={styles.section} aria-labelledby="colaboradores-titulo">
      <div className={`container ${styles.inner}`}>
        <div>
          <h2 id="colaboradores-titulo" className={styles.title}>
            Viaja con tranquilidad
          </h2>
          <p className={styles.lead}>
            Los seguros y la eSIM que recomendamos a nuestros viajeros.
          </p>
        </div>

        <ul className={styles.list}>
          {partners.map((partner) => {
            const content = (
              <>
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  width={partner.width}
                  height={partner.height}
                  className={styles.logo}
                />
                <span className={styles.description}>{partner.description}</span>
              </>
            );

            return (
              <li key={partner.name}>
                {partner.href ? (
                  <a
                    href={partner.href}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className={styles.card}
                  >
                    {content}
                  </a>
                ) : (
                  <div className={styles.card}>{content}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

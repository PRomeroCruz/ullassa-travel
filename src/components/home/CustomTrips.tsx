import Image from "next/image";
import ButtonLink from "@/components/ui/ButtonLink";
import { customDestinations } from "@/data/home";
import styles from "./CustomTrips.module.css";

/** Viajes a medida: para parejas, familias o grupos privados, a cualquier destino. */
export default function CustomTrips() {
  return (
    <section className={styles.section} aria-labelledby="medida-titulo">
      <div className={`container ${styles.inner}`}>
        <div className={styles.text}>
          <h2 id="medida-titulo" className={styles.title}>
            ¿Prefieres viajar solo con los tuyos?
          </h2>
          <p className={styles.lead}>
            Diseñamos un itinerario 100 % personalizado para ti, tu pareja, tu familia o tu grupo de
            amigos, cuidando cada detalle. Cuéntanos tu idea y le damos forma juntos.
          </p>
          <div className={styles.actions}>
            <ButtonLink href="/viajes-a-medida" variant="light">
              Cuéntanos tu idea
            </ButtonLink>
          </div>
        </div>

        <ul className={styles.collage} aria-label="Algunos destinos a medida">
          {customDestinations.map((place) => (
            <li key={place.name} className={styles.photo}>
              <Image
                src={place.image}
                alt={place.name}
                width={place.width}
                height={place.height}
                sizes="(min-width: 64rem) 22vw, 45vw"
                className={styles.image}
              />
              <span className={styles.label}>{place.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

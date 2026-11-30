import Image from "next/image";
import Link from "next/link";
import ButtonLink from "@/components/ui/ButtonLink";
import { trips } from "@/data/site";
import { formatDateRange } from "@/lib/format";
import styles from "./Hero.module.css";

export default function Hero() {
  const nextTrip = trips[0];

  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.text}>
          <h1 className={styles.title}>
            Viajes de autor transformadores y únicos en grupos reducidos.
          </h1>
          <p className={styles.lead}>
            Desconecta, crece y vive. Únete a una de nuestras salidas en grupo o pídenos un viaje
            diseñado solo para ti.
          </p>
          <div className={styles.actions}>
            <ButtonLink href="#proximas-salidas">Ver próximas salidas</ButtonLink>
            <ButtonLink href="/viajes-a-medida" variant="secondary">
              Diseñar un viaje a medida
            </ButtonLink>
          </div>
        </div>

        <figure className={styles.media}>
          {/* Forma de arco: un sol que asoma, como en el logotipo */}
          <div className={styles.arch}>
            <Image
              src="/images/hero.webp"
              alt="Viajes de autor con Ullassa Travel"
              fill
              sizes="(min-width: 64rem) 38vw, 90vw"
              loading="eager"
              fetchPriority="high"
              className={styles.image}
            />
          </div>

          {nextTrip && (
            <figcaption className={styles.next}>
              <span className={styles.nextLabel}>Próxima salida</span>
              <Link href={`/viajes-de-autor/${nextTrip.slug}`} className={styles.nextLink}>
                <strong>{nextTrip.destination}</strong>
                <span>{formatDateRange(nextTrip.startDate, nextTrip.endDate)}</span>
              </Link>
            </figcaption>
          )}
        </figure>
      </div>
    </section>
  );
}

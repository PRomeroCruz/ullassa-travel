import Image from "next/image";
import Link from "next/link";
import { tripDates, type Trip } from "@/data/trips";
import { formatPrice } from "@/lib/format";
import styles from "./TripCard.module.css";

const SIZES_PORTRAIT = "(min-width: 64rem) 25vw, (min-width: 40rem) 45vw, 80vw";
const SIZES_LANDSCAPE = "(min-width: 40rem) 50vw, 90vw";

type TripCardProps = {
  trip: Trip;
  /** Nivel del título según dónde se use la tarjeta (h2 en el listado, h3 en la portada). */
  headingLevel?: "h2" | "h3";
  /** "landscape" para tarjetas anchas, como en el listado de viajes. */
  shape?: "portrait" | "landscape";
};

/** Tarjeta de viaje: se usa en la portada, en el listado y en "Otros viajes". */
export default function TripCard({ trip, headingLevel = "h3", shape = "portrait" }: TripCardProps) {
  const Heading = headingLevel;

  return (
    <article className={styles.card}>
      <p className={styles.when}>
        <time dateTime={trip.startDate}>{tripDates(trip)}</time>
      </p>

      <div className={`${styles.media} ${shape === "landscape" ? styles.landscape : ""}`}>
        {trip.image ? (
          <Image
            src={trip.image}
            alt=""
            fill
            sizes={shape === "landscape" ? SIZES_LANDSCAPE : SIZES_PORTRAIT}
            className={styles.image}
            style={{ objectPosition: trip.imagePosition }}
          />
        ) : (
          // Sin foto todavía: fondo de marca con el nombre del destino
          <span className={styles.placeholder} aria-hidden="true">
            {trip.destination}
          </span>
        )}
        {trip.category && trip.category !== "Viaje de autor" && (
          <span className={styles.badge}>{trip.category}</span>
        )}
      </div>

      <Heading className={styles.name}>
        <Link href={`/viajes-de-autor/${trip.slug}`} className={styles.link}>
          {trip.destination}
        </Link>
      </Heading>
      <p className={styles.subtitle}>{trip.subtitle}</p>
      <p className={styles.meta}>
        <span>{trip.days} días</span>
        <span className={styles.price}>
          {trip.departures && trip.departures.length > 1 && "desde "}
          {formatPrice(trip.price)}
        </span>
      </p>
    </article>
  );
}

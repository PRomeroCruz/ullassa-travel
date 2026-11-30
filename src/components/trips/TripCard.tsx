import Image from "next/image";
import Link from "next/link";
import type { Trip } from "@/data/site";
import { formatDateRange, tripLength } from "@/lib/format";
import styles from "./TripCard.module.css";

type TripCardProps = {
  trip: Trip;
};

/** Tarjeta de viaje: se usa en la portada y en el listado de viajes de autor. */
export default function TripCard({ trip }: TripCardProps) {
  const days = tripLength(trip.startDate, trip.endDate);

  return (
    <article className={styles.card}>
      <p className={styles.when}>
        <time dateTime={trip.startDate}>{formatDateRange(trip.startDate, trip.endDate)}</time>
      </p>

      <div className={styles.media}>
        {trip.image ? (
          <Image
            src={trip.image}
            alt=""
            fill
            sizes="(min-width: 64rem) 22vw, (min-width: 40rem) 45vw, 80vw"
            className={styles.image}
          />
        ) : (
          <span className={styles.placeholder} aria-hidden="true">
            {trip.destination}
          </span>
        )}
      </div>

      <h3 className={styles.name}>
        <Link href={`/viajes-de-autor/${trip.slug}`} className={styles.link}>
          {trip.destination}
        </Link>
      </h3>
      <p className={styles.subtitle}>{trip.subtitle}</p>
      <p className={styles.meta}>{days} días</p>
    </article>
  );
}

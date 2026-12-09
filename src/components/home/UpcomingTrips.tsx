import Link from "next/link";
import TripCard from "@/components/trips/TripCard";
import { getUpcomingTrips } from "@/data/trips";
import styles from "./UpcomingTrips.module.css";

export default function UpcomingTrips() {
  const trips = getUpcomingTrips();
  return (
    <section id="proximas-salidas" className={styles.section} aria-labelledby="salidas-titulo">
      <div className="container">
        <div className={styles.head}>
          <h2 id="salidas-titulo" className={styles.title}>
            Próximas salidas
          </h2>
          <p className={styles.intro}>
            Grupos reducidos, fechas cerradas y un itinerario pensado al detalle. Elige tu próximo
            viaje.
          </p>
          <Link href="/viajes-de-autor" className={styles.all}>
            Ver todos los viajes
          </Link>
        </div>

        {/* Lista ordenada: las salidas van en orden cronológico */}
        <ol className={styles.timeline}>
          {trips.map((trip) => (
            <li key={trip.slug} className={styles.item}>
              <TripCard trip={trip} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

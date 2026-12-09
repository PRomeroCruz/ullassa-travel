import type { Metadata } from "next";
import TripCard from "@/components/trips/TripCard";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ButtonLink from "@/components/ui/ButtonLink";
import { getUpcomingTrips } from "@/data/trips";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Viajes de autor y circuitos en grupo",
  description: `Próximas salidas en grupo a ${getUpcomingTrips().map((trip) => trip.destination).join(", ")}. Fechas cerradas, itinerarios pensados al detalle y acompañamiento durante todo el viaje.`,
  alternates: { canonical: "/viajes-de-autor" },
};

export default function TripsPage() {
  const trips = getUpcomingTrips();
  return (
    <>
      <section className={styles.header}>
        <div className="container">
          <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Viajes de autor" }]} />
          <h1 className={styles.title}>Viajes de autor</h1>
          <p className={styles.lead}>
            Salidas en grupo con fechas cerradas y un itinerario pensado al detalle: viajes de autor
            en grupos reducidos y circuitos con guía desde España.
          </p>
        </div>
      </section>

      <section className={styles.list} aria-label="Próximas salidas">
        <div className="container">
          <ol className={styles.grid}>
            {trips.map((trip) => (
              <li key={trip.slug}>
                <TripCard trip={trip} headingLevel="h2" shape="landscape" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.cta}>
        <div className={`container ${styles.ctaInner}`}>
          <div>
            <h2 className={styles.ctaTitle}>¿No encuentras el viaje que buscas?</h2>
            <p className={styles.ctaText}>
              Lo diseñamos a medida para ti, tu pareja, tu familia o tu grupo de amigos.
            </p>
          </div>
          <ButtonLink href="/viajes-a-medida" variant="light">
            Diseñar un viaje a medida
          </ButtonLink>
        </div>
      </section>
    </>
  );
}

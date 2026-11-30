import type { Metadata } from "next";
import PackageCard from "@/components/packages/PackageCard";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ButtonLink from "@/components/ui/ButtonLink";
import { packages } from "@/data/packages";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Viajes por libre",
  description: `Vuelo, hotel y traslados a ${packages.map((pkg) => pkg.destination).join(", ")}. Tú eliges las fechas y el hotel; nosotros lo organizamos.`,
  alternates: { canonical: "/viajes-por-libre" },
};

const included = [
  "Vuelos con maleta facturada",
  "Hotel a elegir",
  "Traslados aeropuerto–hotel",
  "Seguro de viaje",
];

export default function PackagesPage() {
  return (
    <>
      <section className={styles.header}>
        <div className="container">
          <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Viajes por libre" }]} />
          <h1 className={styles.title}>Viajes por libre</h1>
          <p className={styles.lead}>
            Escapadas de una semana con lo importante resuelto. Tú eliges las fechas, el aeropuerto
            de salida y el hotel; nosotros nos ocupamos del resto.
          </p>
          <ul className={styles.included} aria-label="Qué incluyen">
            {included.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.list} aria-label="Destinos por libre">
        <div className="container">
          <ul className={styles.grid}>
            {packages.map((pkg) => (
              <li key={pkg.slug}>
                <PackageCard pkg={pkg} headingLevel="h2" />
              </li>
            ))}
          </ul>
          <p className={styles.note}>
            Precios desde, por persona. Sujetos a cambios y a disponibilidad.
          </p>
        </div>
      </section>

      <section className={styles.cta}>
        <div className={`container ${styles.ctaInner}`}>
          <div>
            <h2 className={styles.ctaTitle}>¿Otro destino o más días?</h2>
            <p className={styles.ctaText}>Te preparamos un viaje a medida, a tu ritmo.</p>
          </div>
          <ButtonLink href="/viajes-a-medida" variant="light">
            Diseñar un viaje a medida
          </ButtonLink>
        </div>
      </section>
    </>
  );
}

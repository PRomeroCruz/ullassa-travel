import type { Metadata } from "next";
import PackageCard from "@/components/packages/PackageCard";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ButtonLink from "@/components/ui/ButtonLink";
import { getAvailablePackages } from "@/data/packages";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Escapadas: viajes por libre, cruceros y paquetes",
  description: `Escapadas a ${getAvailablePackages()
    .map((pkg) => pkg.destination)
    .join(", ")}: vuelos, alojamiento y traslados resueltos, sin grupo.`,
  alternates: { canonical: "/viajes-por-libre" },
};


export default function PackagesPage() {
  const packages = getAvailablePackages();
  return (
    <>
      <section className={styles.header}>
        <div className="container">
          <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Escapadas" }]} />
          <h1 className={styles.title}>Escapadas</h1>
          <p className={styles.lead}>
            Viajes por libre, cruceros y paquetes con lo importante resuelto: vuelos, alojamiento y
            traslados. Sin grupo y a tu ritmo; tú eliges y nosotros nos ocupamos del resto.
          </p>
        </div>
      </section>

      <section className={styles.list} aria-label="Escapadas disponibles">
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

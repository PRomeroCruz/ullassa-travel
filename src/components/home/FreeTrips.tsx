import Link from "next/link";
import PackageCard from "@/components/packages/PackageCard";
import { packages } from "@/data/packages";
import styles from "./FreeTrips.module.css";

/** Viajes por libre en la portada: vuelo + hotel + traslados. */
export default function FreeTrips() {
  return (
    <section className={styles.section} aria-labelledby="libre-titulo">
      <div className="container">
        <div className={styles.head}>
          <h2 id="libre-titulo" className={styles.title}>
            También por libre
          </h2>
          <p className={styles.intro}>
            Una semana con vuelo, hotel y traslados resueltos. Tú eliges fechas, aeropuerto y hotel.
          </p>
          <Link href="/viajes-por-libre" className={styles.all}>
            Ver viajes por libre
          </Link>
        </div>
        <ul className={styles.grid}>
          {packages.map((pkg) => (
            <li key={pkg.slug}>
              <PackageCard pkg={pkg} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

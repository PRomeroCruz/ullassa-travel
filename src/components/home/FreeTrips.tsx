import Link from "next/link";
import PackageCard from "@/components/packages/PackageCard";
import { getAvailablePackages } from "@/data/packages";
import styles from "./FreeTrips.module.css";

/** Escapadas en la portada: viajes por libre, cruceros y paquetes. */
export default function FreeTrips() {
  const packages = getAvailablePackages();
  if (packages.length === 0) return null;

  return (
    <section className={styles.section} aria-labelledby="libre-titulo">
      <div className="container">
        <div className={styles.head}>
          <h2 id="libre-titulo" className={styles.title}>
            Escapadas
          </h2>
          <p className={styles.intro}>
            Viajes por libre, cruceros y paquetes con lo importante resuelto. Sin grupo y a tu ritmo.
          </p>
          <Link href="/viajes-por-libre" className={styles.all}>
            Ver todas las escapadas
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

import Image from "next/image";
import Link from "next/link";
import { lowestPrice, type TravelPackage } from "@/data/packages";
import { formatPrice } from "@/lib/format";
import styles from "./PackageCard.module.css";

type PackageCardProps = {
  pkg: TravelPackage;
  headingLevel?: "h2" | "h3";
};

/** Tarjeta tipográfica para los viajes por libre, en el estilo de los carteles de Ullassa. */
export default function PackageCard({ pkg, headingLevel = "h3" }: PackageCardProps) {
  const Heading = headingLevel;

  return (
    <article className={`${styles.card} ${pkg.image ? styles.withImage : ""}`}>
      {pkg.image && (
        <Image
          src={pkg.image}
          alt=""
          fill
          sizes="(min-width: 64rem) 25vw, (min-width: 48rem) 45vw, 90vw"
          className={styles.image}
          style={{ objectPosition: pkg.imagePosition }}
        />
      )}
      <p className={styles.season}>{pkg.tag ? `${pkg.tag}. ${pkg.season}` : pkg.season}</p>
      <Heading className={styles.name}>
        <Link href={`/viajes-por-libre/${pkg.slug}`} className={styles.link}>
          {pkg.destination}
        </Link>
      </Heading>
      <p className={styles.subtitle}>{pkg.subtitle}</p>

      <div className={styles.footer}>
        <p className={styles.duration}>
          {pkg.days} días, {pkg.nights} noches
        </p>
        <p className={styles.price}>
          {pkg.priceIsFrom !== false && <span className={styles.from}>desde </span>}
          {formatPrice(lowestPrice(pkg))}
        </p>
      </div>
    </article>
  );
}

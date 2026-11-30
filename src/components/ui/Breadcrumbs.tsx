import Link from "next/link";
import styles from "./Breadcrumbs.module.css";

type Crumb = { label: string; href?: string };

type BreadcrumbsProps = {
  items: Crumb[];
  /** Versión blanca para usar sobre fotos. */
  light?: boolean;
};

/** Migas de pan: ayudan a orientarse y a Google a entender la estructura de la web. */
export default function Breadcrumbs({ items, light = false }: BreadcrumbsProps) {
  return (
    <nav aria-label="Migas de pan" className={`${styles.nav} ${light ? styles.light : ""}`}>
      <ol className={styles.list}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.label} className={styles.item}>
              {item.href && !isLast ? (
                <Link href={item.href}>{item.label}</Link>
              ) : (
                <span aria-current={isLast ? "page" : undefined}>{item.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

import styles from "./Logo.module.css";

type LogoProps = {
  /** Versión clara para fondos oscuros (pie de página). */
  inverted?: boolean;
};

/**
 * Logotipo provisional: un sol que asoma sobre el horizonte
 * ("ullāsa" significa alegría, luz, en sánscrito).
 * Cuando tengas el logo oficial en SVG, sustitúyelo aquí.
 */
export default function Logo({ inverted = false }: LogoProps) {
  return (
    <span className={`${styles.logo} ${inverted ? styles.inverted : ""}`}>
      <svg className={styles.mark} viewBox="0 0 32 32" aria-hidden="true">
        <circle className={styles.ring} cx="16" cy="16" r="14.5" />
        <path className={styles.sun} d="M9 20a7 7 0 0 1 14 0Z" />
        <path className={styles.horizon} d="M4.5 20h23" />
      </svg>
      <span className={styles.word}>Ullassa</span>
      <span className={styles.sub}>travel</span>
    </span>
  );
}

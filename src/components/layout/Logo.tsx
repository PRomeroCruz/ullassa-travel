import Image from "next/image";
import styles from "./Logo.module.css";

type LogoProps = {
  /** Versión clara para fondos oscuros (pie de página). */
  inverted?: boolean;
};

/**
 * Logotipo oficial de Ullassa Travel: montaña con la luna, el sol y las estrellas.
 * El archivo está en /public/logo-ullassa.webp.
 */
export default function Logo({ inverted = false }: LogoProps) {
  return (
    <span className={`${styles.logo} ${inverted ? styles.inverted : ""}`}>
      <span className={styles.markWrap}>
        <Image src="/logo-ullassa.webp" alt="" width={80} height={80} className={styles.mark} />
      </span>
      <span className={styles.word}>Ullassa</span>
      <span className={styles.sub}>travel</span>
    </span>
  );
}

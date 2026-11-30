import Image from "next/image";
import styles from "./Logo.module.css";

type LogoProps = {
  /** Versión blanca, para fondos oscuros o sobre fotos. */
  light?: boolean;
  /** Vacío cuando el logo va dentro de un enlace que ya tiene su propio nombre accesible. */
  alt?: string;
  className?: string;
};

/** Logotipo oficial de Ullassa Travel Planner en versión horizontal. */
export default function Logo({ light = false, alt = "Ullassa Travel Planner", className }: LogoProps) {
  return (
    <Image
      src={light ? "/brand/logo-horizontal-blanco.png" : "/brand/logo-horizontal-azul.png"}
      alt={alt}
      width={1129}
      height={200}
      className={`${styles.logo} ${className ?? ""}`}
    />
  );
}

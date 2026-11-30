import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./ButtonLink.module.css";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  /** "light" y "outlineLight" son para usar sobre fotos o fondos oscuros. */
  variant?: "primary" | "secondary" | "light" | "outlineLight";
};

/** Enlace con aspecto de botón, para las llamadas a la acción. */
export default function ButtonLink({ href, children, variant = "primary" }: ButtonLinkProps) {
  return (
    <Link href={href} className={`${styles.button} ${styles[variant]}`}>
      {children}
    </Link>
  );
}

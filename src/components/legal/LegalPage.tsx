import type { ReactNode } from "react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { site } from "@/data/site";
import styles from "./LegalPage.module.css";

type LegalPageProps = {
  title: string;
  children: ReactNode;
};

/** Plantilla común para las páginas legales: cabecera sencilla y texto con buena legibilidad. */
export default function LegalPage({ title, children }: LegalPageProps) {
  return (
    <article className={styles.page}>
      <header className={`container ${styles.header}`}>
        <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: title }]} />
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.updated}>Última actualización: {site.legal.updatedAt}</p>
      </header>
      <div className={`container ${styles.body}`}>
        <div className={styles.prose}>{children}</div>
      </div>
    </article>
  );
}

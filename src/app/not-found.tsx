import type { Metadata } from "next";
import Image from "next/image";
import ButtonLink from "@/components/ui/ButtonLink";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Página no encontrada",
};

export default function NotFound() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.inner}`}>
        <Image
          src="/brand/simbolo-azul.png"
          alt=""
          width={519}
          height={249}
          className={styles.symbol}
        />
        <h1 className={styles.title}>Este camino no lleva a ningún sitio</h1>
        <p className={styles.text}>
          La página que buscas no existe o ha cambiado de dirección. Vuelve al inicio o echa un
          vistazo a las próximas salidas.
        </p>
        <div className={styles.actions}>
          <ButtonLink href="/viajes-de-autor">Ver viajes de autor</ButtonLink>
          <ButtonLink href="/" variant="secondary">
            Volver al inicio
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

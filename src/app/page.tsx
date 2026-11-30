import styles from "./page.module.css";

/**
 * Portada provisional para comprobar cabecera, pie y tipografías.
 * En el siguiente paso se sustituye por la portada completa.
 */
export default function Home() {
  return (
    <section className={styles.placeholder}>
      <div className="container">
        <h1 className={styles.title}>
          Viajes de autor transformadores y únicos en grupos reducidos.
        </h1>
        <p className={styles.lead}>Desconecta, crece y vive.</p>
      </div>
    </section>
  );
}

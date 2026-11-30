import styles from "./QuoteBand.module.css";

/** Frase que resume el "estilo Ullassa", como respiro entre secciones. */
export default function QuoteBand() {
  return (
    <section className={styles.band} aria-label="El estilo Ullassa">
      <div className="container">
        <figure className={styles.figure}>
          <svg className={styles.sun} viewBox="0 0 48 48" aria-hidden="true">
            <circle cx="24" cy="24" r="7" />
            <path d="M24 6v7M24 35v7M6 24h7M35 24h7M11.3 11.3l5 5M31.7 31.7l5 5M11.3 36.7l5-5M31.7 16.3l5-5" />
          </svg>
          <blockquote className={styles.quote}>
            <p>Ullassa es el arte de contemplar la naturaleza sin juzgarla.</p>
          </blockquote>
          <figcaption className={styles.caption}>El estilo Ullassa</figcaption>
        </figure>
      </div>
    </section>
  );
}

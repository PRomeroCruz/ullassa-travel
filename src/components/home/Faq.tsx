import { faqs } from "@/data/home";
import { site } from "@/data/site";
import styles from "./Faq.module.css";

/** Preguntas frecuentes con <details>: accesible y sin JavaScript. */
export default function Faq() {
  return (
    <section className={styles.section} aria-labelledby="faq-titulo">
      <div className={`container ${styles.inner}`}>
        <div className={styles.head}>
          <h2 id="faq-titulo" className={styles.title}>
            Preguntas frecuentes
          </h2>
          <p className={styles.lead}>
            ¿Te queda alguna duda? Escríbenos y te respondemos en persona, sin compromiso.
          </p>
          <a href={site.contact.whatsapp} target="_blank" rel="noopener noreferrer" className={styles.link}>
            Preguntar por WhatsApp
          </a>
        </div>

        <div className={styles.list}>
          {faqs.map((faq) => (
            <details key={faq.question} name="faq" className={styles.item}>
              <summary className={styles.question}>
                <span>{faq.question}</span>
                <span className={styles.icon} aria-hidden="true" />
              </summary>
              <div className={styles.answer}>
                <p>{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { principles } from "@/data/home";
import styles from "./AboutEva.module.css";

/** Quién está detrás de Ullassa y cómo son sus viajes. */
export default function AboutEva() {
  return (
    <section className={styles.section} aria-labelledby="eva-titulo">
      <div className={`container ${styles.inner}`}>
        <figure className={styles.media}>
          <div className={styles.arch}>
            <Image
              src="/images/eva/eva-peru.webp"
              alt="Eva G. con los brazos abiertos en las ruinas incas de Sacsayhuamán, Perú"
              fill
              sizes="(min-width: 64rem) 34vw, 90vw"
              className={styles.image}
            />
          </div>
          <figcaption className={styles.caption}>Eva G., fundadora de Ullassa Travel</figcaption>
        </figure>

        <div className={styles.text}>
          <h2 id="eva-titulo" className={styles.title}>
            Detrás de cada viaje en grupo hay una historia: la tuya.
          </h2>
          <p className={styles.lead}>
            Soy Eva y llevo más de 15 años en el turismo. Después de años vendiendo viajes llenos de
            intermediarios, decidí vivirlos de otra manera: rutas distintas, en grupos pequeños y con
            contacto real con la cultura local. Así nació Ullassa.
          </p>

          <ul className={styles.principles}>
            {principles.map((item) => (
              <li key={item.title} className={styles.principle}>
                <h3 className={styles.principleTitle}>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>

          <Link href="/sobre-mi" className={styles.link}>
            Conoce a Eva
          </Link>
        </div>
      </div>
    </section>
  );
}

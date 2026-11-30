"use client";

import Image from "next/image";
import { useState } from "react";
import ButtonLink from "@/components/ui/ButtonLink";
import { trips, type Trip } from "@/data/trips";
import { formatDateRange } from "@/lib/format";
import styles from "./Hero.module.css";

/** Segundos que se muestra cada foto (debe coincidir con la animación de la barra en el CSS). */
const SLIDE_SECONDS = 7;

/**
 * Portada a pantalla completa con un pase de fotos de los destinos.
 * El cambio de foto lo marca el final de la animación de la barra de progreso,
 * así que no hace falta ningún setInterval.
 */
export default function Hero() {
  // Solo los viajes con foto entran en el pase de fotos
  const slides = trips.filter((trip): trip is Trip & { image: string } => Boolean(trip.image));
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const handleProgressEnd = () => {
    // Con "reducir movimiento" activado no avanzamos solos
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setActive((index) => (index + 1) % slides.length);
  };

  return (
    <section className={styles.hero} aria-label="Portada">
      <div className={styles.slides} aria-hidden="true">
        {slides.map((trip, index) => (
          <div
            key={trip.slug}
            className={`${styles.slide} ${index === active ? styles.slideActive : ""}`}
          >
            <Image
              src={trip.image}
              alt=""
              fill
              sizes="100vw"
              loading="eager"
              fetchPriority={index === 0 ? "high" : "low"}
              className={styles.image}
              style={{ objectPosition: trip.imagePosition }}
            />
          </div>
        ))}
        <div className={styles.overlay} />
      </div>

      <div className={`container ${styles.content}`}>
        <div className={styles.text}>
          <h1 className={styles.title}>
            Viajes de autor transformadores y únicos en grupos reducidos.
          </h1>
          <p className={styles.lead}>
            Desconecta, crece y vive. Únete a una de nuestras salidas en grupo o pídenos un viaje
            diseñado solo para ti.
          </p>
          <div className={styles.actions}>
            <ButtonLink href="#proximas-salidas" variant="light">
              Ver próximas salidas
            </ButtonLink>
            <ButtonLink href="/viajes-a-medida" variant="outlineLight">
              Diseñar un viaje a medida
            </ButtonLink>
          </div>
        </div>

        <div className={styles.controls}>
          <div className={styles.controlsMain}>
            <p className={styles.current} aria-hidden="true">
              <strong>{slides[active]?.destination}</strong>
              {slides[active] && formatDateRange(slides[active].startDate, slides[active].endDate)}
            </p>
            <ul
            className={styles.tabs}
            aria-label="Destinos del pase de fotos"
            style={{ gridTemplateColumns: `repeat(${slides.length}, minmax(0, 1fr))` }}
          >
              {slides.map((trip, index) => {
                const isActive = index === active;
                return (
                  <li key={trip.slug}>
                    <button
                      type="button"
                      className={`${styles.tab} ${isActive ? styles.tabActive : ""}`}
                      aria-current={isActive ? "true" : undefined}
                      onClick={() => setActive(index)}
                    >
                      <span className={styles.tabName}>{trip.destination}</span>
                      <span className={styles.tabDates}>
                        {formatDateRange(trip.startDate, trip.endDate)}
                      </span>
                      <span className={styles.bar} aria-hidden="true">
                        {isActive && (
                          <span
                            key={active}
                            className={styles.progress}
                            style={{
                              animationDuration: `${SLIDE_SECONDS}s`,
                              animationPlayState: paused ? "paused" : "running",
                            }}
                            onAnimationEnd={handleProgressEnd}
                          />
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <button
            type="button"
            className={styles.pause}
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? "Reanudar el pase de fotos" : "Pausar el pase de fotos"}
          >
            <svg viewBox="0 0 16 16" aria-hidden="true">
              {paused ? <path d="M5 3.5v9l7-4.5z" /> : <path d="M5 3h2v10H5zM9 3h2v10H9z" />}
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

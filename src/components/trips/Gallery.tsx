"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import type { GalleryImage } from "@/data/trips";
import styles from "./Gallery.module.css";

type GalleryProps = {
  images: GalleryImage[];
  /** Nombre del viaje, para el título accesible del visor. */
  title: string;
};

/**
 * Galería en mosaico con visor a pantalla completa.
 * Usa <dialog>, que ya trae de serie el foco atrapado y el cierre con Escape.
 */
export default function Gallery({ images, title }: GalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<number | null>(null);

  const open = (index: number) => {
    setCurrent(index);
    dialogRef.current?.showModal();
  };

  const close = () => dialogRef.current?.close();

  const step = (direction: 1 | -1) =>
    setCurrent((index) =>
      index === null ? null : (index + direction + images.length) % images.length,
    );

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };

  // Clic en el fondo oscuro (fuera de la foto) para cerrar
  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) close();
  };

  const image = current === null ? null : images[current];

  return (
    <>
      <ul className={`${styles.grid} ${styles[`count${Math.min(images.length, 6)}`] ?? ""}`}>
        {images.map((item, index) => (
          <li key={item.src} className={styles.item}>
            <button
              type="button"
              className={styles.thumb}
              onClick={() => open(index)}
              aria-label={`Ampliar foto: ${item.alt}`}
            >
              <Image
                src={item.src}
                alt=""
                fill
                sizes="(min-width: 64rem) 30vw, 50vw"
                className={styles.thumbImage}
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-label={`Fotos de ${title}`}
        onKeyDown={handleKeyDown}
        onClick={handleBackdropClick}
        onClose={() => setCurrent(null)}
      >
        {image && (
          <figure className={styles.figure}>
            <Image
              key={image.src}
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="90vw"
              className={styles.full}
            />
            <figcaption className={styles.caption}>
              <span>{image.alt}</span>
              <span className={styles.meta}>
                {image.credit && <span>Foto: {image.credit}</span>}
                <span>
                  {(current ?? 0) + 1} de {images.length}
                </span>
              </span>
            </figcaption>
          </figure>
        )}

        <button type="button" className={`${styles.control} ${styles.close}`} onClick={close}>
          <span className="sr-only">Cerrar</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        {images.length > 1 && (
          <>
            <button
              type="button"
              className={`${styles.control} ${styles.prev}`}
              onClick={() => step(-1)}
            >
              <span className="sr-only">Foto anterior</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button
              type="button"
              className={`${styles.control} ${styles.next}`}
              onClick={() => step(1)}
            >
              <span className="sr-only">Foto siguiente</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}
      </dialog>
    </>
  );
}

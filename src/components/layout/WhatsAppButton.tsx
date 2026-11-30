"use client";

import { usePathname } from "next/navigation";
import { site } from "@/data/site";
import SocialIcon from "@/components/icons/SocialIcon";
import styles from "./WhatsAppButton.module.css";

/** Acceso directo a WhatsApp, siempre visible en la esquina inferior. */
export default function WhatsAppButton() {
  const pathname = usePathname();

  // En las fichas de viaje ya están la tarjeta de reserva y la barra inferior con WhatsApp
  const isTripPage = /^\/viajes-de-autor\/[^/]+$/.test(pathname);
  if (isTripPage) return null;

  return (
    <a
      href={site.contact.whatsapp}
      className={styles.button}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp a Ullassa Travel"
    >
      <SocialIcon name="whatsapp" className={styles.icon} />
      <span className={styles.label} aria-hidden="true">
        ¿Hablamos?
      </span>
    </a>
  );
}

"use client";

import { ANALYTICS_ID, openCookieSettings } from "@/lib/consent";
import styles from "./CookieSettingsButton.module.css";

type CookieSettingsButtonProps = {
  /** "link" para el pie de página; "button" para la política de cookies. */
  variant?: "link" | "button";
};

/** Vuelve a abrir el aviso de cookies para cambiar la elección. */
export default function CookieSettingsButton({ variant = "button" }: CookieSettingsButtonProps) {
  if (!ANALYTICS_ID) {
    return variant === "button" ? (
      <span>Ahora mismo esta web no utiliza cookies opcionales.</span>
    ) : null;
  }

  return (
    <button type="button" className={styles[variant]} onClick={openCookieSettings}>
      Configurar cookies
    </button>
  );
}

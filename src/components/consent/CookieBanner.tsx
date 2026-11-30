"use client";

import Link from "next/link";
import { useEffect, useId, useState, useSyncExternalStore } from "react";
import {
  ANALYTICS_ID,
  getServerSnapshot,
  OPEN_SETTINGS_EVENT,
  parseConsent,
  readConsentRaw,
  saveConsent,
  SERVER_SNAPSHOT,
  subscribeConsent,
} from "@/lib/consent";
import styles from "./CookieBanner.module.css";

/**
 * Aviso de cookies. Solo aparece si la web usa cookies opcionales (Google Analytics)
 * y el usuario aún no ha decidido. Aceptar y rechazar tienen el mismo peso visual,
 * como pide la Agencia Española de Protección de Datos.
 */
export default function CookieBanner() {
  const raw = useSyncExternalStore(subscribeConsent, readConsentRaw, getServerSnapshot);
  const [reopened, setReopened] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const titleId = useId();
  const textId = useId();

  // El botón "Configurar cookies" del pie vuelve a abrir el aviso
  useEffect(() => {
    const open = () => {
      setAnalytics(parseConsent(readConsentRaw())?.analytics ?? false);
      setReopened(true);
      setShowSettings(true);
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, open);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, open);
  }, []);

  if (!ANALYTICS_ID || raw === SERVER_SNAPSHOT) return null;
  if (parseConsent(raw) && !reopened) return null;

  const decide = (value: boolean) => {
    setReopened(false);
    setShowSettings(false);
    saveConsent(value);
  };

  return (
    <div
      className={styles.banner}
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      aria-describedby={textId}
    >
      <p id={titleId} className={styles.title}>
        Tu privacidad
      </p>
      <p id={textId} className={styles.text}>
        Usamos cookies de analítica para saber cómo se usa la web y mejorarla. Solo las activamos si
        nos das permiso. Más información en la{" "}
        <Link href="/politica-de-cookies">política de cookies</Link>.
      </p>

      {showSettings && (
        <fieldset className={styles.settings}>
          <legend className="sr-only">Tipos de cookies</legend>
          <label className={styles.option}>
            <input type="checkbox" checked disabled />
            <span>
              <strong>Necesarias</strong>
              <span className={styles.optionText}>Guardan tu elección. Siempre activas.</span>
            </span>
          </label>
          <label className={styles.option}>
            <input
              type="checkbox"
              checked={analytics}
              onChange={(event) => setAnalytics(event.target.checked)}
            />
            <span>
              <strong>Analítica</strong>
              <span className={styles.optionText}>
                Google Analytics, para estadísticas de visitas.
              </span>
            </span>
          </label>
        </fieldset>
      )}

      <div className={styles.actions}>
        {showSettings ? (
          <button type="button" className={styles.primary} onClick={() => decide(analytics)}>
            Guardar preferencias
          </button>
        ) : (
          <>
            <button type="button" className={styles.secondary} onClick={() => decide(false)}>
              Rechazar
            </button>
            <button type="button" className={styles.primary} onClick={() => decide(true)}>
              Aceptar
            </button>
          </>
        )}
      </div>

      {!showSettings && (
        <button type="button" className={styles.link} onClick={() => setShowSettings(true)}>
          Configurar
        </button>
      )}
    </div>
  );
}

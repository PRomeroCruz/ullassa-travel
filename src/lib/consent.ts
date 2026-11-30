/**
 * Consentimiento de cookies guardado en el navegador (localStorage).
 * Se lee con useSyncExternalStore para que servidor y navegador no choquen al hidratar.
 */

export type Consent = {
  analytics: boolean;
  /** Fecha de la decisión, por si hay que demostrar cuándo se dio el consentimiento. */
  date: string;
};

const STORAGE_KEY = "ullassa-consent";
const CHANGE_EVENT = "ullassa-consent-change";
export const OPEN_SETTINGS_EVENT = "ullassa-open-cookie-settings";

/** Valor que se usa en el servidor, donde no existe localStorage. */
export const SERVER_SNAPSHOT = "__server__";

/** ID de Google Analytics (G-XXXXXXX). Si no está definido, la web no usa cookies opcionales. */
export const ANALYTICS_ID = process.env.NEXT_PUBLIC_GA_ID;

export function readConsentRaw(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function getServerSnapshot(): string {
  return SERVER_SNAPSHOT;
}

export function parseConsent(raw: string | null): Consent | null {
  if (!raw || raw === SERVER_SNAPSHOT) return null;
  try {
    return JSON.parse(raw) as Consent;
  } catch {
    return null;
  }
}

export function subscribeConsent(callback: () => void): () => void {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

/** Borra las cookies de Google Analytics (_ga, _ga_XXXX) si el usuario retira el permiso. */
function removeAnalyticsCookies() {
  const domain = window.location.hostname.replace(/^www\./, "");
  document.cookie.split(";").forEach((cookie) => {
    const name = cookie.split("=")[0].trim();
    if (name.startsWith("_ga")) {
      document.cookie = `${name}=; Max-Age=0; path=/`;
      document.cookie = `${name}=; Max-Age=0; path=/; domain=.${domain}`;
    }
  });
}

export function saveConsent(analytics: boolean) {
  const previous = parseConsent(readConsentRaw());
  const consent: Consent = { analytics, date: new Date().toISOString() };

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
  } catch {
    // Navegación privada o almacenamiento bloqueado: la decisión dura solo esta visita
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));

  // Si antes aceptó y ahora rechaza, Analytics ya está cargado: limpiamos y recargamos
  if (previous?.analytics && !analytics) {
    removeAnalyticsCookies();
    window.location.reload();
  }
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}

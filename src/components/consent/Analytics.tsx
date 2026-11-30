"use client";

import Script from "next/script";
import { useSyncExternalStore } from "react";
import {
  ANALYTICS_ID,
  getServerSnapshot,
  parseConsent,
  readConsentRaw,
  subscribeConsent,
} from "@/lib/consent";

/** Carga Google Analytics solo si hay ID configurado y el usuario lo ha aceptado. */
export default function Analytics() {
  const raw = useSyncExternalStore(subscribeConsent, readConsentRaw, getServerSnapshot);

  if (!ANALYTICS_ID || !parseConsent(raw)?.analytics) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${ANALYTICS_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${ANALYTICS_ID}');`}
      </Script>
    </>
  );
}

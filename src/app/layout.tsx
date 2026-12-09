import type { Metadata, Viewport } from "next";
import Analytics from "@/components/consent/Analytics";
import CookieBanner from "@/components/consent/CookieBanner";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import { site } from "@/data/site";
import { getUpcomingTrips, tripDates } from "@/data/trips";
import { fontBody, fontDisplay } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Viajes de autor en grupos reducidos`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: site.name,
    url: site.url,
  },
};

/**
 * La web se regenera como máximo una vez al día: así un viaje desaparece solo
 * de los listados al día siguiente de terminar, sin tener que volver a publicar.
 */
export const revalidate = 86400;

export const viewport: Viewport = {
  themeColor: "#eef0f3",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const menuTrips = getUpcomingTrips().map((trip) => ({
    slug: trip.slug,
    destination: trip.destination,
    dates: tripDates(trip),
  }));

  return (
    <html lang="es" className={`${fontDisplay.variable} ${fontBody.variable}`}>
      <body>
        <a href="#contenido" className="skip-link">
          Saltar al contenido
        </a>
        <Header trips={menuTrips} />
        <main id="contenido">{children}</main>
        <Footer />
        <WhatsAppButton />
        <CookieBanner />
        <Analytics />
      </body>
    </html>
  );
}

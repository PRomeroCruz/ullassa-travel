import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { getAvailablePackages } from "@/data/packages";
import { getUpcomingTrips } from "@/data/trips";

/**
 * Mapa del sitio para Google: se publica en /sitemap.xml.
 * Añade aquí cada página nueva cuando la construyas.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: site.url, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/viajes-de-autor`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/viajes-por-libre`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site.url}/viajes-a-medida`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/sobre-mi`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/contacto`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/aviso-legal`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site.url}/politica-de-privacidad`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site.url}/politica-de-cookies`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site.url}/condiciones-generales`, changeFrequency: "yearly", priority: 0.3 },
  ];

  const tripPages: MetadataRoute.Sitemap = getUpcomingTrips().map((trip) => ({
    url: `${site.url}/viajes-de-autor/${trip.slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const packagePages: MetadataRoute.Sitemap = getAvailablePackages().map((pkg) => ({
    url: `${site.url}/viajes-por-libre/${pkg.slug}`,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...pages, ...tripPages, ...packagePages];
}

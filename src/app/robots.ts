import type { MetadataRoute } from "next";
import { site } from "@/data/site";

/** Indica a los buscadores qué pueden rastrear: se publica en /robots.txt. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}

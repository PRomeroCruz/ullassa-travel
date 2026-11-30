import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import SocialIcon from "@/components/icons/SocialIcon";
import PackageCard from "@/components/packages/PackageCard";
import PriceExplorer from "@/components/packages/PriceExplorer";
import Gallery from "@/components/trips/Gallery";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { getPackage, lowestPrice, packages } from "@/data/packages";
import { site } from "@/data/site";
import { formatPrice } from "@/lib/format";
import styles from "./page.module.css";

type PackagePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return packages.map((pkg) => ({ slug: pkg.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PackagePageProps): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackage(slug);
  if (!pkg) return {};

  return {
    title: `${pkg.destination} por libre desde ${formatPrice(lowestPrice(pkg))}`,
    description: pkg.intro,
    alternates: { canonical: `/viajes-por-libre/${pkg.slug}` },
    ...(pkg.image ? { openGraph: { images: [pkg.image] } } : {}),
  };
}

export default async function PackagePage({ params }: PackagePageProps) {
  const { slug } = await params;
  const pkg = getPackage(slug);
  if (!pkg) notFound();

  const otherPackages = packages.filter((item) => item.slug !== pkg.slug);
  const credits = [
    ...new Set(
      [pkg.imageCredit, ...(pkg.gallery ?? []).map((image) => image.credit)].filter(
        (name): name is string => Boolean(name),
      ),
    ),
  ];
  const subject = `Consulta: ${pkg.destination} por libre`;
  const mailto = `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    `Hola, Eva:\n\nMe interesa el viaje por libre a ${pkg.destination}.\n\nFechas aproximadas:\nAeropuerto de salida:\nNúmero de personas:\nHotel que me interesa:\n\nGracias.`,
  )}`;

  return (
    <>
      <section className={`${styles.hero} ${pkg.image ? styles.heroWithImage : ""}`}>
        {pkg.image && (
          <>
            <Image
              src={pkg.image}
              alt=""
              fill
              sizes="100vw"
              loading="eager"
              fetchPriority="high"
              className={styles.heroImage}
              style={{ objectPosition: pkg.imagePosition }}
            />
            <div className={styles.heroOverlay} />
          </>
        )}
        <div className={`container ${styles.heroContent}`}>
          <Breadcrumbs
            light
            items={[
              { label: "Inicio", href: "/" },
              { label: "Viajes por libre", href: "/viajes-por-libre" },
              { label: pkg.destination },
            ]}
          />
          <p className={styles.kicker}>Viaje por libre</p>
          <h1 className={styles.title}>{pkg.destination}</h1>
          <p className={styles.subtitle}>{pkg.subtitle}</p>
        </div>
      </section>

      <div className="container">
        <dl className={styles.facts}>
          <div>
            <dt>Temporada</dt>
            <dd>{pkg.season}</dd>
          </div>
          <div>
            <dt>Duración</dt>
            <dd>
              {pkg.days} días, {pkg.nights} noches
            </dd>
          </div>
          <div>
            <dt>Vuelos</dt>
            <dd>{pkg.airline}</dd>
          </div>
          <div>
            <dt>Precio</dt>
            <dd>Desde {formatPrice(lowestPrice(pkg))}</dd>
          </div>
        </dl>
      </div>

      <div className={`container ${styles.layout}`}>
        <div className={styles.main}>
          <section className={styles.block} aria-labelledby="viaje-titulo">
            <h2 id="viaje-titulo" className={styles.blockTitle}>
              El viaje
            </h2>
            <p className={styles.intro}>{pkg.intro}</p>
          </section>

          {pkg.gallery && pkg.gallery.length > 0 && (
            <section className={styles.block} aria-labelledby="galeria-titulo">
              <h2 id="galeria-titulo" className={styles.blockTitle}>
                Galería
              </h2>
              <Gallery images={pkg.gallery} title={pkg.destination} />
            </section>
          )}

          <section className={styles.block} aria-labelledby="precios-titulo">
            <h2 id="precios-titulo" className={styles.blockTitle}>
              Hoteles y precios
            </h2>
            <p className={styles.blockLead}>
              Precio desde, por persona, según hotel y aeropuerto de salida.
            </p>
            <PriceExplorer pkg={pkg} />
          </section>

          <section className={styles.block} aria-labelledby="incluye-titulo">
            <h2 id="incluye-titulo" className={styles.blockTitle}>
              El precio incluye
            </h2>
            <ul className={styles.checklist}>
              {pkg.included.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className={styles.small}>Precios sujetos a cambios y disponibilidad.</p>
          </section>

          {credits.length > 0 && (
            <p className={styles.small}>Fotografías de {credits.join(", ")} en Unsplash.</p>
          )}
        </div>

        <aside className={styles.aside} aria-label="Consultar precio">
          <div className={styles.card}>
            <p className={styles.cardTitle}>Consulta precio para tus fechas</p>
            <p className={styles.cardText}>
              Dinos cuándo quieres viajar, desde qué aeropuerto y qué hotel te gusta, y te pasamos el
              precio final.
            </p>
            <a
              href={site.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primary}
            >
              <SocialIcon name="whatsapp" className={styles.icon} />
              Escribir a Eva por WhatsApp
            </a>
            <a href={mailto} className={styles.secondary}>
              Consultar por email
            </a>
          </div>
        </aside>
      </div>

      {otherPackages.length > 0 && (
        <section className={styles.others} aria-labelledby="otros-titulo">
          <div className="container">
            <h2 id="otros-titulo" className={styles.othersTitle}>
              Más viajes por libre
            </h2>
            <ul className={styles.othersGrid}>
              {otherPackages.map((item) => (
                <li key={item.slug}>
                  <PackageCard pkg={item} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PackageBookingCard from "@/components/packages/PackageBookingCard";
import PackageCard from "@/components/packages/PackageCard";
import PriceExplorer from "@/components/packages/PriceExplorer";
import Gallery from "@/components/trips/Gallery";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import FactsBar from "@/components/ui/FactsBar";
import PageHero from "@/components/ui/PageHero";
import { getPackage, lowestPrice, packages } from "@/data/packages";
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
  return (
    <>
      <PageHero image={pkg.image} imagePosition={pkg.imagePosition} size="compact" withFacts>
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
      </PageHero>

      <FactsBar
        facts={[
          { label: "Temporada", value: pkg.season },
          { label: "Duración", value: `${pkg.days} días, ${pkg.nights} noches` },
          { label: "Vuelos", value: pkg.airline },
          { label: "Precio", value: `Desde ${formatPrice(lowestPrice(pkg))}` },
        ]}
      />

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
          <PackageBookingCard pkg={pkg} />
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

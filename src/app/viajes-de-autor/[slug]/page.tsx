import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import BookingCard from "@/components/trips/BookingCard";
import Gallery from "@/components/trips/Gallery";
import TripCard from "@/components/trips/TripCard";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { site } from "@/data/site";
import { getTrip, trips, type Trip } from "@/data/trips";
import { formatDateRange, formatPrice } from "@/lib/format";
import styles from "./page.module.css";

type TripPageProps = {
  params: Promise<{ slug: string }>;
};

/** Genera en el build una página estática por cada viaje. */
export function generateStaticParams() {
  return trips.map((trip) => ({ slug: trip.slug }));
}

/** Cualquier otra URL dentro de /viajes-de-autor/ da 404. */
export const dynamicParams = false;

export async function generateMetadata({ params }: TripPageProps): Promise<Metadata> {
  const { slug } = await params;
  const trip = getTrip(slug);
  if (!trip) return {};

  return {
    title: trip.title,
    description: trip.intro,
    alternates: { canonical: `/viajes-de-autor/${trip.slug}` },
    openGraph: {
      title: trip.title,
      description: trip.intro,
      ...(trip.image ? { images: [trip.image] } : {}),
    },
  };
}

/** Datos estructurados para que Google entienda que es un viaje con precio y fechas. */
function tripJsonLd(trip: Trip) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: trip.title,
    description: trip.intro,
    ...(trip.image ? { image: `${site.url}${trip.image}` } : {}),
    url: `${site.url}/viajes-de-autor/${trip.slug}`,
    itinerary: {
      "@type": "ItemList",
      itemListElement: trip.itinerary.map((stage, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `${stage.days}: ${stage.title}`,
      })),
    },
    offers: {
      "@type": "Offer",
      price: trip.price,
      priceCurrency: "EUR",
      availability:
        trip.status === "completo" ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
      validThrough: trip.startDate,
    },
    provider: {
      "@type": "TravelAgency",
      name: site.name,
      url: site.url,
      email: site.contact.email,
      telephone: site.contact.phone,
    },
  };
}

/** Autores de las fotos del viaje, en letra pequeña al final del contenido. */
function PhotoCredits({ trip }: { trip: Trip }) {
  const names = [trip.imageCredit, ...(trip.gallery ?? []).map((image) => image.credit)];
  const unique = [...new Set(names.filter(Boolean))];
  if (unique.length === 0) return null;

  return (
    <p className={styles.credits}>
      Fotografías de {unique.join(", ")} en Unsplash.
    </p>
  );
}

export default async function TripPage({ params }: TripPageProps) {
  const { slug } = await params;
  const trip = getTrip(slug);
  if (!trip) notFound();

  const otherTrips = trips.filter((item) => item.slug !== trip.slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(tripJsonLd(trip)).replace(/</g, "\\u003c"),
        }}
      />

      {/* ---------- Cabecera con foto ---------- */}
      <section className={styles.hero}>
        {trip.image && (
          <Image
            src={trip.image}
            alt=""
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            className={styles.heroImage}
            style={{ objectPosition: trip.imagePosition }}
          />
        )}
        <div className={styles.heroOverlay} />
        <div className={`container ${styles.heroContent}`}>
          <Breadcrumbs
            light
            items={[
              { label: "Inicio", href: "/" },
              { label: "Viajes de autor", href: "/viajes-de-autor" },
              { label: trip.destination },
            ]}
          />
          <p className={styles.heroDestination}>
            {trip.category && trip.category !== "Viaje de autor" && (
              <span className={styles.heroBadge}>{trip.category}</span>
            )}
            {trip.subtitle}
          </p>
          <h1 className={styles.heroTitle}>{trip.title}</h1>
        </div>
      </section>

      {/* ---------- Datos clave ---------- */}
      <div className="container">
        <dl className={styles.facts}>
          <div>
            <dt>Fechas</dt>
            <dd>{formatDateRange(trip.startDate, trip.endDate)}</dd>
          </div>
          <div>
            <dt>Duración</dt>
            <dd>
              {trip.days} días, {trip.nights} noches
            </dd>
          </div>
          <div>
            {trip.groupMin && trip.groupMax ? (
              <>
                <dt>Grupo</dt>
                <dd>
                  De {trip.groupMin} a {trip.groupMax} personas
                </dd>
              </>
            ) : (
              <>
                <dt>Salida</dt>
                <dd>Desde {trip.departureCity ?? "consultar"}</dd>
              </>
            )}
          </div>
          <div>
            <dt>Precio</dt>
            <dd>{formatPrice(trip.price)}</dd>
          </div>
        </dl>
      </div>

      {/* ---------- Contenido + reserva ---------- */}
      <div className={`container ${styles.layout}`}>
        <div className={styles.main}>
          <section className={styles.block} aria-labelledby="viaje-titulo">
            <h2 id="viaje-titulo" className={styles.blockTitle}>
              El viaje
            </h2>
            <p className={styles.intro}>{trip.intro}</p>
            {trip.audience && <p className={styles.note}>{trip.audience}</p>}
            <p className={styles.note}>
              <strong>Quién te acompaña:</strong> {trip.coordination}
            </p>
          </section>

          <section className={styles.block} aria-labelledby="destacados-titulo">
            <h2 id="destacados-titulo" className={styles.blockTitle}>
              Lo que vas a vivir
            </h2>
            <ul className={styles.highlights}>
              {trip.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          {trip.gallery && trip.gallery.length > 0 && (
            <section className={styles.block} aria-labelledby="galeria-titulo">
              <h2 id="galeria-titulo" className={styles.blockTitle}>
                Galería
              </h2>
              <Gallery images={trip.gallery} title={trip.destination} />
            </section>
          )}

          <section className={styles.block} aria-labelledby="itinerario-titulo">
            <h2 id="itinerario-titulo" className={styles.blockTitle}>
              Itinerario
            </h2>
            <ol className={styles.itinerary}>
              {trip.itinerary.map((stage) => (
                <li key={stage.days} className={styles.stage}>
                  <p className={styles.stageDays}>{stage.days}</p>
                  <h3 className={styles.stageTitle}>{stage.title}</h3>
                  <p className={styles.stageText}>{stage.description}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.block} aria-labelledby="incluye-titulo">
            <h2 id="incluye-titulo" className={styles.blockTitle}>
              Qué incluye
            </h2>
            <div className={styles.columns}>
              <div>
                <h3 className={styles.listTitle}>Incluido</h3>
                <ul className={`${styles.checklist} ${styles.yes}`}>
                  {trip.included.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className={styles.listTitle}>No incluido</h3>
                <ul className={`${styles.checklist} ${styles.no}`}>
                  {trip.notIncluded.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {trip.hotels && (
            <section className={styles.block} aria-labelledby="hoteles-titulo">
              <h2 id="hoteles-titulo" className={styles.blockTitle}>
                Hoteles previstos
              </h2>
              <dl className={styles.table}>
                {trip.hotels.map((hotel) => (
                  <div key={hotel.city} className={styles.tableRow}>
                    <dt>{hotel.city}</dt>
                    <dd>{hotel.name}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {trip.flights && (
            <section className={styles.block} aria-labelledby="vuelos-titulo">
              <h2 id="vuelos-titulo" className={styles.blockTitle}>
                Vuelos previstos
              </h2>
              <ul className={styles.table}>
                {trip.flights.map((flight) => (
                  <li key={flight.code} className={styles.flightRow}>
                    <span className={styles.flightDate}>{flight.date}</span>
                    <span className={styles.flightCode}>{flight.code}</span>
                    <span>{flight.route}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {trip.level && (
            <section className={styles.block} aria-labelledby="nivel-titulo">
              <h2 id="nivel-titulo" className={styles.blockTitle}>
                Nivel físico
              </h2>
              <ul className={styles.level}>
                {trip.level.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          {trip.notes && (
            <ul className={styles.notes}>
              {trip.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          )}

          <PhotoCredits trip={trip} />
        </div>

        <aside className={styles.aside} aria-label="Reserva">
          <BookingCard trip={trip} />
        </aside>
      </div>

      {/* ---------- Otros viajes ---------- */}
      <section className={styles.others} aria-labelledby="otros-titulo">
        <div className="container">
          <h2 id="otros-titulo" className={styles.othersTitle}>
            Otros viajes de autor
          </h2>
          <ul className={styles.othersGrid}>
            {otherTrips.map((item) => (
              <li key={item.slug}>
                <TripCard trip={item} shape="landscape" />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import ContactForm from "@/components/forms/ContactForm";
import BookingCard from "@/components/trips/BookingCard";
import Gallery from "@/components/trips/Gallery";
import TripCard from "@/components/trips/TripCard";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import FactsBar from "@/components/ui/FactsBar";
import PageHero from "@/components/ui/PageHero";
import { signupSteps } from "@/data/home";
import { site } from "@/data/site";
import {
  getTrip,
  getUpcomingTrips,
  isPastTrip,
  tripDates,
  tripDuration,
  trips,
  type Trip,
} from "@/data/trips";
import { formatDateRange, formatPrice } from "@/lib/format";
import styles from "./page.module.css";

type TripPageProps = {
  params: Promise<{ slug: string }>;
};

/** Una página estática por viaje, también de los ya realizados (sus enlaces siguen funcionando). */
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
function tripJsonLd(trip: Trip, isPast: boolean) {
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
        isPast || trip.status === "completo"
          ? "https://schema.org/SoldOut"
          : "https://schema.org/InStock",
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

/** Bloque de contenido con su título: todas las secciones de la ficha tienen la misma forma. */
function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className={styles.block} aria-labelledby={`${id}-titulo`}>
      <h2 id={`${id}-titulo`} className={styles.blockTitle}>
        {title}
      </h2>
      {children}
    </section>
  );
}

export default async function TripPage({ params }: TripPageProps) {
  const { slug } = await params;
  const trip = getTrip(slug);
  if (!trip) notFound();

  const isPast = isPastTrip(trip);
  const canSignUp = !isPast && trip.status !== "completo";
  const otherTrips = getUpcomingTrips().filter((item) => item.slug !== trip.slug);
  const departures = trip.departures ?? [];
  const bestDouble = Math.min(...departures.map((departure) => departure.double));
  const credits = [
    ...new Set(
      [trip.imageCredit, ...(trip.gallery ?? []).map((image) => image.credit)].filter(Boolean),
    ),
  ];

  // Cada salida dura trip.days: se calcula su fecha de vuelta para mostrar el rango
  const departureRange = (date: string) => {
    const end = new Date(`${date}T12:00:00Z`);
    end.setUTCDate(end.getUTCDate() + trip.days - 1);
    return formatDateRange(date, end.toISOString().slice(0, 10));
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(tripJsonLd(trip, isPast)).replace(/</g, "\\u003c"),
        }}
      />

      <PageHero image={trip.image} imagePosition={trip.imagePosition} withFacts>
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
      </PageHero>

      <FactsBar
        facts={[
          { label: departures.length > 1 ? "Salidas" : "Fechas", value: tripDates(trip) },
          { label: "Duración", value: tripDuration(trip) },
          trip.groupMin && trip.groupMax
            ? { label: "Grupo", value: `De ${trip.groupMin} a ${trip.groupMax} personas` }
            : { label: "Salida", value: `Desde ${trip.departureCity ?? "consultar"}` },
          {
            label: "Precio",
            value: `${departures.length > 1 ? "Desde " : ""}${formatPrice(trip.price)}`,
          },
        ]}
      />

      <div className={`container ${styles.layout}`}>
        <div className={styles.main}>
          {isPast && (
            <p className={styles.pastNotice}>
              Este viaje ya se realizó. Escríbenos y te avisamos de las próximas salidas.
            </p>
          )}

          <Block id="viaje" title="El viaje">
            <p className={styles.intro}>{trip.intro}</p>
            {trip.audience && <p className={styles.note}>{trip.audience}</p>}
            <p className={styles.note}>
              <strong>Quién te acompaña:</strong> {trip.coordination}
            </p>
          </Block>

          {trip.route && (
            <Block id="ruta" title="La ruta">
              <ol className={styles.route}>
                {trip.route.map((stop) => (
                  <li key={stop.place} className={styles.stop}>
                    <p className={styles.stopPlace}>{stop.place}</p>
                    <p className={styles.stopMeta}>
                      {stop.nights} {stop.nights === 1 ? "noche" : "noches"}
                      {stop.note && <span>{stop.note}</span>}
                    </p>
                  </li>
                ))}
              </ol>
            </Block>
          )}

          <Block id="destacados" title="Lo que vas a vivir">
            <ul className={styles.highlights}>
              {trip.highlights.map((item) =>
                typeof item === "string" ? (
                  <li key={item} className={styles.highlight}>
                    {item}
                  </li>
                ) : (
                  <li key={item.title} className={styles.highlightCard}>
                    <h3 className={styles.cardTitle}>{item.title}</h3>
                    <p>{item.text}</p>
                  </li>
                ),
              )}
            </ul>
          </Block>

          {trip.gallery && trip.gallery.length > 0 && (
            <Block id="galeria" title="Galería">
              <Gallery images={trip.gallery} title={trip.destination} />
            </Block>
          )}

          {trip.features && (
            <Block id="como-es" title="Cómo es el viaje">
              <ul className={styles.cards}>
                {trip.features.map((feature) => (
                  <li key={feature.title} className={styles.highlightCard}>
                    <h3 className={styles.cardTitle}>{feature.title}</h3>
                    <p>{feature.text}</p>
                  </li>
                ))}
              </ul>
            </Block>
          )}

          {departures.length > 1 && (
            <Block id="fechas" title="Fechas y precios">
              <div className={styles.tableWrap}>
                <table className={styles.priceTable}>
                  <caption className="sr-only">Precio por persona según la fecha de salida</caption>
                  <thead>
                    <tr>
                      <th scope="col">Salida</th>
                      <th scope="col">Habitación doble</th>
                      <th scope="col">Habitación individual</th>
                    </tr>
                  </thead>
                  <tbody>
                    {departures.map((departure) => (
                      <tr key={departure.date}>
                        <th scope="row">{departureRange(departure.date)}</th>
                        <td className={departure.double === bestDouble ? styles.best : ""}>
                          {formatPrice(departure.double)}
                        </td>
                        <td>{departure.single ? formatPrice(departure.single) : "–"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Block>
          )}

          <Block id="itinerario" title="Itinerario">
            <ol className={styles.itinerary}>
              {trip.itinerary.map((stage) => (
                <li key={stage.days} className={styles.stage}>
                  <p className={styles.stageDays}>{stage.days}</p>
                  <h3 className={styles.stageTitle}>{stage.title}</h3>
                  <p className={styles.stageText}>{stage.description}</p>
                </li>
              ))}
            </ol>
          </Block>

          <Block id="incluye" title="Qué incluye">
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
          </Block>

          {trip.hotels && (
            <Block id="hoteles" title="Hoteles previstos">
              <dl className={styles.table}>
                {trip.hotels.map((hotel) => (
                  <div key={hotel.city} className={styles.tableRow}>
                    <dt>{hotel.city}</dt>
                    <dd>{hotel.name}</dd>
                  </div>
                ))}
              </dl>
            </Block>
          )}

          {trip.flights && (
            <Block id="vuelos" title="Vuelos previstos">
              <ul className={styles.table}>
                {trip.flights.map((flight) => (
                  <li key={flight.code} className={styles.flightRow}>
                    <span className={styles.flightDate}>{flight.date}</span>
                    <span className={styles.flightCode}>{flight.code}</span>
                    <span>{flight.route}</span>
                  </li>
                ))}
              </ul>
            </Block>
          )}

          {trip.level && (
            <Block id="nivel" title="Nivel físico">
              <ul className={styles.level}>
                {trip.level.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Block>
          )}

          {canSignUp && (
            <Block id="apuntarme" title="Cómo apuntarte">
              <ol className={styles.steps}>
                {signupSteps.map((step, index) => (
                  <li key={step.title} className={styles.step}>
                    <span className={styles.stepNumber} aria-hidden="true">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className={styles.cardTitle}>{step.title}</h3>
                      <p>{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className={styles.formCard}>
                <ContactForm
                  kind="viaje"
                  tripTitle={`${trip.title} (${tripDates(trip)})`}
                  departureOptions={departures.map((departure) => ({
                    value: departureRange(departure.date),
                    label: `${departureRange(departure.date)}: ${formatPrice(departure.double)}`,
                  }))}
                />
              </div>
            </Block>
          )}

          {trip.notes && (
            <ul className={styles.notes}>
              {trip.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          )}

          {credits.length > 0 && (
            <p className={styles.credits}>Fotografías de {credits.join(", ")} en Unsplash.</p>
          )}
        </div>

        <aside className={styles.aside} aria-label="Reserva">
          <BookingCard trip={trip} isPast={isPast} />
        </aside>
      </div>

      {otherTrips.length > 0 && (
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
      )}
    </>
  );
}

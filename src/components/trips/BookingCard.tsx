import SocialIcon from "@/components/icons/SocialIcon";
import { site } from "@/data/site";
import { tripDates, type Trip } from "@/data/trips";
import { formatPrice } from "@/lib/format";
import styles from "./BookingCard.module.css";

type BookingCardProps = {
  trip: Trip;
  /** El viaje ya terminó: se muestra como realizado y sin botón de apuntarse. */
  isPast?: boolean;
};

const STATUS_LABEL: Record<Trip["status"], string> = {
  abierto: "Plazas abiertas",
  "últimas plazas": "Últimas plazas",
  completo: "Grupo completo",
};

/**
 * Tarjeta de reserva: fija en el lateral en escritorio y como barra inferior en móvil.
 * El botón principal lleva al formulario "Cómo apuntarte" de la propia ficha.
 */
export default function BookingCard({ trip, isPast = false }: BookingCardProps) {
  const canSignUp = !isPast && trip.status !== "completo";
  const hasDepartures = (trip.departures?.length ?? 0) > 1;
  const dates = tripDates(trip);

  return (
    <>
      <div className={styles.card}>
        <p className={`${styles.status} ${canSignUp ? "" : styles.statusFull}`}>
          {isPast ? "Viaje realizado" : STATUS_LABEL[trip.status]}
        </p>

        <p className={styles.price}>
          {hasDepartures && <span className={styles.priceFrom}>desde</span>}
          {formatPrice(trip.price)}
        </p>
        <p className={styles.priceNote}>por persona, impuestos incluidos</p>

        <dl className={styles.details}>
          <div>
            <dt>{hasDepartures ? "Salidas" : "Fechas"}</dt>
            <dd>{dates}</dd>
          </div>
          {trip.departureCity && (
            <div>
              <dt>Origen</dt>
              <dd>{trip.departureCity}</dd>
            </div>
          )}
          {trip.groupMin && trip.groupMax && (
            <div>
              <dt>Grupo</dt>
              <dd>
                De {trip.groupMin} a {trip.groupMax} personas
              </dd>
            </div>
          )}
          {trip.singleSupplement && (
            <div>
              <dt>Habitación individual</dt>
              <dd>+{formatPrice(trip.singleSupplement)}</dd>
            </div>
          )}
          {trip.extras?.map((extra) => (
            <div key={extra.title}>
              <dt>
                {extra.title}
                {extra.note && <span className={styles.extraNote}>{extra.note}</span>}
              </dt>
              <dd>{formatPrice(extra.price)}</dd>
            </div>
          ))}
        </dl>

        <div className={styles.actions}>
          {canSignUp && (
            <a href="#apuntarme" className={styles.primary}>
              Quiero apuntarme
            </a>
          )}
          <a
            href={site.contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.secondary}
          >
            <SocialIcon name="whatsapp" className={styles.icon} />
            {canSignUp ? "Preguntar por WhatsApp" : "Preguntar por próximas salidas"}
          </a>
        </div>

        <p className={styles.footnote}>
          {trip.departureCity
            ? `Vuelos desde ${trip.departureCity} incluidos.`
            : "Vuelos no incluidos: Eva te ayuda a encontrarlos."}{" "}
          Apuntarte no es una reserva: primero habláis.
        </p>
      </div>

      {/* Barra fija inferior en móvil */}
      {canSignUp && (
        <div className={styles.bar}>
          <div>
            <p className={styles.barPrice}>
              {hasDepartures && "desde "}
              {formatPrice(trip.price)}
            </p>
            <p className={styles.barDates}>{dates}</p>
          </div>
          <a href="#apuntarme" className={styles.primary}>
            Apuntarme
          </a>
        </div>
      )}
    </>
  );
}

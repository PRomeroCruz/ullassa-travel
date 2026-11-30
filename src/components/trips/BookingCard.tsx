import SocialIcon from "@/components/icons/SocialIcon";
import { site } from "@/data/site";
import type { Trip } from "@/data/trips";
import { formatDateRange, formatPrice } from "@/lib/format";
import styles from "./BookingCard.module.css";

type BookingCardProps = {
  trip: Trip;
};

const STATUS_LABEL: Record<Trip["status"], string> = {
  abierto: "Plazas abiertas",
  "últimas plazas": "Últimas plazas",
  completo: "Grupo completo",
};

/** Enlace de email con el asunto ya escrito, para que la reserva llegue identificada. */
function bookingMailto(trip: Trip): string {
  const dates = formatDateRange(trip.startDate, trip.endDate);
  const subject = `Reserva: ${trip.title} (${dates})`;
  const body = `Hola, Eva:\n\nMe gustaría reservar plaza en el viaje "${trip.title}" (${dates}).\n\nNombre:\nNúmero de personas:\nTeléfono:\n\nGracias.`;
  return `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Tarjeta de reserva: fija en el lateral en escritorio
 * y como barra inferior en móvil.
 */
export default function BookingCard({ trip }: BookingCardProps) {
  const isFull = trip.status === "completo";
  const mailto = bookingMailto(trip);

  return (
    <>
      <div className={styles.card}>
        <p className={`${styles.status} ${isFull ? styles.statusFull : ""}`}>
          {STATUS_LABEL[trip.status]}
        </p>

        <p className={styles.price}>{formatPrice(trip.price)}</p>
        <p className={styles.priceNote}>por persona, impuestos incluidos</p>

        <dl className={styles.details}>
          <div>
            <dt>Fechas</dt>
            <dd>{formatDateRange(trip.startDate, trip.endDate)}</dd>
          </div>
          {trip.departureCity && (
            <div>
              <dt>Salida</dt>
              <dd>Desde {trip.departureCity}</dd>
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
          {!isFull && (
            <a href={mailto} className={styles.primary}>
              Reservar mi plaza
            </a>
          )}
          <a
            href={site.contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.secondary}
          >
            <SocialIcon name="whatsapp" className={styles.icon} />
            {isFull ? "Apuntarme a la lista de espera" : "Preguntar por WhatsApp"}
          </a>
        </div>

        <p className={styles.footnote}>
          {trip.departureCity
            ? `Vuelos desde ${trip.departureCity} incluidos.`
            : "Vuelos no incluidos: te ayudamos a encontrarlos."}{" "}
          Te explicamos las condiciones de reserva antes de cualquier pago.
        </p>
      </div>

      {/* Barra fija inferior en móvil */}
      <div className={styles.bar}>
        <div>
          <p className={styles.barPrice}>{formatPrice(trip.price)}</p>
          <p className={styles.barDates}>{formatDateRange(trip.startDate, trip.endDate)}</p>
        </div>
        <a href={isFull ? site.contact.whatsapp : mailto} className={styles.primary}>
          {isFull ? "Lista de espera" : "Reservar"}
        </a>
      </div>
    </>
  );
}

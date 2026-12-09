import SocialIcon from "@/components/icons/SocialIcon";
import { lowestPrice, type TravelPackage } from "@/data/packages";
import { site } from "@/data/site";
import { formatPrice } from "@/lib/format";
// Mismo diseño que la tarjeta de reserva de los viajes en grupo
import styles from "@/components/trips/BookingCard.module.css";

type PackageBookingCardProps = {
  pkg: TravelPackage;
};

function consultMailto(pkg: TravelPackage): string {
  const subject = `Consulta: ${pkg.destination} por libre`;
  const body = `Hola, Eva:\n\nMe interesa el viaje por libre a ${pkg.destination}.\n\nFechas aproximadas:\nAeropuerto de salida:\nNúmero de personas:\nHotel que me interesa:\n\nGracias.`;
  return `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Tarjeta de consulta para los viajes por libre: lateral en escritorio y barra inferior en móvil. */
export default function PackageBookingCard({ pkg }: PackageBookingCardProps) {
  const from = formatPrice(lowestPrice(pkg));
  const mailto = consultMailto(pkg);

  return (
    <>
      <div className={styles.card}>
        <p className={styles.status}>Viaje por libre</p>

        <p className={styles.price}>
          <span className={styles.priceFrom}>desde</span>
          {from}
        </p>
        <p className={styles.priceNote}>por persona, con vuelos y tasas incluidos</p>

        <dl className={styles.details}>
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
            <dd>{pkg.airline.replace("Vuelos ", "")}</dd>
          </div>
          <div>
            <dt>Salidas desde</dt>
            <dd>{pkg.airports.length} aeropuertos</dd>
          </div>
        </dl>

        <div className={styles.actions}>
          <a href={mailto} className={styles.primary}>
            Consultar mis fechas
          </a>
          <a
            href={site.contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.secondary}
          >
            <SocialIcon name="whatsapp" className={styles.icon} />
            Preguntar por WhatsApp
          </a>
        </div>

        <p className={styles.footnote}>
          Dinos tus fechas, aeropuerto y hotel, y te confirmamos el precio final. Precios sujetos a
          cambios y disponibilidad.
        </p>
      </div>

      {/* Barra fija inferior en móvil */}
      <div className={styles.bar}>
        <div>
          <p className={styles.barPrice}>desde {from}</p>
          <p className={styles.barDates}>{pkg.season}</p>
        </div>
        <a href={mailto} className={styles.primary}>
          Consultar
        </a>
      </div>
    </>
  );
}

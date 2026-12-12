import SocialIcon from "@/components/icons/SocialIcon";
import { lowestPrice, type TravelPackage } from "@/data/packages";
import { site } from "@/data/site";
import { formatPrice } from "@/lib/format";
// Mismo diseño que la tarjeta de reserva de los viajes en grupo
import styles from "@/components/trips/BookingCard.module.css";

type PackageBookingCardProps = {
  pkg: TravelPackage;
  /** Ya no se puede reservar: solo se ofrece preguntar por otras fechas. */
  expired?: boolean;
};

function consultMailto(pkg: TravelPackage): string {
  const name = pkg.title ?? pkg.destination;
  const subject = `Consulta: ${name}`;
  const body = `Hola, Eva:\n\nMe interesa "${name}" (${pkg.season}).\n\nFechas que me interesan:\n${pkg.airports ? "Aeropuerto de salida:\n" : ""}Número de personas:\n\nGracias.`;
  return `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Tarjeta de consulta de una escapada: lateral en escritorio y barra inferior en móvil. */
export default function PackageBookingCard({ pkg, expired = false }: PackageBookingCardProps) {
  const price = formatPrice(lowestPrice(pkg));
  const isFrom = pkg.priceIsFrom !== false;
  const mailto = consultMailto(pkg);
  const isCruise = Boolean(pkg.route);

  return (
    <>
      <div className={styles.card}>
        <p className={`${styles.status} ${expired ? styles.statusFull : ""}`}>
          {expired ? "Ya no disponible" : (pkg.tag ?? "Viaje por libre")}
        </p>

        <p className={styles.price}>
          {isFrom && <span className={styles.priceFrom}>desde</span>}
          {price}
        </p>
        <p className={styles.priceNote}>{pkg.priceNote ?? "por persona, con vuelos y tasas incluidos"}</p>

        <dl className={styles.details}>
          <div>
            <dt>Fechas</dt>
            <dd>{pkg.season}</dd>
          </div>
          <div>
            <dt>Duración</dt>
            <dd>
              {pkg.days} días, {pkg.nights} noches
            </dd>
          </div>
          <div>
            <dt>{isCruise ? "Barco" : "Vuelos"}</dt>
            <dd>{pkg.transport}</dd>
          </div>
          {pkg.board && (
            <div>
              <dt>Régimen</dt>
              <dd>{pkg.board}</dd>
            </div>
          )}
          {pkg.airports && pkg.airports.length > 1 && (
            <div>
              <dt>Salidas desde</dt>
              <dd>{pkg.airports.length} aeropuertos</dd>
            </div>
          )}
        </dl>

        <div className={styles.actions}>
          {!expired && (
            <a href={mailto} className={styles.primary}>
              Consultar disponibilidad
            </a>
          )}
          <a
            href={site.contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.secondary}
          >
            <SocialIcon name="whatsapp" className={styles.icon} />
            {expired ? "Preguntar por otras fechas" : "Preguntar por WhatsApp"}
          </a>
        </div>

        <p className={styles.footnote}>
          {pkg.departureInfo ? `${pkg.departureInfo}. ` : ""}Te confirmamos el precio final para
          tus fechas. Precios sujetos a cambios y disponibilidad.
        </p>
      </div>

      {/* Barra fija inferior en móvil */}
      {!expired && (
        <div className={styles.bar}>
          <div>
            <p className={styles.barPrice}>
              {isFrom && "desde "}
              {price}
            </p>
            <p className={styles.barDates}>{pkg.season}</p>
          </div>
          <a href={mailto} className={styles.primary}>
            Consultar
          </a>
        </div>
      )}
    </>
  );
}

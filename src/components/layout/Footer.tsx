import Link from "next/link";
import { legalNav, mainNav, site } from "@/data/site";
import { trips } from "@/data/trips";
import { formatDateRange } from "@/lib/format";
import CookieSettingsButton from "@/components/consent/CookieSettingsButton";
import SocialIcon from "@/components/icons/SocialIcon";
import Logo from "./Logo";
import styles from "./Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.top}`}>
        <div className={styles.intro}>
          <p className={styles.claim}>{site.claim}</p>
          <p className={styles.lead}>
            ¿Tienes un destino en mente o quieres unirte a una salida en grupo? Cuéntanos y te
            respondemos en persona.
          </p>
          <a
            href={site.contact.whatsapp}
            className={styles.cta}
            target="_blank"
            rel="noopener noreferrer"
          >
            <SocialIcon name="whatsapp" className={styles.ctaIcon} />
            Escribir por WhatsApp
          </a>
        </div>

        <div className={styles.columns}>
          <nav aria-labelledby="footer-viajes">
            <h2 id="footer-viajes" className={styles.heading}>
              Viajes de autor
            </h2>
            <ul className={styles.links}>
              {trips.map((trip) => (
                <li key={trip.slug}>
                  <Link href={`/viajes-de-autor/${trip.slug}`}>{trip.destination}</Link>
                  <span className={styles.dates}>
                    {formatDateRange(trip.startDate, trip.endDate)}
                  </span>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-agencia">
            <h2 id="footer-agencia" className={styles.heading}>
              La agencia
            </h2>
            <ul className={styles.links}>
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/contacto">Contacto</Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className={styles.heading}>Contacto</h2>
            <ul className={styles.links}>
              <li>
                <a href={`mailto:${site.contact.email}`} className={styles.contact}>
                  <SocialIcon name="mail" className={styles.contactIcon} />
                  {site.contact.email}
                </a>
              </li>
              <li>
                <a href={site.contact.phoneHref} className={styles.contact}>
                  <SocialIcon name="phone" className={styles.contactIcon} />
                  {site.contact.phone}
                </a>
              </li>
            </ul>
            <ul className={styles.social} aria-label="Redes sociales">
              {site.social.map((item) => (
                <li key={item.network}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    <SocialIcon name={item.network} />
                    <span className="sr-only">{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <Logo light />
        <p className={styles.copy}>© {year} {site.name}</p>
        <nav aria-label="Información legal">
          <ul className={styles.legal}>
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
            <li>
              <CookieSettingsButton variant="link" />
            </li>
          </ul>
        </nav>
        <p className={styles.credit}>
          Diseño y desarrollo:{" "}
          <a href={site.developer.url} target="_blank" rel="noopener noreferrer">
            {site.developer.name}
          </a>
        </p>
      </div>
    </footer>
  );
}

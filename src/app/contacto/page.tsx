import type { Metadata } from "next";
import ContactForm from "@/components/forms/ContactForm";
import Faq from "@/components/home/Faq";
import SocialIcon from "@/components/icons/SocialIcon";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { site } from "@/data/site";
import { getAvailablePackages } from "@/data/packages";
import { getUpcomingTrips } from "@/data/trips";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Escríbenos por WhatsApp, email o teléfono, o usa el formulario. Te respondemos personalmente.",
  alternates: { canonical: "/contacto" },
};

const channels = [
  {
    icon: "whatsapp" as const,
    title: "WhatsApp",
    text: "La forma más rápida de hablar con nosotros.",
    href: site.contact.whatsapp,
    label: "Abrir chat",
    external: true,
  },
  {
    icon: "mail" as const,
    title: "Email",
    text: site.contact.email,
    href: `mailto:${site.contact.email}`,
    label: "Escribir un email",
    external: false,
  },
  {
    icon: "phone" as const,
    title: "Teléfono",
    text: site.contact.phone,
    href: site.contact.phoneHref,
    label: "Llamar",
    external: false,
  },
];

export default function ContactPage() {
  const instagram = site.social.find((item) => item.network === "instagram");

  return (
    <>
      <section className={styles.header}>
        <div className="container">
          <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Contacto" }]} />
          <h1 className={styles.title}>Hablemos</h1>
          <p className={styles.lead}>
            ¿Tienes dudas sobre un viaje o una idea que quieres hacer realidad? Escríbenos por donde
            te resulte más cómodo y te responderemos personalmente.
          </p>
        </div>
      </section>

      <section className={styles.main}>
        <div className={`container ${styles.layout}`}>
          <ul className={styles.channels}>
            {channels.map((channel) => (
              <li key={channel.title}>
                <a
                  href={channel.href}
                  className={styles.channel}
                  {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  <span className={styles.channelIcon}>
                    <SocialIcon name={channel.icon} />
                  </span>
                  <span>
                    <span className={styles.channelTitle}>{channel.title}</span>
                    <span className={styles.channelText}>{channel.text}</span>
                    <span className={styles.channelAction}>{channel.label}</span>
                  </span>
                </a>
              </li>
            ))}
            {instagram && (
              <li>
                <a
                  href={instagram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.channel}
                >
                  <span className={styles.channelIcon}>
                    <SocialIcon name="instagram" />
                  </span>
                  <span>
                    <span className={styles.channelTitle}>Instagram</span>
                    <span className={styles.channelText}>@ullassa.travel</span>
                    <span className={styles.channelAction}>Ver fotos de los viajes</span>
                  </span>
                </a>
              </li>
            )}
          </ul>

          <div className={styles.formCard}>
            <h2 className={styles.formTitle}>Envíanos un mensaje</h2>
            <ContactForm
              kind="contacto"
              subjectOptions={[
                ...getUpcomingTrips().map((trip) => ({
                  value: trip.title,
                  label: `${trip.destination}: ${trip.subtitle}`,
                })),
                ...getAvailablePackages().map((pkg) => ({
                  value: pkg.title ?? pkg.destination,
                  label: `${pkg.title ?? pkg.destination} (escapada)`,
                })),
              ]}
            />
          </div>
        </div>
      </section>

      <Faq />
    </>
  );
}

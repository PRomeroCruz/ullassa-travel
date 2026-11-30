"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { site } from "@/data/site";
import { trips } from "@/data/trips";
import { validateContact, type ContactPayload, type FormKind } from "@/lib/contact";
import styles from "./ContactForm.module.css";

type ContactFormProps = {
  kind: FormKind;
};

type Status = "idle" | "sending" | "sent" | "error";

const BUDGETS = [
  "Menos de 1.500 €",
  "1.500 € – 2.500 €",
  "2.500 € – 4.000 €",
  "Más de 4.000 €",
  "Aún no lo sé",
];

/**
 * Formulario reutilizable para Contacto y Viajes a medida.
 * Valida en el navegador y en el servidor con las mismas reglas (src/lib/contact.ts).
 */
export default function ContactForm({ kind }: ContactFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");

  const isCustom = kind === "medida";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload: ContactPayload = {
      kind,
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      subject: String(formData.get("subject") ?? ""),
      dates: String(formData.get("dates") ?? ""),
      travelers: String(formData.get("travelers") ?? ""),
      budget: String(formData.get("budget") ?? ""),
      message: String(formData.get("message") ?? ""),
      privacy: formData.get("privacy") === "on",
      website: String(formData.get("website") ?? ""),
    };

    const clientErrors = validateContact(payload);
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) {
      // Llevar el foco al primer campo con error
      const first = Object.keys(clientErrors)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    setServerError("");

    try {
      const response = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (!response.ok || !result.ok) {
        if (result.errors) setErrors(result.errors);
        throw new Error(result.error ?? "Error al enviar");
      }

      setStatus("sent");
      form.reset();
    } catch (error) {
      setStatus("error");
      setServerError(error instanceof Error ? error.message : "Error al enviar");
    }
  }

  if (status === "sent") {
    return (
      <div className={styles.success} role="status">
        <p className={styles.successTitle}>Mensaje enviado</p>
        <p>
          Gracias por escribirnos. Te responderemos personalmente lo antes posible.
        </p>
        <button type="button" className={styles.link} onClick={() => setStatus("idle")}>
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  const fieldError = (name: string) =>
    errors[name] ? (
      <p id={`${kind}-${name}-error`} className={styles.error}>
        {errors[name]}
      </p>
    ) : null;

  const describedBy = (name: string) => (errors[name] ? `${kind}-${name}-error` : undefined);

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor={`${kind}-name`}>Nombre</label>
          <input
            id={`${kind}-name`}
            name="name"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
          />
          {fieldError("name")}
        </div>
        <div className={styles.field}>
          <label htmlFor={`${kind}-email`}>Email</label>
          <input
            id={`${kind}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy("email")}
          />
          {fieldError("email")}
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor={`${kind}-phone`}>
            Teléfono <span className={styles.optional}>(opcional)</span>
          </label>
          <input id={`${kind}-phone`} name="phone" type="tel" autoComplete="tel" />
        </div>

        {isCustom ? (
          <div className={styles.field}>
            <label htmlFor={`${kind}-subject`}>¿A dónde te gustaría ir?</label>
            <input
              id={`${kind}-subject`}
              name="subject"
              placeholder="Japón, Costa Rica, aún no lo sé…"
            />
          </div>
        ) : (
          <div className={styles.field}>
            <label htmlFor={`${kind}-subject`}>Sobre qué nos escribes</label>
            <select id={`${kind}-subject`} name="subject" defaultValue="">
              <option value="">Elige una opción</option>
              {trips.map((trip) => (
                <option key={trip.slug} value={trip.title}>
                  {trip.destination}: {trip.subtitle}
                </option>
              ))}
              <option value="Viaje a medida">Un viaje a medida</option>
              <option value="Otra consulta">Otra consulta</option>
            </select>
          </div>
        )}
      </div>

      {isCustom && (
        <div className={styles.row3}>
          <div className={styles.field}>
            <label htmlFor={`${kind}-dates`}>Fechas aproximadas</label>
            <input id={`${kind}-dates`} name="dates" placeholder="Agosto de 2027" />
          </div>
          <div className={styles.field}>
            <label htmlFor={`${kind}-travelers`}>Viajeros</label>
            <input
              id={`${kind}-travelers`}
              name="travelers"
              inputMode="numeric"
              placeholder="2 adultos"
            />
          </div>
          <div className={styles.field}>
            <label htmlFor={`${kind}-budget`}>Presupuesto por persona</label>
            <select id={`${kind}-budget`} name="budget" defaultValue="">
              <option value="">Elige</option>
              {BUDGETS.map((budget) => (
                <option key={budget}>{budget}</option>
              ))}
            </select>
          </div>
        </div>
      )}

      <div className={styles.field}>
        <label htmlFor={`${kind}-message`}>
          {isCustom ? "Cuéntanos cómo imaginas el viaje" : "Mensaje"}
        </label>
        <textarea
          id={`${kind}-message`}
          name="message"
          rows={6}
          required
          placeholder={
            isCustom
              ? "Qué os apetece vivir, ritmo, tipo de alojamiento, si viajáis con niños…"
              : undefined
          }
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy("message")}
        />
        {fieldError("message")}
      </div>

      {/* Campo trampa para bots: oculto a personas y lectores de pantalla */}
      <div className={styles.trap} aria-hidden="true">
        <label htmlFor={`${kind}-website`}>No rellenes este campo</label>
        <input id={`${kind}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={styles.checkbox}>
        <input
          id={`${kind}-privacy`}
          name="privacy"
          type="checkbox"
          aria-invalid={Boolean(errors.privacy)}
          aria-describedby={describedBy("privacy")}
        />
        <label htmlFor={`${kind}-privacy`}>
          He leído y acepto la{" "}
          <Link href="/politica-de-privacidad" target="_blank">
            política de privacidad
          </Link>
          . Usaremos tus datos solo para responder a tu mensaje.
        </label>
      </div>
      {fieldError("privacy")}

      {status === "error" && (
        <div className={styles.serverError} role="alert">
          <p>
            {serverError.replace(/\.$/, "")}. Puedes escribirnos directamente a{" "}
            <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a> o{" "}
            <a href={site.contact.whatsapp} target="_blank" rel="noopener noreferrer">
              por WhatsApp
            </a>
            .
          </p>
        </div>
      )}

      <button type="submit" className={styles.submit} disabled={status === "sending"}>
        {status === "sending" ? "Enviando…" : isCustom ? "Enviar mi idea de viaje" : "Enviar mensaje"}
      </button>
    </form>
  );
}

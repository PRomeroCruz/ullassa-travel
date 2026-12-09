"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { site } from "@/data/site";
import { validateContact, type ContactPayload, type FormKind } from "@/lib/contact";
import styles from "./ContactForm.module.css";

type Option = { value: string; label: string };

type ContactFormProps = {
  kind: FormKind;
  /** Contacto: opciones del desplegable "Sobre qué nos escribes" (los viajes vienen del servidor). */
  subjectOptions?: Option[];
  /** Viaje: nombre del viaje al que se apunta. */
  tripTitle?: string;
  /** Viaje con varias salidas: fechas para elegir. */
  departureOptions?: Option[];
};

type Status = "idle" | "sending" | "sent" | "error";

const BUDGETS = [
  "Menos de 1.500 €",
  "1.500 € – 2.500 €",
  "2.500 € – 4.000 €",
  "Más de 4.000 €",
  "Aún no lo sé",
];

const SUBMIT_LABEL: Record<FormKind, string> = {
  contacto: "Enviar mensaje",
  medida: "Enviar mi idea de viaje",
  viaje: "Quiero que Eva me escriba",
};

const SUCCESS_TEXT: Record<FormKind, string> = {
  contacto: "Gracias por escribirnos. Te responderemos personalmente lo antes posible.",
  medida: "Gracias por contarnos tu idea. Te responderemos personalmente lo antes posible.",
  viaje: "Gracias. Eva te escribirá personalmente para que habléis del viaje. Esto todavía no es una reserva.",
};

/**
 * Formulario reutilizable: contacto, viajes a medida y "apuntarme" a un viaje.
 * Valida en el navegador y en el servidor con las mismas reglas (src/lib/contact.ts).
 */
export default function ContactForm({
  kind,
  subjectOptions = [],
  tripTitle,
  departureOptions = [],
}: ContactFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const field = (name: string) => String(formData.get(name) ?? "");

    const payload: ContactPayload = {
      kind,
      name: field("name"),
      email: field("email"),
      phone: field("phone"),
      subject: kind === "viaje" ? tripTitle : field("subject"),
      dates: field("dates"),
      travelers: field("travelers"),
      budget: field("budget"),
      message: field("message"),
      privacy: formData.get("privacy") === "on",
      website: field("website"),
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
        <p>{SUCCESS_TEXT[kind]}</p>
        <button type="button" className={styles.link} onClick={() => setStatus("idle")}>
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  const id = (name: string) => `${kind}-${name}`;
  const errorId = (name: string) => (errors[name] ? `${kind}-${name}-error` : undefined);
  const fieldError = (name: string) =>
    errors[name] ? (
      <p id={`${kind}-${name}-error`} className={styles.error}>
        {errors[name]}
      </p>
    ) : null;

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor={id("name")}>Nombre</label>
          <input
            id={id("name")}
            name="name"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errorId("name")}
          />
          {fieldError("name")}
        </div>
        <div className={styles.field}>
          <label htmlFor={id("email")}>Email</label>
          <input
            id={id("email")}
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errorId("email")}
          />
          {fieldError("email")}
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor={id("phone")}>
            Teléfono <span className={styles.optional}>(opcional)</span>
          </label>
          <input id={id("phone")} name="phone" type="tel" autoComplete="tel" />
        </div>

        {kind === "medida" && (
          <div className={styles.field}>
            <label htmlFor={id("subject")}>¿A dónde te gustaría ir?</label>
            <input id={id("subject")} name="subject" placeholder="Japón, Costa Rica, aún no lo sé…" />
          </div>
        )}

        {kind === "contacto" && (
          <div className={styles.field}>
            <label htmlFor={id("subject")}>Sobre qué nos escribes</label>
            <select id={id("subject")} name="subject" defaultValue="">
              <option value="">Elige una opción</option>
              {subjectOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
              <option value="Viaje a medida">Un viaje a medida</option>
              <option value="Otra consulta">Otra consulta</option>
            </select>
          </div>
        )}

        {kind === "viaje" && (
          <div className={styles.field}>
            <label htmlFor={id("travelers")}>¿Cuántas personas?</label>
            <input id={id("travelers")} name="travelers" inputMode="numeric" placeholder="1" />
          </div>
        )}
      </div>

      {kind === "viaje" && departureOptions.length > 1 && (
        <div className={styles.field}>
          <label htmlFor={id("dates")}>¿Qué salida te interesa?</label>
          <select id={id("dates")} name="dates" defaultValue="">
            <option value="">Aún no lo sé</option>
            {departureOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      )}

      {kind === "medida" && (
        <div className={styles.row3}>
          <div className={styles.field}>
            <label htmlFor={id("dates")}>Fechas aproximadas</label>
            <input id={id("dates")} name="dates" placeholder="Agosto de 2027" />
          </div>
          <div className={styles.field}>
            <label htmlFor={id("travelers")}>Viajeros</label>
            <input id={id("travelers")} name="travelers" placeholder="2 adultos" />
          </div>
          <div className={styles.field}>
            <label htmlFor={id("budget")}>Presupuesto por persona</label>
            <select id={id("budget")} name="budget" defaultValue="">
              <option value="">Elige</option>
              {BUDGETS.map((budget) => (
                <option key={budget}>{budget}</option>
              ))}
            </select>
          </div>
        </div>
      )}

      <div className={styles.field}>
        <label htmlFor={id("message")}>
          {kind === "medida" && "Cuéntanos cómo imaginas el viaje"}
          {kind === "contacto" && "Mensaje"}
          {kind === "viaje" && (
            <>
              ¿Algo que quieras contarle a Eva? <span className={styles.optional}>(opcional)</span>
            </>
          )}
        </label>
        <textarea
          id={id("message")}
          name="message"
          rows={kind === "viaje" ? 3 : 6}
          required={kind !== "viaje"}
          placeholder={
            kind === "medida"
              ? "Qué os apetece vivir, ritmo, tipo de alojamiento, si viajáis con niños…"
              : undefined
          }
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errorId("message")}
        />
        {fieldError("message")}
      </div>

      {/* Campo trampa para bots: oculto a personas y lectores de pantalla */}
      <div className={styles.trap} aria-hidden="true">
        <label htmlFor={id("website")}>No rellenes este campo</label>
        <input id={id("website")} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={styles.checkbox}>
        <input
          id={id("privacy")}
          name="privacy"
          type="checkbox"
          aria-invalid={Boolean(errors.privacy)}
          aria-describedby={errorId("privacy")}
        />
        <label htmlFor={id("privacy")}>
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
        {status === "sending" ? "Enviando…" : SUBMIT_LABEL[kind]}
      </button>
    </form>
  );
}

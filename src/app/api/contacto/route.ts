import { NextResponse } from "next/server";
import { site } from "@/data/site";
import { validateContact, type ContactPayload } from "@/lib/contact";

/**
 * Recibe los formularios de la web y los envía por email a la agencia con Resend.
 *
 * Variables de entorno (ver .env.example):
 * - RESEND_API_KEY: clave de https://resend.com
 * - CONTACT_EMAIL: dónde llegan los mensajes (por defecto, el email de la agencia)
 * - CONTACT_FROM: remitente verificado en Resend
 */
export async function POST(request: Request) {
  const data = (await request.json().catch(() => null)) as Partial<ContactPayload> | null;

  if (!data) {
    return NextResponse.json({ ok: false, error: "Petición no válida." }, { status: 400 });
  }

  // Si un bot rellena el campo trampa, fingimos éxito y no enviamos nada
  if (data.website) {
    return NextResponse.json({ ok: true });
  }

  const errors = validateContact(data);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("[contacto] Falta RESEND_API_KEY: el mensaje no se ha enviado.");
    return NextResponse.json(
      { ok: false, error: "El envío de formularios aún no está configurado." },
      { status: 503 },
    );
  }

  const subjects: Record<string, string> = {
    medida: `Viaje a medida: ${data.subject || "destino por decidir"} (${data.name})`,
    viaje: `Quiere apuntarse: ${data.subject} (${data.name})`,
    contacto: `Consulta web: ${data.subject || "general"} (${data.name})`,
  };
  const subject = subjects[data.kind ?? "contacto"] ?? subjects.contacto;
  const subjectLabel = { medida: "Destino", viaje: "Viaje", contacto: "Asunto" }[data.kind ?? "contacto"];

  const optional = (label: string, value?: string) => (value ? [`${label}: ${value}`] : []);
  const lines = [
    `Nombre: ${data.name}`,
    `Email: ${data.email}`,
    ...optional("Teléfono", data.phone),
    ...optional(subjectLabel ?? "Asunto", data.subject),
    ...optional(data.kind === "viaje" ? "Salida" : "Fechas aproximadas", data.dates),
    ...optional("Viajeros", data.travelers),
    ...optional("Presupuesto por persona", data.budget),
    "",
    data.message || "(Sin mensaje)",
  ];

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "Web Ullassa <onboarding@resend.dev>",
      to: [process.env.CONTACT_EMAIL ?? site.contact.email],
      reply_to: data.email,
      subject,
      text: lines.join("\n"),
    }),
  });

  if (!response.ok) {
    console.error("[contacto] Resend respondió", response.status, await response.text());
    return NextResponse.json(
      { ok: false, error: "No hemos podido enviar el mensaje." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}

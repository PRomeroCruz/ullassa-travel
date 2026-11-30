/**
 * Tipos y validación del formulario, compartidos entre el navegador y el servidor.
 */

export type FormKind = "contacto" | "medida";

export type ContactPayload = {
  kind: FormKind;
  name: string;
  email: string;
  phone?: string;
  /** Contacto: tema de la consulta. A medida: destino o destinos. */
  subject?: string;
  /** Solo "a medida" */
  dates?: string;
  travelers?: string;
  budget?: string;
  message: string;
  privacy: boolean;
  /** Campo trampa para bots: los humanos no lo ven ni lo rellenan. */
  website?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Devuelve un mensaje de error por campo, o un objeto vacío si todo está bien. */
export function validateContact(data: Partial<ContactPayload>): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!data.name || data.name.trim().length < 2) {
    errors.name = "Escribe tu nombre.";
  }
  if (!data.email || !EMAIL_PATTERN.test(data.email.trim())) {
    errors.email = "Escribe un email válido, por ejemplo nombre@correo.com.";
  }
  if (!data.message || data.message.trim().length < 10) {
    errors.message = "Cuéntanos un poco más (mínimo 10 caracteres).";
  }
  if (data.message && data.message.length > 4000) {
    errors.message = "El mensaje es demasiado largo (máximo 4.000 caracteres).";
  }
  if (!data.privacy) {
    errors.privacy = "Necesitamos tu permiso para responderte.";
  }

  return errors;
}

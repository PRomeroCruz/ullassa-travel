import type { Metadata } from "next";
import CookieSettingsButton from "@/components/consent/CookieSettingsButton";
import LegalPage from "@/components/legal/LegalPage";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Política de cookies",
  alternates: { canonical: "/politica-de-cookies" },
};

export default function CookiesPage() {
  return (
    <LegalPage title="Política de cookies">
      <h2>1. Qué son las cookies</h2>
      <p>
        Las cookies son pequeños archivos que una web guarda en tu navegador para recordar
        información sobre tu visita. Algunas son necesarias para que la web funcione; otras, como
        las de analítica, solo se usan si las aceptas.
      </p>

      <h2>2. Qué usamos en esta web</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Nombre</th>
            <th scope="col">Tipo</th>
            <th scope="col">Para qué</th>
            <th scope="col">Duración</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>ullassa-consent</td>
            <td>Necesaria (almacenamiento local)</td>
            <td>Recordar si has aceptado o rechazado la analítica.</td>
            <td>Hasta que la borres</td>
          </tr>
          <tr>
            <td>_ga, _ga_*</td>
            <td>Analítica (Google Analytics)</td>
            <td>Saber cuántas personas visitan la web y qué páginas consultan, de forma estadística.</td>
            <td>2 años</td>
          </tr>
        </tbody>
      </table>
      <p>
        Las cookies de analítica <strong>solo se instalan si las aceptas</strong> en el aviso que
        aparece al entrar. Las tipografías se sirven desde nuestro propio servidor, sin cookies de
        terceros. Los enlaces a WhatsApp, Instagram, Facebook o TikTok solo te llevan a esas webs,
        que aplican sus propias políticas.
      </p>

      <h2>3. Cómo cambiar tu elección</h2>
      <p>Puedes cambiar tu decisión cuando quieras:</p>
      <p>
        <CookieSettingsButton />
      </p>
      <p>
        También puedes borrar o bloquear las cookies desde la configuración de tu navegador (Chrome,
        Safari, Firefox o Edge).
      </p>

      <h2>4. Responsable</h2>
      <p>
        {site.legal.owner} ({site.legal.tradeName}). Para cualquier duda, escribe a{" "}
        <a href={`mailto:${site.legal.privacyEmail}`}>{site.legal.privacyEmail}</a>.
      </p>
    </LegalPage>
  );
}

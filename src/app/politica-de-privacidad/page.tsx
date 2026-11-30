import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/legal/LegalPage";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
  alternates: { canonical: "/politica-de-privacidad" },
};

export default function PrivacyPage() {
  const { legal } = site;

  return (
    <LegalPage title="Política de privacidad">
      <h2>1. Responsable del tratamiento</h2>
      <p>
        <strong>{legal.owner}</strong>, con nombre comercial {legal.tradeName} ({legal.license}),
        NIF {legal.nif} y domicilio en {legal.address}. Para cualquier cuestión sobre tus datos
        puedes escribir a <a href={`mailto:${legal.privacyEmail}`}>{legal.privacyEmail}</a>.
      </p>

      <h2>2. Qué datos tratamos y para qué</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Finalidad</th>
            <th scope="col">Base legal</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              Responder a las consultas que nos envías por el formulario, email, teléfono o WhatsApp
              (nombre, email, teléfono y lo que nos cuentes en el mensaje).
            </td>
            <td>Aplicación de medidas precontractuales a petición tuya e interés legítimo.</td>
          </tr>
          <tr>
            <td>Preparar presupuestos, gestionar reservas y prestar los servicios contratados.</td>
            <td>Ejecución del contrato y cumplimiento de obligaciones legales.</td>
          </tr>
          <tr>
            <td>Enviarte novedades y propuestas de viaje.</td>
            <td>
              Tu consentimiento o, si ya has sido cliente, el interés legítimo previsto en la LSSI-CE.
            </td>
          </tr>
          <tr>
            <td>Publicar testimonios o fotos de viajes en la web y en redes sociales.</td>
            <td>Tu consentimiento expreso, que puedes retirar cuando quieras.</td>
          </tr>
          <tr>
            <td>Medir de forma estadística el uso de la web.</td>
            <td>
              Tu consentimiento, a través del{" "}
              <Link href="/politica-de-cookies">aviso de cookies</Link>.
            </td>
          </tr>
        </tbody>
      </table>

      <h2>3. Cuánto tiempo los conservamos</h2>
      <ul>
        <li>Consultas: el tiempo necesario para atenderlas.</li>
        <li>Presupuestos y reservas: mientras dure la relación y los plazos que exija la ley.</li>
        <li>Comunicaciones comerciales: hasta que retires tu consentimiento.</li>
      </ul>
      <p>Pasado ese tiempo, los datos se bloquean y después se eliminan de forma segura.</p>

      <h2>4. Con quién los compartimos</h2>
      <p>
        No vendemos tus datos. Solo los comunicamos a proveedores que nos prestan un servicio y a
        los prestadores necesarios para organizar tu viaje (alojamientos, guías, transportes,
        aseguradoras), siempre con las garantías exigidas por la ley. Entre otros:
      </p>
      <ul>
        <li>Alojamiento de la web y envío de los formularios por email (Resend).</li>
        <li>Correo electrónico de la agencia.</li>
        <li>WhatsApp Business, como canal de comunicación.</li>
        <li>Google Analytics, solo si aceptas las cookies de analítica.</li>
      </ul>

      <h2>5. Transferencias internacionales</h2>
      <p>
        Algunos de estos proveedores pueden estar fuera del Espacio Económico Europeo, sobre todo en
        Estados Unidos. En esos casos, las transferencias se amparan en el Marco de Privacidad de
        Datos UE–EE. UU. o en las cláusulas contractuales tipo de la Comisión Europea.
      </p>

      <h2>6. Tus derechos</h2>
      <p>
        Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación del
        tratamiento y portabilidad escribiendo a{" "}
        <a href={`mailto:${legal.privacyEmail}`}>{legal.privacyEmail}</a>. Indica tu nombre, el
        derecho que quieres ejercer y adjunta un documento que acredite tu identidad.
      </p>
      <p>
        Si consideras que no hemos atendido bien tu solicitud, puedes reclamar ante la{" "}
        <a href="https://www.aepd.es/" target="_blank" rel="noopener noreferrer">
          Agencia Española de Protección de Datos
        </a>
        .
      </p>
    </LegalPage>
  );
}

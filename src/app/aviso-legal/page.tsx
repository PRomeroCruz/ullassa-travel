import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/legal/LegalPage";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Aviso legal",
  alternates: { canonical: "/aviso-legal" },
};

export default function LegalNoticePage() {
  const { legal, contact } = site;

  return (
    <LegalPage title="Aviso legal">
      <h2>1. Datos identificativos</h2>
      <p>
        En cumplimiento de la Ley 34/2002, de Servicios de la Sociedad de la Información y de
        Comercio Electrónico (LSSI-CE), estos son los datos del titular de este sitio web:
      </p>
      <dl>
        <div>
          <dt>Titular</dt>
          <dd>{legal.owner}</dd>
        </div>
        <div>
          <dt>Nombre comercial</dt>
          <dd>{legal.tradeName}</dd>
        </div>
        <div>
          <dt>NIF</dt>
          <dd>{legal.nif}</dd>
        </div>
        <div>
          <dt>Domicilio</dt>
          <dd>{legal.address}</dd>
        </div>
        <div>
          <dt>Agencia de viajes</dt>
          <dd>{legal.license}</dd>
        </div>
        <div>
          <dt>Email</dt>
          <dd>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </dd>
        </div>
        <div>
          <dt>Teléfono</dt>
          <dd>{contact.phone}</dd>
        </div>
      </dl>

      <h2>2. Objeto</h2>
      <p>
        Este aviso legal regula el acceso y el uso del sitio web {site.url.replace("https://", "")}.
        Navegar por él implica aceptar estas condiciones. El titular puede modificarlas en cualquier
        momento; la versión vigente será siempre la publicada en esta página.
      </p>

      <h2>3. Finalidad del sitio web</h2>
      <p>
        La web informa sobre los viajes de autor y los viajes a medida de {legal.tradeName} y
        permite enviar consultas. No es posible contratar ni pagar viajes desde la web: las
        reservas se formalizan de forma personalizada y se rigen por las{" "}
        <Link href="/condiciones-generales">condiciones generales</Link> y por la documentación de
        cada viaje.
      </p>

      <h2>4. Condiciones de uso</h2>
      <p>
        Te comprometes a usar la web de forma lícita y a no realizar acciones que puedan dañarla,
        introducir virus, acceder sin autorización a sus sistemas o utilizar sus contenidos con
        fines comerciales sin permiso.
      </p>

      <h2>5. Propiedad intelectual e industrial</h2>
      <p>
        Los textos, el logotipo, el diseño y las fotografías propias de esta web pertenecen al
        titular o se usan con licencia. Algunas fotografías de destinos proceden de Unsplash y se
        usan según su licencia. No está permitido reproducir, distribuir ni modificar los contenidos
        sin autorización previa y por escrito.
      </p>

      <h2>6. Responsabilidad</h2>
      <p>
        El titular trabaja para que la información sea correcta y esté actualizada, pero no puede
        garantizar la ausencia total de errores ni la disponibilidad continua de la web. Precios,
        fechas e itinerarios son orientativos hasta su confirmación en la documentación del viaje.
      </p>

      <h2>7. Enlaces externos y colaboradores</h2>
      <p>
        La web contiene enlaces a sitios de terceros sobre los que el titular no tiene control.
        Algunos enlaces a colaboradores (seguros de viaje y eSIM) son de afiliación: si contratas a
        través de ellos, {legal.tradeName} puede recibir una comisión, sin coste adicional para ti.
      </p>

      <h2>8. Protección de datos y cookies</h2>
      <p>
        El tratamiento de tus datos personales se explica en la{" "}
        <Link href="/politica-de-privacidad">política de privacidad</Link>, y el uso de cookies, en
        la <Link href="/politica-de-cookies">política de cookies</Link>.
      </p>

      <h2>9. Hojas de reclamaciones</h2>
      <p>
        Como agencia de viajes, {legal.tradeName} dispone de hojas oficiales de reclamaciones a
        disposición de los clientes. También puedes enviar tu reclamación a{" "}
        <a href={`mailto:${contact.email}`}>{contact.email}</a> o por correo postal a la dirección
        indicada arriba.
      </p>

      <h2>10. Legislación aplicable</h2>
      <p>
        Este aviso legal se rige por la legislación española. Cualquier conflicto se someterá a los
        juzgados y tribunales que correspondan según la normativa de protección de consumidores.
      </p>
    </LegalPage>
  );
}

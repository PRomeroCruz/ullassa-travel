import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/legal/LegalPage";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Condiciones generales",
  alternates: { canonical: "/condiciones-generales" },
};

export default function TermsPage() {
  const { legal, contact } = site;

  return (
    <LegalPage title="Condiciones generales">
      <p>
        Estas condiciones se aplican a los viajes organizados por {legal.tradeName} y se completan
        con la información precontractual y contractual que recibes antes de reservar cada viaje.
        Si hay diferencias, prevalece lo indicado en la documentación de ese viaje.
      </p>

      <h2>1. Organizador</h2>
      <p>
        {legal.tradeName}, agencia de viajes legalmente habilitada ({legal.license}), cuyo titular es{" "}
        {legal.owner}, NIF {legal.nif}, con domicilio en {legal.address}.
      </p>

      <h2>2. Reserva</h2>
      <p>
        Puedes solicitar tu plaza por la web, por email, por teléfono o por WhatsApp. La reserva
        queda formalizada cuando {legal.tradeName} acepta expresamente tu solicitud, aceptas estas
        condiciones y realizas el pago indicado. Antes de cualquier pago te explicamos las
        condiciones concretas de ese viaje.
      </p>

      <h2>3. Precio y pagos</h2>
      <ul>
        <li>Los precios publicados son por persona, en habitación doble e incluyen impuestos.</li>
        <li>Los vuelos no están incluidos salvo que se indique lo contrario.</li>
        <li>
          El importe de la señal y los plazos de pago se detallan en la documentación de cada viaje.
        </li>
      </ul>

      <h2>4. Si cancelas tu viaje</h2>
      <p>
        Puedes desistir del viaje en cualquier momento antes de la salida. En ese caso tendrás que
        abonar los gastos de gestión y las penalizaciones que apliquen los proveedores. Los motivos
        personales no dan derecho automático a la devolución, por lo que te recomendamos contratar
        un seguro de cancelación.
      </p>

      <h2>5. Grupo mínimo y cancelación por el organizador</h2>
      <p>
        Los viajes en grupo necesitan un número mínimo de participantes, que se indica en la ficha
        de cada viaje. Si no se alcanza, {legal.tradeName} puede cancelar la salida avisándote con la
        antelación que establece la normativa de viajes combinados, y te devolverá las cantidades
        abonadas.
      </p>

      <h2>6. Seguros</h2>
      <p>
        Algunos viajes exigen un seguro de asistencia, repatriación o cancelación. Las coberturas
        dependen de la póliza de cada aseguradora; contratar un seguro no garantiza por sí mismo el
        reembolso de todos los gastos.
      </p>

      <h2>7. Documentación</h2>
      <p>
        Cada viajero es responsable de llevar su documentación en regla (pasaporte, visados) y de
        cumplir los requisitos de entrada y sanitarios de los países de destino y de tránsito.
      </p>

      <h2>8. Reclamaciones</h2>
      <p>
        Si surge cualquier incidencia durante el viaje, comunícala lo antes posible para poder
        solucionarla. Dispones de hojas oficiales de reclamaciones y puedes escribirnos a{" "}
        <a href={`mailto:${contact.email}`}>{contact.email}</a>.
      </p>

      <h2>9. Legislación aplicable</h2>
      <p>
        Estas condiciones se rigen por la legislación española y, en particular, por la normativa
        de protección de consumidores y de viajes combinados. Más información en el{" "}
        <Link href="/aviso-legal">aviso legal</Link>.
      </p>
    </LegalPage>
  );
}

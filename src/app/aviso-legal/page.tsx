import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";
import { PHARMACY_INFO } from "@/data/pharmacy";

export const metadata: Metadata = {
  title: "Aviso Legal",
};

export default function AvisoLegalPage() {
  return (
    <LegalLayout title="Aviso Legal">
      <p>
        En cumplimiento de la Ley 34/2002, de 11 de julio, de Servicios de la
        Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se
        informa que este sitio web pertenece a{" "}
        <strong>{PHARMACY_INFO.name}</strong>.
      </p>
      <ul className="list-disc space-y-1.5 pl-5">
        <li>
          <strong>Titular:</strong> {PHARMACY_INFO.legalHolder}
        </li>
        <li>
          <strong>NIF:</strong> {PHARMACY_INFO.nif}
        </li>
        <li>
          <strong>Domicilio:</strong> {PHARMACY_INFO.address}
        </li>
        <li>
          <strong>Correo electrónico:</strong> {PHARMACY_INFO.email}
        </li>
        <li>
          <strong>Teléfono:</strong> {PHARMACY_INFO.phone}
        </li>
      </ul>
      <p>
        Este sitio web tiene carácter meramente informativo y de atención al
        público. No se realiza venta online de medicamentos ni de productos de
        parafarmacia a través de esta página.
      </p>
    </LegalLayout>
  );
}

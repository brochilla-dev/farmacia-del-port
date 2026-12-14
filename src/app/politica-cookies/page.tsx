import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";
import { PHARMACY_INFO } from "@/data/pharmacy";

export const metadata: Metadata = {
  title: "Política de Cookies",
};

export default function PoliticaCookiesPage() {
  return (
    <LegalLayout title="Política de Cookies">
      <p>
        El sitio web de <strong>{PHARMACY_INFO.name}</strong> utiliza únicamente
        cookies técnicas estrictamente necesarias para el funcionamiento básico
        de la página.
      </p>
      <p>
        Actualmente no empleamos cookies publicitarias ni de seguimiento
        analítico de terceros. Si en el futuro se incorporase analítica web o
        mapas incrustados con cookies propias de terceros, se actualizará esta
        política y se habilitará el panel de consentimiento correspondiente.
      </p>
    </LegalLayout>
  );
}

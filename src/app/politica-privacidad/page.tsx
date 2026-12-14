import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";
import { PHARMACY_INFO } from "@/data/pharmacy";

export const metadata: Metadata = {
  title: "Política de Privacidad",
};

export default function PoliticaPrivacidadPage() {
  return (
    <LegalLayout title="Política de Privacidad">
      <p>
        De conformidad con el Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica
        3/2018 (LOPDGDD), te informamos sobre el tratamiento de los datos
        personales recogidos a través del formulario de contacto de{" "}
        <strong>{PHARMACY_INFO.name}</strong>.
      </p>
      <h2 className="pt-2 text-base font-bold text-foreground">
        1. Responsable del tratamiento
      </h2>
      <p>
        {PHARMACY_INFO.legalHolder} · {PHARMACY_INFO.address} ·{" "}
        {PHARMACY_INFO.email}.
      </p>
      <h2 className="pt-2 text-base font-bold text-foreground">
        2. Finalidad del tratamiento
      </h2>
      <p>
        Atender las consultas farmacéuticas, dudas sobre productos o solicitudes
        de encargos para recogida presencial en la farmacia enviadas mediante el
        formulario web.
      </p>
      <h2 className="pt-2 text-base font-bold text-foreground">
        3. Legitimación y conservación
      </h2>
      <p>
        La base legal es tu consentimiento expreso al marcar la casilla de
        aceptación antes de enviar el formulario. Los datos se conservarán
        únicamente durante el tiempo necesario para gestionar tu solicitud.
      </p>
      <h2 className="pt-2 text-base font-bold text-foreground">4. Derechos</h2>
      <p>
        Puedes ejercer tus derechos de acceso, rectificación, supresión,
        oposición y limitación escribiendo a {PHARMACY_INFO.email}.
      </p>
    </LegalLayout>
  );
}

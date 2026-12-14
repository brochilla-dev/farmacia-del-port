import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contacto y Encargos",
  description:
    "Envía una consulta o encargo para recoger en Farmacia Del Port, C/ del Marqués de Campo, 66, Dénia.",
};

export default function ContactoPage() {
  return (
    <PageShell>
      <ContactSection />
    </PageShell>
  );
}

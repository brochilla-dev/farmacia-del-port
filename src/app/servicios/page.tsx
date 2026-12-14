import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { ServicesSection } from "@/components/ServicesSection";

export const metadata: Metadata = {
  title: "Servicios Farmacéuticos",
  description:
    "Atención farmacéutica, dermocosmética, SPD, control de tensión, salud infantil y nutrición en Dénia.",
};

export default function ServiciosPage() {
  return (
    <PageShell>
      <ServicesSection />
    </PageShell>
  );
}

import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { AboutAndTeamSection } from "@/components/AboutAndTeamSection";

export const metadata: Metadata = {
  title: "Sobre Nosotros y Equipo",
  description:
    "Conoce la historia y el equipo farmacéutico de Farmacia Del Port en Dénia.",
};

export default function NosotrosPage() {
  return (
    <PageShell>
      <AboutAndTeamSection />
    </PageShell>
  );
}

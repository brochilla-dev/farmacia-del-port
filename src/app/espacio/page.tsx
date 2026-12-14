import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { SpaceSection } from "@/components/SpaceSection";

export const metadata: Metadata = {
  title: "Nuestro Espacio",
  description:
    "Descubre las instalaciones de Farmacia Del Port en C/ del Marqués de Campo, 66, Dénia.",
};

export default function EspacioPage() {
  return (
    <PageShell>
      <SpaceSection />
    </PageShell>
  );
}

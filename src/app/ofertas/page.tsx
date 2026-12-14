import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { OffersSection } from "@/components/OffersSection";

export const metadata: Metadata = {
  title: "Ofertas y Rebajas",
  description:
    "Promociones vigentes y descuentos de temporada en Farmacia Del Port (Dénia) para recoger en farmacia.",
};

export default function OfertasPage() {
  return (
    <PageShell>
      <OffersSection />
    </PageShell>
  );
}

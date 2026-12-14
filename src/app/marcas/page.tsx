import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { BrandsSection } from "@/components/BrandsSection";

export const metadata: Metadata = {
  title: "Marcas",
  description:
    "Laboratorios y marcas de dermocosmética, fotoprotección y cuidado diario disponibles en Farmacia Del Port.",
};

export default function MarcasPage() {
  return (
    <PageShell>
      <BrandsSection />
    </PageShell>
  );
}

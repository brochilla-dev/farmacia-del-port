import { Award } from "lucide-react";
import { BRANDS } from "@/data/pharmacy";

export function BrandsSection() {
  return (
    <section id="marcas" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
            <Award className="h-3.5 w-3.5" aria-hidden="true" />
            Laboratorios de confianza
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Marcas con las que trabajamos
          </h2>
          <p className="mt-2 text-base text-foreground/75">
            Seleccionamos laboratorios líderes en dermocosmética, fotoprotección
            y cuidado diario. Si buscas una referencia concreta, consúltanos.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {BRANDS.map((brand) => (
            <div
              key={brand.id}
              className="flex flex-col items-center justify-center rounded-2xl border border-border bg-surface/50 px-4 py-6 text-center transition-colors hover:border-primary/40 hover:bg-surface"
            >
              <span className="text-base font-bold tracking-tight text-foreground sm:text-lg">
                {brand.name}
              </span>
              <span className="mt-1 text-xs text-foreground/65">
                {brand.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

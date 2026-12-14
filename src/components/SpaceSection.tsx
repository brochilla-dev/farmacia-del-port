import { Camera } from "lucide-react";
import { SPACE_GALLERY } from "@/data/pharmacy";

export function SpaceSection() {
  return (
    <section id="espacio" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            Nuestro espacio
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Conoce la farmacia por dentro
          </h2>
          <p className="mt-2 text-base text-foreground/75">
            Un entorno cuidado, luminoso y accesible en Dénia pensado para que
            te sientas cómodo en cada visita.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {SPACE_GALLERY.map((photo) => (
            <figure
              key={photo.id}
              className="overflow-hidden rounded-2xl border border-border bg-surface/50"
            >
              <div className="flex aspect-[16/10] flex-col items-center justify-center border-b border-border bg-surface-warm p-6 text-center">
                <Camera
                  className="h-8 w-8 text-primary/60"
                  aria-hidden="true"
                />
                <span className="mt-2 text-xs font-semibold uppercase tracking-wide text-primary">
                  Foto pendiente
                </span>
                <span className="mt-1 text-xs text-foreground/60">
                  {photo.title}
                </span>
              </div>
              <figcaption className="p-5">
                <h3 className="font-bold text-foreground">{photo.title}</h3>
                <p className="mt-1 text-sm text-foreground/75">
                  {photo.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

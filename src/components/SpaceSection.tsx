"use client";

import Image from "next/image";
import { Camera } from "lucide-react";
import { SPACE_GALLERY } from "@/data/pharmacy";
import { SPACE_TEXT } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";

export function SpaceSection() {
  const { lang } = useLanguage();
  const t = SPACE_TEXT[lang];

  return (
    <section id="espacio" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            {t.eyebrow}
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t.heading}
          </h2>
          <p className="mt-2 text-base text-foreground/75">{t.subtitle}</p>
        </div>

        <div className="mt-10 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {SPACE_GALLERY.map((photo) => {
            const tr = t.items[photo.id];
            const title = tr?.title ?? photo.title;
            const caption = tr?.caption ?? photo.caption;
            return (
              <figure
                key={photo.id}
                className="group break-inside-avoid overflow-hidden rounded-2xl border border-border bg-surface/40 shadow-xs transition-shadow hover:shadow-md"
              >
                <div className="overflow-hidden border-b border-border bg-surface-warm">
                  {photo.image ? (
                    <Image
                      src={photo.image}
                      alt={title}
                      width={1200}
                      height={900}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex aspect-[4/3] flex-col items-center justify-center p-6 text-center">
                      <Camera
                        className="h-8 w-8 text-primary/60"
                        aria-hidden="true"
                      />
                      <span className="mt-2 text-xs font-semibold uppercase tracking-wide text-primary">
                        Foto pendiente
                      </span>
                    </div>
                  )}
                </div>
                <figcaption className="p-5">
                  <h3 className="font-bold text-foreground">{title}</h3>
                  <p className="mt-1 text-sm text-foreground/75">{caption}</p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}

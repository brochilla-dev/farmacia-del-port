"use client";

import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Clock,
  ArrowRight,
  ShieldCheck,
  HeartHandshake,
} from "lucide-react";
import { PHARMACY_INFO } from "@/data/pharmacy";
import { HERO_TEXT } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";
import { InstagramButton } from "@/components/InstagramButton";

export function HeroSection() {
  const { lang } = useLanguage();
  const t = HERO_TEXT[lang];

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-b from-surface/70 to-white py-8 sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Foto destacada arriba en móvil para mayor impacto visual */}
        <div className="lg:order-last lg:col-span-5">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-surface-warm p-3 shadow-sm sm:p-4">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-white lg:aspect-[4/3]">
              <Image
                src="/images/espacio/fachada-marques-de-campo.jpeg"
                alt="Fachada de Farmacia Del Port en C/ del Marqués de Campo, 66, Dénia"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            <div className="mt-3 flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-xs">
              <div>
                <p className="text-[11px] font-medium text-foreground/60">
                  {t.mapQuestion}
                </p>
                <p className="text-xs font-semibold text-foreground sm:text-sm">
                  C/ del Marqués de Campo, 66, C · Dénia
                </p>
              </div>
              <a
                href={PHARMACY_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 rounded-lg bg-primary/10 px-3 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary/20"
              >
                {t.mapAction}
              </a>
            </div>
          </div>
        </div>

        <div className="space-y-5 text-center lg:col-span-7 lg:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3.5 py-1.5 text-xs font-semibold text-primary shadow-xs">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.badge}</span>
          </div>

          <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {t.headingPrefix}
            <span className="mt-1 block text-primary">
              {PHARMACY_INFO.name}
            </span>
          </h1>

          <p className="mx-auto max-w-xl text-sm leading-relaxed text-foreground/75 sm:text-lg lg:mx-0">
            {t.description}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-dark"
            >
              {t.ctaPrimary}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/ofertas"
              className="inline-flex items-center justify-center rounded-xl border border-border bg-white px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-surface"
            >
              {t.ctaSecondary}
            </Link>
            <InstagramButton className="px-4 py-3 text-sm" />
          </div>

          <div className="grid grid-cols-1 gap-2.5 pt-2 text-left sm:grid-cols-3 sm:gap-3">
            <div className="flex items-center gap-2.5 rounded-xl border border-border bg-white/90 p-3 text-xs">
              <Clock
                className="h-4 w-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold">{t.hoursTitle}</p>
                <p className="text-foreground/65">{t.hoursSubtitle}</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl border border-border bg-white/90 p-3 text-xs">
              <HeartHandshake
                className="h-4 w-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold">{t.careTitle}</p>
                <p className="text-foreground/65">{t.careSubtitle}</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl border border-border bg-white/90 p-3 text-xs">
              <ShieldCheck
                className="h-4 w-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold">{t.ordersTitle}</p>
                <p className="text-foreground/65">{t.ordersSubtitle}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

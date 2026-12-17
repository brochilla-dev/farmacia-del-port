"use client";

import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Clock,
  ArrowRight,
  ShieldCheck,
  HeartHandshake,
  ExternalLink,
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
      className="relative overflow-hidden bg-white py-12 sm:py-16 lg:py-24"
    >
      {/* Foto de la farmacia de fondo difuminada hacia blanco */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/espacio/fachada-marques-de-campo.jpeg"
          alt="Fachada de Farmacia Del Port en C/ del Marqués de Campo, 66, Dénia"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[78%_center] opacity-85 lg:object-center lg:opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/55 to-white/90 lg:bg-gradient-to-r lg:from-white lg:via-white/90 lg:to-white/15" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-5 text-center lg:col-span-7 lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-primary shadow-xs backdrop-blur-xs">
              <span
                className="h-2 w-2 rounded-full bg-primary"
                aria-hidden="true"
              />
              <span>{t.badge}</span>
            </div>

            <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {t.headingPrefix}
              <span className="mt-1 block text-primary">
                {PHARMACY_INFO.name}
              </span>
            </h1>

            <p className="mx-auto max-w-xl text-sm leading-relaxed text-foreground/85 sm:text-lg lg:mx-0">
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
                className="inline-flex items-center justify-center rounded-xl border border-border bg-white/95 px-5 py-3 text-sm font-semibold text-foreground shadow-xs transition-colors hover:bg-surface"
              >
                {t.ctaSecondary}
              </Link>
              <InstagramButton className="px-4 py-3 text-sm" />
            </div>

            <div className="grid grid-cols-1 gap-2.5 pt-2 text-left sm:grid-cols-3 sm:gap-3">
              <div className="flex items-center gap-2.5 rounded-xl border border-border bg-white/90 p-3 text-xs backdrop-blur-xs">
                <Clock
                  className="h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold">{t.hoursTitle}</p>
                  <p className="text-foreground/65">{t.hoursSubtitle}</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl border border-border bg-white/90 p-3 text-xs backdrop-blur-xs">
                <HeartHandshake
                  className="h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold">{t.careTitle}</p>
                  <p className="text-foreground/65">{t.careSubtitle}</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl border border-border bg-white/90 p-3 text-xs backdrop-blur-xs">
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

          {/* Tarjeta flotante de cifras (20 años de experiencia) + enlace rápido a Maps */}
          <div className="space-y-3 lg:col-span-5">
            <div className="grid grid-cols-3 divide-x divide-border rounded-2xl border border-border bg-white/95 p-4 text-center shadow-lg backdrop-blur-sm">
              <div className="px-2">
                <p className="font-serif text-2xl font-bold text-primary sm:text-3xl">
                  {t.statYearsValue}
                </p>
                <p className="mt-0.5 text-[10px] font-bold tracking-wider text-foreground/70">
                  {t.statYearsLabel}
                </p>
              </div>
              <div className="px-2">
                <p className="font-serif text-2xl font-bold text-primary sm:text-3xl">
                  {t.statBrandsValue}
                </p>
                <p className="mt-0.5 text-[10px] font-bold tracking-wider text-foreground/70">
                  {t.statBrandsLabel}
                </p>
              </div>
              <div className="px-2">
                <p className="font-serif text-2xl font-bold text-primary sm:text-3xl">
                  {t.statHoursValue}
                </p>
                <p className="mt-0.5 text-[10px] font-bold tracking-wider text-foreground/70">
                  {t.statHoursLabel}
                </p>
              </div>
            </div>

            <a
              href={PHARMACY_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-2xl border border-border bg-white/95 px-4 py-3 text-xs shadow-sm backdrop-blur-sm transition-colors hover:border-primary/40 hover:bg-white"
            >
              <div className="flex items-center gap-2.5">
                <MapPin
                  className="h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-foreground">
                    C/ del Marqués de Campo, 66, C · Dénia
                  </p>
                  <p className="text-foreground/65">{t.mapQuestion}</p>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-primary/10 px-3 py-1.5 font-semibold text-primary">
                {t.mapAction}
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

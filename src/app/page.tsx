"use client";

import Link from "next/link";
import {
  Tag,
  Stethoscope,
  Camera,
  Users,
  Award,
  Mail,
  ArrowRight,
} from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { HeroSection } from "@/components/HeroSection";
import { GuardiasSection } from "@/components/GuardiasSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { HOME_TEXT } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";

const ICON_BY_HREF: Record<string, typeof Tag> = {
  "/ofertas": Tag,
  "/servicios": Stethoscope,
  "/espacio": Camera,
  "/nosotros": Users,
  "/marcas": Award,
  "/contacto": Mail,
};

export default function HomePage() {
  const { lang } = useLanguage();
  const t = HOME_TEXT[lang];

  return (
    <PageShell>
      <HeroSection />
      <GuardiasSection />

      <section className="bg-white py-16 sm:py-20">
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

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.cards.map((card) => {
              const Icon = ICON_BY_HREF[card.href] ?? Tag;
              return (
                <Link
                  key={card.href}
                  href={card.href}
                  className="group flex flex-col justify-between rounded-2xl border border-border bg-surface/50 p-6 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-white hover:shadow-md"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-foreground">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/75">
                      {card.description}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    {t.goPrefix} {card.title.toLowerCase()}
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <ReviewsSection />
    </PageShell>
  );
}

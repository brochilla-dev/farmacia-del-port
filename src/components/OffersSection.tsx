"use client";

import { useState } from "react";
import Link from "next/link";
import { Tag, Calendar, ArrowUpRight } from "lucide-react";
import { OFFERS, type OfferItem } from "@/data/pharmacy";
import { OFFERS_TEXT } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";

const CATEGORIES: Array<"Todas" | OfferItem["category"]> = [
  "Todas",
  "Dermocosmética",
  "Solar",
  "Infantil",
  "Cuidado diario",
];

export function OffersSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("Todas");
  const { lang } = useLanguage();
  const t = OFFERS_TEXT[lang];

  const filteredOffers =
    selectedCategory === "Todas"
      ? OFFERS
      : OFFERS.filter((offer) => offer.category === selectedCategory);

  return (
    <section id="ofertas" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
              <Tag className="h-3.5 w-3.5" aria-hidden="true" />
              {t.eyebrow}
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {t.heading}
            </h2>
            <p className="mt-2 text-base text-foreground/75">{t.subtitle}</p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            const label =
              category === "Todas"
                ? t.allLabel
                : (t.categories[category] ?? category);
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-primary text-white shadow-xs"
                    : "border border-border bg-surface text-foreground/80 hover:bg-primary/10 hover:text-primary"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredOffers.map((offer) => {
            const tr = t.items[offer.id];
            return (
              <article
                key={offer.id}
                className="flex flex-col justify-between rounded-2xl border border-border bg-surface/50 p-6 transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md border border-border bg-white px-2.5 py-1 text-xs font-medium text-foreground/75">
                      {t.categories[offer.category] ?? offer.category}
                    </span>
                    <span className="rounded-full bg-accent/15 px-2.5 py-1 text-xs font-bold text-accent">
                      {tr?.badge ?? offer.badge}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold leading-snug text-foreground">
                    {tr?.title ?? offer.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/75">
                    {tr?.description ?? offer.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-border pt-4">
                  <div className="flex items-center gap-1.5 text-xs text-foreground/60">
                    <Calendar
                      className="h-3.5 w-3.5 text-primary"
                      aria-hidden="true"
                    />
                    <span>{tr?.validUntil ?? offer.validUntil}</span>
                  </div>
                  <Link
                    href="/contacto"
                    className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-dark"
                  >
                    {t.ctaLabel}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

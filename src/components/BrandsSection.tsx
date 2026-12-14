"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Award, ArrowRight } from "lucide-react";
import { BRANDS, BRAND_CORNERS, type BrandItem } from "@/data/pharmacy";
import { BRANDS_TEXT } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";

const CATEGORIES: Array<"Todas" | BrandItem["category"]> = [
  "Todas",
  "Dermocosmética",
  "Solares y Natural",
  "Infantil",
  "Dental y Bienestar",
];

export function BrandsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("Todas");
  const { lang } = useLanguage();
  const t = BRANDS_TEXT[lang];

  const filteredBrands =
    selectedCategory === "Todas"
      ? BRANDS
      : BRANDS.filter((brand) => brand.category === selectedCategory);

  return (
    <section id="marcas" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
            <Award className="h-3.5 w-3.5" aria-hidden="true" />
            {t.eyebrow}
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t.heading}
          </h2>
          <p className="mt-2 text-base text-foreground/75">{t.subtitle}</p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BRAND_CORNERS.map((corner) => {
            const title = t.corners[corner.id]?.title ?? corner.title;
            return (
              <div
                key={corner.id}
                className="group overflow-hidden rounded-2xl border border-border bg-surface/40 shadow-xs"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-border">
                  <Image
                    src={corner.image}
                    alt={title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-bold text-foreground">{title}</h3>
                  <p className="mt-1 text-xs text-foreground/70">
                    {corner.brands}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-2">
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

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredBrands.map((brand) => (
            <article
              key={brand.id}
              className="flex items-start gap-3.5 rounded-2xl border border-border bg-surface/40 p-5 transition-colors hover:border-primary/40 hover:bg-white hover:shadow-xs"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-white p-1.5 shadow-xs">
                <Image
                  src={brand.logo}
                  alt={`Logo de ${brand.name}`}
                  width={36}
                  height={36}
                  className="h-9 w-9 object-contain"
                />
              </span>
              <div className="min-w-0">
                <h3 className="font-bold leading-snug text-foreground">
                  {brand.name}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-primary">
                  {t.categories[brand.category] ?? brand.category}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-foreground/70">
                  {t.subtitles[brand.id] ?? brand.subtitle}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-6 text-center sm:flex-row sm:text-left">
          <div>
            <p className="font-bold text-foreground">{t.ctaTitle}</p>
            <p className="mt-0.5 text-sm text-foreground/75">
              {t.ctaSubtitle}
            </p>
          </div>
          <Link
            href="/contacto"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-primary-dark"
          >
            {t.ctaButton}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

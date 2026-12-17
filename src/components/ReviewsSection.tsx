"use client";

import { useEffect, useState } from "react";
import { Star, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { PHARMACY_INFO } from "@/data/pharmacy";
import { REVIEWS_TEXT, type ReviewItem } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";

// Estadística base de Google Maps (21 reseñas · 3,9 de media)
const BASE_COUNTS: Record<number, number> = {
  5: 15,
  4: 0,
  3: 0,
  2: 0,
  1: 6,
};

interface LiveReviewsPayload {
  live?: boolean;
  rating?: number;
  totalReviews?: number;
  reviews?: ReviewItem[];
}

export function ReviewsSection() {
  const { lang } = useLanguage();
  const t = REVIEWS_TEXT[lang];

  const [rating, setRating] = useState(3.9);
  const [totalReviews, setTotalReviews] = useState(21);
  const [liveReviews, setLiveReviews] = useState<ReviewItem[] | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let active = true;
    fetch("/api/reviews")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: LiveReviewsPayload | null) => {
        if (!active || !data || !data.live) return;
        if (typeof data.rating === "number") setRating(data.rating);
        if (typeof data.totalReviews === "number") {
          setTotalReviews(data.totalReviews);
        }
        if (Array.isArray(data.reviews) && data.reviews.length > 0) {
          setLiveReviews(data.reviews);
          setActiveIndex(0);
        }
      })
      .catch(() => {
        // Fallback silencioso a las reseñas estáticas
      });
    return () => {
      active = false;
    };
  }, []);

  const averageStr = rating.toFixed(1).replace(".", lang === "es" ? "," : ".");
  const filledStars = Math.round(rating);
  const reviews = liveReviews ?? t.initialReviews;
  const totalSlides = reviews.length;

  const baseTotal =
    BASE_COUNTS[5] +
    BASE_COUNTS[4] +
    BASE_COUNTS[3] +
    BASE_COUNTS[2] +
    BASE_COUNTS[1];

  function handlePrev() {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }

  function handleNext() {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }

  // En escritorio mostramos 2 reseñas seguidas empezando por activeIndex
  const visibleDesktop =
    totalSlides > 1
      ? [reviews[activeIndex % totalSlides], reviews[(activeIndex + 1) % totalSlides]]
      : reviews;

  return (
    <section
      id="valoraciones"
      className="border-t border-border bg-surface py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              {t.eyebrow}
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {t.heading}
            </h2>
            <p className="mt-2 text-base text-foreground/75">{t.subtitle}</p>
          </div>

          <a
            href={PHARMACY_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-dark"
          >
            <Star
              className="h-4 w-4 fill-amber-300 text-amber-300"
              aria-hidden="true"
            />
            {t.googleButton}
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Estadística de Google Maps */}
        <div className="mt-10 grid gap-6 rounded-2xl border border-border bg-white p-6 shadow-xs sm:grid-cols-12 sm:items-center">
          <div className="text-center sm:col-span-4 sm:border-r sm:border-border sm:pr-6">
            <div className="font-serif text-5xl font-bold text-foreground">
              {averageStr}
            </div>
            <p className="mt-1 text-xs font-medium text-foreground/60">
              {t.outOf} · Google Maps
            </p>
            <div
              className="mt-2 flex items-center justify-center gap-1"
              aria-label={`${rating.toFixed(1)} / 5`}
            >
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-4 w-4 ${
                    star <= filledStars
                      ? "fill-amber-400 text-amber-400"
                      : "text-border"
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>
            <p className="mt-2 text-xs text-foreground/70">
              {t.basedOn} <strong>{totalReviews}</strong> {t.reviewsWord}
            </p>
          </div>

          <div className="space-y-2 sm:col-span-8">
            {[5, 4, 3, 2, 1].map((stars) => {
              const count = BASE_COUNTS[stars] ?? 0;
              const pct = Math.round((count / baseTotal) * 100);
              return (
                <div key={stars} className="flex items-center gap-3 text-xs">
                  <span className="w-8 shrink-0 font-semibold text-foreground/80">
                    {stars} ★
                  </span>
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-surface">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="w-9 shrink-0 text-right text-foreground/65">
                    {pct}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Carrusel deslizante de reseñas con flechas */}
        <div className="mt-8">
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={lang === "en" ? "Previous review" : "Reseña anterior"}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-white text-foreground shadow-xs transition-colors hover:border-primary hover:bg-primary hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Móvil: 1 tarjeta */}
            <div className="min-w-0 flex-1 sm:hidden">
              {reviews[activeIndex] && (
                <ReviewCard review={reviews[activeIndex]} />
              )}
            </div>

            {/* Ordenador / tablet: 2 tarjetas */}
            <div className="hidden min-w-0 flex-1 gap-5 sm:grid sm:grid-cols-2">
              {visibleDesktop.map((rev) => (
                <ReviewCard key={rev.id} review={rev} />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label={lang === "en" ? "Next review" : "Siguiente reseña"}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-white text-foreground shadow-xs transition-colors hover:border-primary hover:bg-primary hover:text-white"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {totalSlides > 1 && (
            <div className="mt-4 flex items-center justify-center gap-2">
              {reviews.map((rev, idx) => (
                <button
                  key={rev.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === activeIndex
                      ? "w-6 bg-primary"
                      : "w-2 bg-border hover:bg-primary/40"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function ReviewCard({ review }: { review: ReviewItem }) {
  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-border bg-white p-6 shadow-xs">
      <div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                className={`h-4 w-4 ${
                  s <= review.rating
                    ? "fill-amber-400 text-amber-400"
                    : "text-border"
                }`}
                aria-hidden="true"
              />
            ))}
          </div>
          <span className="text-xs text-foreground/55">{review.date}</span>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-foreground/80">
          “{review.comment}”
        </p>
      </div>
      <p className="mt-4 text-xs font-bold text-primary">{review.author}</p>
    </article>
  );
}

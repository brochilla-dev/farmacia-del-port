"use client";

import { useEffect, useState } from "react";
import { Star, ExternalLink } from "lucide-react";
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
  const displayedReviews = liveReviews ?? t.initialReviews;

  // Estimación visual de barras acorde con la media actual
  const baseTotal =
    BASE_COUNTS[5] +
    BASE_COUNTS[4] +
    BASE_COUNTS[3] +
    BASE_COUNTS[2] +
    BASE_COUNTS[1];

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

        {/* Reseñas destacadas de Google Maps */}
        <div
          className={`mt-6 grid gap-5 ${
            displayedReviews.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"
          }`}
        >
          {displayedReviews.map((rev) => (
            <article
              key={rev.id}
              className="flex flex-col justify-between rounded-2xl border border-border bg-white p-6 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`h-4 w-4 ${
                          s <= rev.rating
                            ? "fill-amber-400 text-amber-400"
                            : "text-border"
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-xs text-foreground/55">{rev.date}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                  “{rev.comment}”
                </p>
              </div>
              <p className="mt-4 text-xs font-bold text-primary">{rev.author}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

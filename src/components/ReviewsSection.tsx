"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import Link from "next/link";
import { Star, ExternalLink, CheckCircle2, Send } from "lucide-react";
import { PHARMACY_INFO } from "@/data/pharmacy";
import { REVIEWS_TEXT, type ReviewItem } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";

const STORAGE_KEY = "fdp-user-reviews";
const REVIEWS_EVENT = "fdp-reviews-change";
const EMPTY_REVIEWS: ReviewItem[] = [];

// Base de reseñas reales de Google (20 reseñas · 3,8 de media)
const BASE_COUNTS: Record<number, number> = {
  5: 14,
  4: 0,
  3: 0,
  2: 0,
  1: 6,
};

let cachedRaw: string | null = null;
let cachedParsed: ReviewItem[] = EMPTY_REVIEWS;

function subscribeReviews(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(REVIEWS_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(REVIEWS_EVENT, cb);
  };
}

function getReviewsSnapshot(): ReviewItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_REVIEWS;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw) as ReviewItem[];
    cachedParsed = Array.isArray(parsed) ? parsed : EMPTY_REVIEWS;
    return cachedParsed;
  } catch {
    return EMPTY_REVIEWS;
  }
}

function getServerReviewsSnapshot(): ReviewItem[] {
  return EMPTY_REVIEWS;
}

export function ReviewsSection() {
  const { lang } = useLanguage();
  const t = REVIEWS_TEXT[lang];
  const userReviews = useSyncExternalStore(
    subscribeReviews,
    getReviewsSnapshot,
    getServerReviewsSnapshot
  );

  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [author, setAuthor] = useState("");
  const [comment, setComment] = useState("");
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [isError, setIsError] = useState(false);

  // Calcular estadística combinando base + nuevas valoraciones del usuario
  const counts: Record<number, number> = { ...BASE_COUNTS };
  for (const r of userReviews) {
    if (r.rating >= 1 && r.rating <= 5) {
      counts[r.rating] = (counts[r.rating] ?? 0) + 1;
    }
  }
  const totalReviews =
    counts[5] + counts[4] + counts[3] + counts[2] + counts[1];
  const weightedSum =
    counts[5] * 5 +
    counts[4] * 4 +
    counts[3] * 3 +
    counts[2] * 2 +
    counts[1] * 1;
  const average = totalReviews > 0 ? (weightedSum / totalReviews).toFixed(1) : "5.0";

  const displayedReviews = [...userReviews, ...t.initialReviews].slice(0, 4);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (rating < 1 || rating > 5) {
      setIsError(true);
      setStatusMessage(t.errorMissingStars);
      return;
    }

    setSubmitting(true);
    setIsError(false);
    setStatusMessage("");

    const newReview: ReviewItem = {
      id: `user-${Date.now()}`,
      author: author.trim(),
      rating,
      comment: comment.trim(),
      date: lang === "en" ? "Just now" : "Ahora mismo",
    };

    try {
      const updated = [newReview, ...userReviews];
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      window.dispatchEvent(new Event(REVIEWS_EVENT));
    } catch {
      // Ignore storage errors
    }

    // Enviar copia al correo de la farmacia mediante /api/contact
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: author.trim(),
          contact: "Valoración desde la web",
          topic: `Valoración (${rating}/5 estrellas)`,
          message: comment.trim(),
          privacyAccepted,
          website: "",
        }),
      });
    } catch {
      // No bloqueamos la confirmación visual si falla la red
    }

    setSubmitting(false);
    setStatusMessage(t.successMessage);
    setAuthor("");
    setComment("");
    setRating(5);
    setPrivacyAccepted(false);
  }

  return (
    <section id="valoraciones" className="border-t border-border bg-surface py-16 sm:py-20">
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
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-border bg-white px-4 py-2.5 text-sm font-semibold text-foreground shadow-xs transition-colors hover:bg-primary/5 hover:text-primary"
          >
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
            {t.googleButton}
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Estadística + Reseñas */}
          <div className="space-y-6 lg:col-span-7">
            <div className="grid gap-6 rounded-2xl border border-border bg-white p-6 shadow-xs sm:grid-cols-12 sm:items-center">
              <div className="text-center sm:col-span-4 sm:border-r sm:border-border sm:pr-6">
                <div className="font-serif text-5xl font-bold text-foreground">
                  {average.replace(".", lang === "es" ? "," : ".")}
                </div>
                <p className="mt-1 text-xs font-medium text-foreground/60">
                  {t.outOf}
                </p>
                <div
                  className="mt-2 flex items-center justify-center gap-1"
                  aria-label={`${average} / 5`}
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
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
                  const count = counts[stars] ?? 0;
                  const pct =
                    totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0;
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

            <div className="grid gap-4 sm:grid-cols-2">
              {displayedReviews.map((rev) => (
                <article
                  key={rev.id}
                  className="flex flex-col justify-between rounded-2xl border border-border bg-white p-5 shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`h-3.5 w-3.5 ${
                              s <= rev.rating
                                ? "fill-amber-400 text-amber-400"
                                : "text-border"
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <span className="text-[11px] text-foreground/55">
                        {rev.date}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                      “{rev.comment}”
                    </p>
                  </div>
                  <p className="mt-3 text-xs font-bold text-primary">
                    {rev.author}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Formulario para valorar */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-2xl border border-border bg-white p-6 shadow-xs"
            >
              <div>
                <h3 className="font-serif text-xl font-bold text-foreground">
                  {t.formTitle}
                </h3>
                <p className="mt-1 text-sm text-foreground/70">
                  {t.formSubtitle}
                </p>
              </div>

              <div>
                <span className="block text-sm font-semibold text-foreground">
                  {t.starsLabel}
                </span>
                <div className="mt-2 flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => {
                    const active = (hoverRating || rating) >= star;
                    return (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        aria-label={`${star} / 5`}
                        className="rounded-lg p-1 transition-transform hover:scale-110"
                      >
                        <Star
                          className={`h-7 w-7 ${
                            active
                              ? "fill-amber-400 text-amber-400"
                              : "text-border"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="review-author"
                  className="block text-sm font-semibold text-foreground"
                >
                  {t.nameLabel}
                </label>
                <input
                  id="review-author"
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder={t.namePlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-border bg-surface/40 px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="review-comment"
                  className="block text-sm font-semibold text-foreground"
                >
                  {t.commentLabel}
                </label>
                <textarea
                  id="review-comment"
                  required
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder={t.commentPlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-border bg-surface/40 px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:bg-white"
                />
              </div>

              <div className="flex items-start gap-2.5">
                <input
                  id="review-privacy"
                  type="checkbox"
                  required
                  checked={privacyAccepted}
                  onChange={(e) => setPrivacyAccepted(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-border text-primary focus:ring-primary"
                />
                <label
                  htmlFor="review-privacy"
                  className="text-xs leading-relaxed text-foreground/75"
                >
                  {t.privacyBefore}{" "}
                  <Link
                    href="/politica-privacidad"
                    className="font-semibold text-primary underline"
                  >
                    {t.privacyLink}
                  </Link>
                  .
                </label>
              </div>

              {statusMessage && (
                <div
                  className={`flex items-start gap-2 rounded-xl border p-3.5 text-xs ${
                    isError
                      ? "border-red-200 bg-red-50 text-red-900"
                      : "border-emerald-200 bg-emerald-50 text-emerald-900"
                  }`}
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <p>{statusMessage}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-dark disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {submitting ? t.submitLoading : t.submitIdle}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

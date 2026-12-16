"use client";

import { useSyncExternalStore } from "react";
import { ShieldAlert, CalendarDays, Phone, MapPin } from "lucide-react";
import { PHARMACY_INFO } from "@/data/pharmacy";
import { useLanguage } from "@/context/LanguageContext";

const ANCHOR_UTC_MS = Date.UTC(2026, 11, 15); // 15 de diciembre de 2026
const CYCLE_DAYS = 10;
const MS_PER_DAY = 86_400_000;

function subscribeNoop() {
  return () => {};
}

function getTodayMadridIso(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function getServerSnapshot(): string | null {
  return null;
}

function parseIsoToUtcMs(iso: string): number {
  const [y, m, d] = iso.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}

export function GuardiasSection() {
  const { lang } = useLanguage();
  const todayIso = useSyncExternalStore(
    subscribeNoop,
    getTodayMadridIso,
    getServerSnapshot
  );

  // Fallback seguro antes de montar en cliente: 16 dic 2026 -> próxima 25 dic 2026
  const referenceMs = todayIso
    ? parseIsoToUtcMs(todayIso)
    : Date.UTC(2026, 11, 16);

  const diffDays = Math.round((referenceMs - ANCHOR_UTC_MS) / MS_PER_DAY);
  const mod = ((diffDays % CYCLE_DAYS) + CYCLE_DAYS) % CYCLE_DAYS;
  const isOnDutyToday = mod === 0;
  const daysUntilNext = isOnDutyToday ? 0 : CYCLE_DAYS - mod;

  const upcomingDates = [0, 1, 2, 3].map((step) => {
    const offsetDays = daysUntilNext + step * CYCLE_DAYS;
    return new Date(referenceMs + offsetDays * MS_PER_DAY);
  });

  const locale = lang === "en" ? "en-GB" : "es-ES";
  const monthFormatter = new Intl.DateTimeFormat(locale, {
    month: "short",
    timeZone: "UTC",
  });
  const weekdayFormatter = new Intl.DateTimeFormat(locale, {
    weekday: "long",
    timeZone: "UTC",
  });
  const fullDateFormatter = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  });

  const nextDateLabel = fullDateFormatter.format(upcomingDates[0]);

  const copy =
    lang === "en"
      ? {
          eyebrow: "On-call duty · Every 10 days",
          heading: "Pharmacy duty schedule in Dénia",
          subtitle:
            "Farmacia Del Port covers an on-call duty shift every 10 days. Check our upcoming dates in advance.",
          onDutyToday: "On duty today!",
          nextIn: (days: number) =>
            days === 1 ? "Tomorrow" : `In ${days} days`,
          nextLabel: "Next duty",
          todayLabel: "Today",
          upcomingLabel: "Scheduled",
        }
      : {
          eyebrow: "Servicio de guardia · Cada 10 días",
          heading: "Calendario de guardias en Dénia",
          subtitle:
            "Farmacia Del Port realiza turno de guardia cada 10 días. Consulta aquí las próximas fechas actualizadas automáticamente.",
          onDutyToday: "¡Hoy estamos de guardia!",
          nextIn: (days: number) =>
            days === 1 ? "Mañana" : `En ${days} días`,
          nextLabel: "Próxima guardia",
          todayLabel: "Hoy de guardia",
          upcomingLabel: "Programada",
        };

  return (
    <section
      id="guardias"
      className="border-y border-border bg-surface/70 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
              {copy.eyebrow}
            </span>

            <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {copy.heading}
            </h2>

            <p className="text-sm leading-relaxed text-foreground/75 sm:text-base">
              {copy.subtitle}
            </p>

            <div className="rounded-2xl border border-border bg-white p-4 shadow-xs space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-foreground/60">
                  {isOnDutyToday ? copy.todayLabel : copy.nextLabel}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                    isOnDutyToday
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-primary/10 text-primary"
                  }`}
                >
                  {isOnDutyToday
                    ? copy.onDutyToday
                    : copy.nextIn(daysUntilNext)}
                </span>
              </div>
              <p className="font-serif text-xl font-bold capitalize text-foreground">
                {nextDateLabel}
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-xs text-foreground/70">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  C/ del Marqués de Campo, 66
                </span>
                <a
                  href={PHARMACY_INFO.phoneHref}
                  className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  {PHARMACY_INFO.phone}
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-7">
            {upcomingDates.map((date, idx) => {
              const isFirst = idx === 0;
              const dayNum = date.getUTCDate();
              const monthShort = monthFormatter
                .format(date)
                .replace(".", "")
                .toUpperCase();
              const weekday = weekdayFormatter.format(date);
              const year = date.getUTCFullYear();

              return (
                <div
                  key={date.toISOString()}
                  className={`flex flex-col justify-between rounded-2xl border p-4 text-center transition-shadow ${
                    isFirst
                      ? "border-primary bg-primary text-white shadow-md"
                      : "border-border bg-white text-foreground shadow-xs"
                  }`}
                >
                  <div className="flex items-center justify-center gap-1 text-[11px] font-semibold uppercase tracking-wider opacity-85">
                    <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {isFirst
                        ? isOnDutyToday
                          ? copy.todayLabel
                          : copy.nextLabel
                        : copy.upcomingLabel}
                    </span>
                  </div>

                  <div className="my-3">
                    <span className="block font-serif text-4xl font-bold leading-none">
                      {dayNum}
                    </span>
                    <span className="mt-1 block text-xs font-bold tracking-widest">
                      {monthShort} · {year}
                    </span>
                  </div>

                  <p
                    className={`text-xs capitalize ${
                      isFirst ? "text-white/90" : "text-foreground/65"
                    }`}
                  >
                    {weekday}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

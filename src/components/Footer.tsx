"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { NAV_LINKS, PHARMACY_INFO } from "@/data/pharmacy";
import { CONTACT_TEXT, FOOTER_TEXT, NAV_LABELS } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";
import { Logo } from "@/components/Logo";
import { InstagramButton } from "@/components/InstagramButton";

export function Footer() {
  const year = 2026;
  const { lang } = useLanguage();
  const ft = FOOTER_TEXT[lang];
  const nav = NAV_LABELS[lang];
  const ct = CONTACT_TEXT[lang];

  return (
    <footer className="border-t border-border bg-surface text-foreground">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Logo />
            <p className="text-sm leading-relaxed text-foreground/75">
              {ft.description}
            </p>
            <InstagramButton
              label={PHARMACY_INFO.instagramHandle}
              className="px-4 py-2 text-xs"
            />
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground/70">
              {ft.sectionsHeading}
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-foreground/80 transition-colors hover:text-primary"
                  >
                    {nav[link.href] ?? link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground/70">
              {ft.hoursHeading}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-foreground/80">
              {ct.schedule.map((item) => (
                <li key={item.days} className="flex items-start gap-2">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="font-medium">{item.days}:</span>{" "}
                    <span>{item.hours}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground/70">
              {ft.contactHeading}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-foreground/80">
              <li className="flex items-start gap-2">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>{PHARMACY_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone
                  className="h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <a href={PHARMACY_INFO.phoneHref} className="hover:text-primary">
                  {PHARMACY_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail
                  className="h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${PHARMACY_INFO.email}`}
                  className="hover:text-primary"
                >
                  {PHARMACY_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-foreground/65 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p>
              © {year} {PHARMACY_INFO.name} ({PHARMACY_INFO.city}).{" "}
              {ft.copyrightSuffix}
            </p>
            <p className="text-foreground/55">{ft.developedBy}</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/aviso-legal" className="hover:text-primary">
              {ft.legalNotice}
            </Link>
            <Link href="/politica-privacidad" className="hover:text-primary">
              {ft.privacy}
            </Link>
            <Link href="/politica-cookies" className="hover:text-primary">
              {ft.cookies}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

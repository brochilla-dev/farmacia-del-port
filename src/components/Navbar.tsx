"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Globe } from "lucide-react";
import { NAV_LINKS, PHARMACY_INFO } from "@/data/pharmacy";
import { NAV_LABELS } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";
import { Logo } from "@/components/Logo";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { lang, setLang } = useLanguage();
  const t = NAV_LABELS[lang];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          aria-label={PHARMACY_INFO.name}
          className="transition-opacity hover:opacity-90"
        >
          <Logo />
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-5 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? "font-semibold text-primary"
                    : "text-foreground/80 hover:text-primary"
                }`}
              >
                {t[link.href] ?? link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <div
            role="group"
            aria-label={t.languageLabel}
            className="inline-flex items-center rounded-lg border border-border bg-surface/60 p-0.5 text-xs font-semibold"
          >
            <Globe
              className="mx-1.5 h-3.5 w-3.5 text-primary"
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={() => setLang("es")}
              className={`rounded-md px-2 py-1 transition-colors ${
                lang === "es"
                  ? "bg-primary text-white shadow-xs"
                  : "text-foreground/75 hover:text-foreground"
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`rounded-md px-2 py-1 transition-colors ${
                lang === "en"
                  ? "bg-primary text-white shadow-xs"
                  : "text-foreground/75 hover:text-foreground"
              }`}
            >
              EN
            </button>
          </div>

          <a
            href={PHARMACY_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface"
          >
            <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
            {t.call}
          </a>
          {pathname !== "/contacto" && (
            <Link
              href="/contacto"
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-dark"
            >
              {t.cta}
            </Link>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? t.closeMenu : t.openMenu}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-foreground lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-white px-4 py-4 lg:hidden">
          {/* Selector de idioma dentro del menú bocadillo */}
          <div className="mb-3 flex items-center justify-between rounded-xl border border-border bg-surface/60 px-3 py-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground/80">
              <Globe className="h-4 w-4 text-primary" aria-hidden="true" />
              {t.languageLabel}
            </span>
            <div className="inline-flex rounded-lg bg-white p-0.5 text-xs font-semibold border border-border">
              <button
                type="button"
                onClick={() => setLang("es")}
                className={`rounded-md px-3 py-1 transition-colors ${
                  lang === "es"
                    ? "bg-primary text-white"
                    : "text-foreground/75"
                }`}
              >
                Español
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-md px-3 py-1 transition-colors ${
                  lang === "en"
                    ? "bg-primary text-white"
                    : "text-foreground/75"
                }`}
              >
                English
              </button>
            </div>
          </div>

          <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-lg px-3 py-2.5 text-base font-medium ${
                    isActive
                      ? "bg-surface font-semibold text-primary"
                      : "text-foreground/85 hover:bg-surface hover:text-primary"
                  }`}
                >
                  {t[link.href] ?? link.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
            <a
              href={PHARMACY_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-semibold text-foreground"
            >
              <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
              {PHARMACY_INFO.phone}
            </a>
            {pathname !== "/contacto" && (
              <Link
                href="/contacto"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white"
              >
                {t.ctaMobile}
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

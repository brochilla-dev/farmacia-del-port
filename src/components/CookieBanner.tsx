"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Cookie, AlertCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const STORAGE_KEY = "fdp-cookie-consent";
const CONSENT_EVENT = "fdp-cookie-consent-change";

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(CONSENT_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(CONSENT_EVENT, cb);
  };
}

function getSnapshot(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return "necessary";
  }
}

function getServerSnapshot(): string | null {
  return "ssr";
}

export function CookieBanner() {
  const { lang } = useLanguage();
  const pathname = usePathname();
  const consent = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const [thirdPartyEnabled, setThirdPartyEnabled] = useState(true);
  const [mustAcceptWarning, setMustAcceptWarning] = useState(false);

  // Ocultar durante SSR, si ya aceptó, o si está leyendo la Política de Cookies
  if (consent !== null || pathname === "/politica-cookies") {
    return null;
  }

  function saveChoice(choice: "necessary" | "all") {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
      window.dispatchEvent(new Event(CONSENT_EVENT));
    } catch {
      // Ignore storage errors
    }
  }

  const copy =
    lang === "en"
      ? {
          title: "Cookie settings",
          intro:
            "Before browsing Farmacia Del Port, please configure and accept your cookie preferences.",
          necessaryTitle: "Necessary / Technical cookies",
          necessaryDesc:
            "Required for the website to work properly (e.g. remembering your language).",
          alwaysOn: "Always active",
          thirdPartyTitle: "Third-party cookies (Google Maps)",
          thirdPartyDesc:
            "Used by the interactive Google map on the Contact page.",
          warning:
            "Please accept or save your cookie preferences first to continue browsing.",
          policy: "Read Cookie Policy",
          saveBtn: "Save preferences",
          acceptAllBtn: "Accept all",
        }
      : {
          title: "Configuración de cookies",
          intro:
            "Antes de navegar por Farmacia Del Port, por favor configura y acepta tus preferencias de cookies.",
          necessaryTitle: "Cookies técnicas / necesarias",
          necessaryDesc:
            "Imprescindibles para que la web funcione correctamente (por ejemplo, recordar tu idioma).",
          alwaysOn: "Siempre activas",
          thirdPartyTitle: "Cookies de terceros (Google Maps)",
          thirdPartyDesc:
            "Utilizadas por el mapa interactivo de Google en la pestaña de Contacto.",
          warning:
            "Debes aceptar o guardar primero tus preferencias de cookies para continuar navegando.",
          policy: "Leer Política de cookies",
          saveBtn: "Guardar preferencias",
          acceptAllBtn: "Aceptar todas",
        };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-modal-title"
      onClick={() => setMustAcceptWarning(true)}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-3xl border border-border bg-white p-6 shadow-2xl sm:p-7"
      >
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Cookie className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2
              id="cookie-modal-title"
              className="font-serif text-xl font-bold text-foreground"
            >
              {copy.title}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-foreground/75 sm:text-sm">
              {copy.intro}
            </p>
          </div>
        </div>

        {/* Switches ON / OFF */}
        <div className="mt-5 space-y-3">
          <div className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-surface/50 p-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-bold text-foreground">
                  {copy.necessaryTitle}
                </p>
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary">
                  {copy.alwaysOn}
                </span>
              </div>
              <p className="mt-1 text-xs text-foreground/70">
                {copy.necessaryDesc}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={true}
              disabled
              aria-label={copy.necessaryTitle}
              className="relative inline-flex h-6 w-11 shrink-0 cursor-not-allowed items-center rounded-full bg-primary opacity-80"
            >
              <span className="inline-block h-4 w-4 translate-x-6 rounded-full bg-white shadow-xs" />
            </button>
          </div>

          <div className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-surface/50 p-4">
            <div className="min-w-0">
              <p className="text-sm font-bold text-foreground">
                {copy.thirdPartyTitle}
              </p>
              <p className="mt-1 text-xs text-foreground/70">
                {copy.thirdPartyDesc}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={thirdPartyEnabled}
              aria-label={copy.thirdPartyTitle}
              onClick={() => setThirdPartyEnabled((prev) => !prev)}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                thirdPartyEnabled ? "bg-primary" : "bg-border"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${
                  thirdPartyEnabled ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        </div>

        {mustAcceptWarning && (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amber-900">
            <AlertCircle
              className="h-4 w-4 shrink-0 text-amber-600"
              aria-hidden="true"
            />
            <p>{copy.warning}</p>
          </div>
        )}

        <div className="mt-5 flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/politica-cookies"
            className="text-xs font-semibold text-primary underline hover:text-primary-dark"
          >
            {copy.policy}
          </Link>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() =>
                saveChoice(thirdPartyEnabled ? "all" : "necessary")
              }
              className="flex-1 rounded-xl border border-border bg-surface px-4 py-2.5 text-xs font-semibold text-foreground transition-colors hover:bg-surface-warm sm:flex-none"
            >
              {copy.saveBtn}
            </button>
            <button
              type="button"
              onClick={() => saveChoice("all")}
              className="flex-1 rounded-xl bg-primary px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-primary-dark sm:flex-none"
            >
              {copy.acceptAllBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

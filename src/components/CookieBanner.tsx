"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { Cookie } from "lucide-react";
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
  const consent = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  // Ocultar durante SSR o si el usuario ya eligió
  if (consent !== null) {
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
          title: "Cookies notice",
          text: "We use strictly necessary cookies for the website to work (such as remembering your language) and third-party cookies for the Google map on the Contact page.",
          policy: "Cookie policy",
          necessary: "Only necessary",
          acceptAll: "Accept all",
        }
      : {
          title: "Uso de cookies",
          text: "Utilizamos cookies técnicas necesarias para que la web funcione (como recordar tu idioma) y cookies de terceros asociadas al mapa de Google en Contacto.",
          policy: "Política de cookies",
          necessary: "Solo necesarias",
          acceptAll: "Aceptar todas",
        };

  return (
    <aside
      aria-label={copy.title}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-white/95 p-4 shadow-lg backdrop-blur-md sm:bottom-4 sm:left-4 sm:right-auto sm:max-w-md sm:rounded-2xl sm:border"
    >
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Cookie className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="space-y-3">
          <div>
            <p className="text-sm font-bold text-foreground">{copy.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-foreground/75">
              {copy.text}{" "}
              <Link
                href="/politica-cookies"
                className="font-semibold text-primary underline"
              >
                {copy.policy}
              </Link>
              .
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => saveChoice("necessary")}
              className="rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-surface-warm"
            >
              {copy.necessary}
            </button>
            <button
              type="button"
              onClick={() => saveChoice("all")}
              className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-primary-dark"
            >
              {copy.acceptAll}
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}

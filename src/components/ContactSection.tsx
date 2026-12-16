"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import { PHARMACY_INFO } from "@/data/pharmacy";
import { CONTACT_TEXT } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";
import { InstagramButton } from "@/components/InstagramButton";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function ContactSection() {
  const { lang } = useLanguage();
  const t = CONTACT_TEXT[lang];

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [topicIndex, setTopicIndex] = useState(0);
  const [message, setMessage] = useState("");
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [website, setWebsite] = useState(""); // Honeypot anti-spam
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");

  const currentTopic = t.topics[topicIndex] ?? t.topics[0];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          contact,
          topic: currentTopic,
          message,
          privacyAccepted,
          website,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setFeedback(data.error ?? t.defaultError);
        return;
      }

      setStatus("success");
      setFeedback(lang === "en" ? t.defaultSuccess : (data.message ?? t.defaultSuccess));
      setName("");
      setContact("");
      setMessage("");
      setPrivacyAccepted(false);
    } catch {
      setStatus("error");
      setFeedback(t.networkError);
    }
  }

  return (
    <section id="contacto" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            {t.eyebrow}
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t.heading}
          </h2>
          <p className="mt-2 text-base text-foreground/75">{t.subtitle}</p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between space-y-5 rounded-2xl border border-border bg-white p-6 shadow-xs">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-bold text-foreground">
                    {t.addressLabel}
                  </h3>
                  <p className="mt-1 text-sm text-foreground/75">
                    {PHARMACY_INFO.address}
                  </p>
                  <a
                    href={PHARMACY_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    {t.mapsLink}
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-border pt-4">
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-bold text-foreground">
                    {t.phoneLabel}
                  </h3>
                  <a
                    href={PHARMACY_INFO.phoneHref}
                    className="mt-1 block text-sm text-foreground/75 hover:text-primary"
                  >
                    {PHARMACY_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-border pt-4">
                <Mail
                  className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-bold text-foreground">
                    {t.emailLabel}
                  </h3>
                  <a
                    href={`mailto:${PHARMACY_INFO.email}`}
                    className="mt-1 block text-sm text-foreground/75 hover:text-primary"
                  >
                    {PHARMACY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-border pt-4">
                <Clock
                  className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-bold text-foreground">
                    {t.hoursLabel}
                  </h3>
                  <ul className="mt-1 space-y-1 text-sm text-foreground/75">
                    {t.schedule.map((item) => (
                      <li key={item.days}>
                        <span className="font-medium">{item.days}:</span>{" "}
                        {item.hours}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-border pt-4">
                <InstagramButton
                  label={`${t.instagramPrefix} (${PHARMACY_INFO.instagramHandle})`}
                  className="w-full px-4 py-2.5 text-sm"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="flex h-full flex-col justify-between space-y-5 rounded-2xl border border-border bg-white p-6 shadow-xs sm:p-8"
            >
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Sitio web</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-foreground"
                  >
                    {t.nameLabel}
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.namePlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-border bg-surface/40 px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact"
                    className="block text-sm font-semibold text-foreground"
                  >
                    {t.contactLabel}
                  </label>
                  <input
                    id="contact"
                    name="contact"
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder={t.contactPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-border bg-surface/40 px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="topic"
                  className="block text-sm font-semibold text-foreground"
                >
                  {t.topicLabel}
                </label>
                <select
                  id="topic"
                  name="topic"
                  value={topicIndex}
                  onChange={(e) => setTopicIndex(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-xl border border-border bg-surface/40 px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:bg-white"
                >
                  {t.topics.map((topicLabel, index) => (
                    <option key={topicLabel} value={index}>
                      {topicLabel}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-foreground"
                >
                  {t.messageLabel}
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.messagePlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-border bg-surface/40 px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:bg-white"
                />
              </div>

              <div className="flex items-start gap-2.5">
                <input
                  id="privacy"
                  name="privacy"
                  type="checkbox"
                  required
                  checked={privacyAccepted}
                  onChange={(e) => setPrivacyAccepted(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-border text-primary focus:ring-primary"
                />
                <label
                  htmlFor="privacy"
                  className="text-xs leading-relaxed text-foreground/75"
                >
                  {t.privacyBefore}{" "}
                  <Link
                    href="/politica-privacidad"
                    className="font-semibold text-primary underline"
                  >
                    {t.privacyLink}
                  </Link>{" "}
                  {t.privacyAfter}
                </label>
              </div>

              {status === "success" && (
                <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <p>{feedback}</p>
                </div>
              )}

              {status === "error" && (
                <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900">
                  <AlertCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-red-600"
                    aria-hidden="true"
                  />
                  <p>{feedback}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:self-start"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {status === "submitting" ? t.submitLoading : t.submitIdle}
              </button>
            </form>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-white shadow-xs">
          <iframe
            title="Ubicación de Farmacia Del Port en Dénia"
            src={PHARMACY_INFO.mapsEmbedUrl}
            className="h-80 w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}

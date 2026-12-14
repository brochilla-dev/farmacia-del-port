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
import { InstagramButton } from "@/components/InstagramButton";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function ContactSection() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [topic, setTopic] = useState("Consulta farmacéutica");
  const [message, setMessage] = useState("");
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [website, setWebsite] = useState(""); // Honeypot anti-spam
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");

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
          topic,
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
        setFeedback(
          data.error ??
            "No hemos podido enviar tu mensaje. Por favor, inténtalo de nuevo o llámanos."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ??
          "¡Mensaje enviado! Te responderemos lo antes posible desde Farmacia Del Port."
      );
      setName("");
      setContact("");
      setMessage("");
      setPrivacyAccepted(false);
    } catch {
      setStatus("error");
      setFeedback(
        "Error de conexión al enviar el formulario. Puedes llamarnos directamente."
      );
    }
  }

  return (
    <section id="contacto" className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            Contacto y encargos
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Escríbenos o ven a vernos en Dénia
          </h2>
          <p className="mt-2 text-base text-foreground/75">
            ¿Tienes una duda sobre un tratamiento, buscas un producto o quieres
            dejar un encargo preparado para recoger? Tu mensaje llegará
            directamente al correo de la farmacia.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-border bg-white p-6 shadow-xs space-y-5">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-bold text-foreground">
                    Dirección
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
                    Ver en Google Maps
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
                  <h3 className="text-sm font-bold text-foreground">Teléfono</h3>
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
                    Correo electrónico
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
                    Horario habitual
                  </h3>
                  <ul className="mt-1 space-y-1 text-sm text-foreground/75">
                    {PHARMACY_INFO.schedule.map((item) => (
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
                  label={`Síguenos en Instagram (${PHARMACY_INFO.instagramHandle})`}
                  className="w-full px-4 py-2.5 text-sm"
                />
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-xs">
              <iframe
                title="Ubicación de Farmacia Del Port en Dénia"
                src={PHARMACY_INFO.mapsEmbedUrl}
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-border bg-white p-6 shadow-xs sm:p-8 space-y-5"
            >
              {/* Campo honeypot oculto para bots */}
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
                    Nombre y apellidos *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Tu nombre"
                    className="mt-1.5 w-full rounded-xl border border-border bg-surface/40 px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact"
                    className="block text-sm font-semibold text-foreground"
                  >
                    Email o teléfono *
                  </label>
                  <input
                    id="contact"
                    name="contact"
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="tu@email.com o 600 000 000"
                    className="mt-1.5 w-full rounded-xl border border-border bg-surface/40 px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="topic"
                  className="block text-sm font-semibold text-foreground"
                >
                  Motivo de la consulta
                </label>
                <select
                  id="topic"
                  name="topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-border bg-surface/40 px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:bg-white"
                >
                  <option value="Consulta farmacéutica">
                    Consulta farmacéutica
                  </option>
                  <option value="Encargo para recoger en farmacia">
                    Encargo para recoger en farmacia
                  </option>
                  <option value="Información sobre ofertas / dermocosmética">
                    Información sobre ofertas / dermocosmética
                  </option>
                  <option value="Otro motivo">Otro motivo</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-foreground"
                >
                  Mensaje *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Cuéntanos en qué podemos ayudarte..."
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
                  He leído y acepto la{" "}
                  <Link
                    href="/politica-privacidad"
                    className="font-semibold text-primary underline"
                  >
                    Política de Privacidad
                  </Link>{" "}
                  para que {PHARMACY_INFO.name} responda a mi consulta.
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
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {status === "submitting" ? "Enviando..." : "Enviar mensaje"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

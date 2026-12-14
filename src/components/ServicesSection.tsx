import {
  Stethoscope,
  Sparkles,
  Pill,
  HeartPulse,
  Baby,
  Apple,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/pharmacy";

const ICON_MAP: Record<ServiceItem["iconName"], typeof Stethoscope> = {
  Stethoscope,
  Sparkles,
  Pill,
  HeartPulse,
  Baby,
  Apple,
};

export function ServicesSection() {
  return (
    <section id="servicios" className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            Servicios farmacéuticos
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Cómo te ayudamos cada día
          </h2>
          <p className="mt-2 text-base text-foreground/75">
            Más allá de la dispensación, te acompañamos en tu bienestar con
            servicios personalizados en nuestra farmacia de Dénia.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <div
                key={service.id}
                className="rounded-2xl border border-border bg-white p-6 shadow-xs transition-transform hover:-translate-y-0.5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/75">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

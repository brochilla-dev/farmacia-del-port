import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Clock,
  ArrowRight,
  ShieldCheck,
  HeartHandshake,
} from "lucide-react";
import { PHARMACY_INFO } from "@/data/pharmacy";
import { InstagramButton } from "@/components/InstagramButton";

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-b from-surface to-white py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <div className="space-y-6 text-center lg:col-span-7 lg:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3.5 py-1.5 text-xs font-semibold text-primary shadow-xs">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>C/ del Marqués de Campo, 66 · Dénia</span>
          </div>

          <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Cuidamos de tu salud con cercanía en
            <span className="mt-1 block text-primary">
              {PHARMACY_INFO.name}
            </span>
          </h1>

          <p className="mx-auto max-w-xl text-base leading-relaxed text-foreground/75 sm:text-lg lg:mx-0">
            {PHARMACY_INFO.description} Consulta nuestras promociones vigentes,
            conoce al equipo y escríbenos para resolver dudas o preparar tu
            encargo para recoger en farmacia.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center lg:justify-start">
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-dark"
            >
              Enviar consulta o encargo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/ofertas"
              className="inline-flex items-center justify-center rounded-xl border border-border bg-white px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-surface"
            >
              Ver promociones y ofertas
            </Link>
            <InstagramButton className="px-5 py-3.5 text-sm" />
          </div>

          <div className="grid grid-cols-1 gap-3 pt-4 text-left sm:grid-cols-3">
            <div className="flex items-center gap-2.5 rounded-xl border border-border bg-white/80 p-3 text-xs">
              <Clock className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="font-semibold">L–S 09:00–21:00</p>
                <p className="text-foreground/65">Dom 10:00–14:30</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl border border-border bg-white/80 p-3 text-xs">
              <HeartHandshake
                className="h-4 w-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold">Trato cercano</p>
                <p className="text-foreground/65">Consejo farmacéutico</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl border border-border bg-white/80 p-3 text-xs">
              <ShieldCheck
                className="h-4 w-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold">Encargos rápidos</p>
                <p className="text-foreground/65">Recogida en farmacia</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-surface-warm p-4 shadow-sm sm:p-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white">
              <Image
                src="/images/espacio/fachada-marques-de-campo.jpeg"
                alt="Fachada de Farmacia Del Port en C/ del Marqués de Campo, 66, Dénia"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            <div className="mt-4 flex items-center justify-between rounded-2xl bg-white p-4 shadow-xs">
              <div>
                <p className="text-xs font-medium text-foreground/60">
                  ¿Necesitas llegar ahora?
                </p>
                <p className="text-sm font-semibold text-foreground">
                  C/ del Marqués de Campo, 66, C · Dénia
                </p>
              </div>
              <a
                href={PHARMACY_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-primary/10 px-3.5 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary/20"
              >
                Abrir mapa
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

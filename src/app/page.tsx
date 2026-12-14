import Link from "next/link";
import {
  Tag,
  Stethoscope,
  Camera,
  Users,
  Award,
  Mail,
  ArrowRight,
} from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { HeroSection } from "@/components/HeroSection";

const HOME_CARDS = [
  {
    title: "Promociones y Ofertas",
    description:
      "Promociones de temporada, packs de ahorro y dermocosmética para recoger en farmacia.",
    href: "/ofertas",
    icon: Tag,
  },
  {
    title: "Servicios Farmacéuticos",
    description:
      "Atención personalizada, consejo dermocosmético, SPD, control de tensión y nutrición.",
    href: "/servicios",
    icon: Stethoscope,
  },
  {
    title: "Nuestro Espacio",
    description:
      "Recorre nuestras instalaciones en C/ del Marqués de Campo, 66, en Dénia.",
    href: "/espacio",
    icon: Camera,
  },
  {
    title: "Sobre Nosotros y Equipo",
    description:
      "Conoce al equipo de Farmacia Del Port y nuestra forma cercana de cuidar tu salud.",
    href: "/nosotros",
    icon: Users,
  },
  {
    title: "Marcas de Confianza",
    description:
      "Laboratorios líderes en dermocosmética, fotoprotección y bienestar diario.",
    href: "/marcas",
    icon: Award,
  },
  {
    title: "Contacto y Encargos",
    description:
      "Escríbenos tus dudas o encarga un producto para recogerlo sin esperas.",
    href: "/contacto",
    icon: Mail,
  },
];

export default function HomePage() {
  return (
    <PageShell>
      <HeroSection />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Descubre la farmacia
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              ¿Qué estás buscando hoy?
            </h2>
            <p className="mt-2 text-base text-foreground/75">
              Navega por cada apartado para conocer nuestras promociones,
              servicios, equipo o ponerte en contacto directo con nosotros.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {HOME_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.href}
                  href={card.href}
                  className="group flex flex-col justify-between rounded-2xl border border-border bg-surface/50 p-6 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-white hover:shadow-md"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-foreground">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/75">
                      {card.description}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    Ir a {card.title.toLowerCase()}
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </PageShell>
  );
}

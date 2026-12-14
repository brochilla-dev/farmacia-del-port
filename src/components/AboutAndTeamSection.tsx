import Image from "next/image";
import { Users } from "lucide-react";
import { PHARMACY_INFO, TEAM_MEMBERS } from "@/data/pharmacy";

export function AboutAndTeamSection() {
  return (
    <section id="nosotros" className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-5">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border shadow-xs">
              <Image
                src="/images/espacio/neon-farmacia-del-port.jpeg"
                alt="Rótulo luminoso de Farmacia Del Port sobre muro vegetal"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              Sobre nosotros y equipo
            </span>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Cercanía familiar y rigor farmacéutico en Dénia
            </h2>
            <p className="text-base leading-relaxed text-foreground/80">
              En <strong>{PHARMACY_INFO.name}</strong> creemos en la farmacia de
              barrio: escuchar primero, explicar con claridad y recomendar solo
              lo que realmente necesitas.
            </p>
            <p className="text-sm leading-relaxed text-foreground/70">
              (Aquí podemos contar la historia de tu padre y de la farmacia:
              años de experiencia, vínculo con la zona del puerto de Dénia y
              vuestra filosofía de atención al paciente.)
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-3 lg:col-span-7">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.id}
                className="flex flex-col rounded-2xl border border-border bg-white p-5 shadow-xs"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 font-serif text-xl font-bold text-primary">
                  {member.initials}
                </div>
                <h3 className="mt-4 text-base font-bold text-foreground">
                  {member.name}
                </h3>
                <p className="text-xs font-semibold text-primary">
                  {member.role}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-foreground/75">
                  {member.bio}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

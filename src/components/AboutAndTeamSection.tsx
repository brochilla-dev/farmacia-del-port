"use client";

import Image from "next/image";
import { Users, HeartHandshake, ShieldCheck, MapPin } from "lucide-react";
import { TEAM_MEMBERS } from "@/data/pharmacy";
import { ABOUT_TEXT } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";

const VALUE_ICONS = [HeartHandshake, ShieldCheck, MapPin];

export function AboutAndTeamSection() {
  const { lang } = useLanguage();
  const t = ABOUT_TEXT[lang];

  return (
    <section id="nosotros" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              {t.eyebrow}
            </span>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {t.heading}
            </h2>
            <p className="text-base leading-relaxed text-foreground/80">
              {t.p1}
            </p>
            <p className="text-sm leading-relaxed text-foreground/75">{t.p2}</p>
          </div>

          <div className="grid gap-4 lg:col-span-6">
            {t.values.map((item, idx) => {
              const Icon = VALUE_ICONS[idx] ?? HeartHandshake;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-2xl border border-border bg-surface/50 p-5 shadow-xs"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-foreground/75">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              {t.teamEyebrow}
            </span>
            <h3 className="mt-1 font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {t.teamHeading}
            </h3>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM_MEMBERS.map((member) => {
              const tr = t.members[member.id];
              const role = tr?.role ?? member.role;
              const bio = tr?.bio ?? member.bio;
              return (
                <article
                  key={member.id}
                  className="overflow-hidden rounded-2xl border border-border bg-surface/40 shadow-xs transition-shadow hover:shadow-md"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-border bg-surface-warm">
                    {member.image ? (
                      <Image
                        src={member.image}
                        alt={`${member.name} - ${role}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center font-serif text-3xl font-bold text-primary">
                        {member.initials}
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <h4 className="text-lg font-bold text-foreground">
                      {member.name}
                    </h4>
                    <p className="text-xs font-semibold text-primary">{role}</p>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/75">
                      {bio}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

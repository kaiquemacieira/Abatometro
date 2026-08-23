"use client";

import Link from "next/link";
import LiveCounter from "@/components/LiveCounter";
import ParticleField from "@/components/ParticleField";
import { useLanguage } from "@/components/LanguageProvider";
import { speciesNames } from "@/lib/i18n/translations";

interface SpeciesForHome {
  slug: string;
  nome: string;
  unidade: string;
  ratePerSecond: number;
}

export default function HomeContent({
  species,
}: {
  species: SpeciesForHome[];
}) {
  const { t, locale } = useLanguage();

  return (
    <main>
      <header className="relative border-b border-hairline px-7 pt-20 pb-14 overflow-hidden">
        <ParticleField />
        <div className="mx-auto max-w-[960px]">
          <div className="flex items-center gap-2.5 font-mono text-[12.5px] uppercase tracking-[0.18em] text-leaf-bright">
            <span className="relative inline-flex h-[7px] w-[7px] rounded-full bg-blood-bright shadow-[0_0_8px_var(--color-blood-bright)] animate-pulse" />
            {t.home.badge}
          </div>
          <h1 className="font-display font-semibold text-[clamp(38px,6.4vw,64px)] leading-[1.02] tracking-tight mt-4 mb-3.5">
            {t.home.title1}{" "}
            <em className="italic font-light text-leaf-bright">
              {t.home.titleEm}
            </em>{" "}
            {t.home.title2}
          </h1>
          <p className="text-bone-dim text-[17px] max-w-[600px] mb-7">
            {t.home.lede}
          </p>
          <div className="flex flex-wrap gap-3 mb-11">
            <Link
              href="/jornada"
              className="font-mono text-[12.5px] uppercase tracking-[0.05em] px-5 py-3 rounded-sm bg-leaf text-bg font-bold hover:bg-leaf-bright transition-colors"
            >
              {t.home.ctaJornada}
            </Link>
            <Link
              href="/ongs"
              className="font-mono text-[12.5px] uppercase tracking-[0.05em] px-5 py-3 rounded-sm border border-hairline text-bone hover:border-leaf-bright hover:text-leaf-bright transition-colors"
            >
              {t.home.ctaOngs}
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {species.map((s) => {
              const isWeight = s.unidade === "kg";
              const nome = speciesNames[s.slug]?.[locale] ?? s.nome;
              return (
                <Link key={s.slug} href={`/especie/${s.slug}`}>
                  <LiveCounter
                    ratePerSecond={s.ratePerSecond}
                    label={`${nome}${isWeight ? " (kg)" : ""}`}
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-[960px] px-7 py-16">
        <div className="flex items-baseline gap-4 mb-3 border-b border-hairline pb-3.5">
          <span className="font-mono text-earth text-[13px]">
            {t.home.sectionNum}
          </span>
          <h2 className="font-display font-medium text-[27px] tracking-tight">
            {t.home.sectionTitle}
          </h2>
        </div>
        <p className="text-bone-dim max-w-[680px] mb-4">
          {t.home.p1a}{" "}
          <Link href="/metodologia" className="text-leaf-bright underline">
            {t.home.p1link}
          </Link>
          .
        </p>
        <p className="text-bone-dim max-w-[680px]">
          {t.home.p2a}{" "}
          <Link href="/jornada" className="text-leaf-bright underline">
            {t.nav.jornada}
          </Link>{" "}
          {t.home.p2mid}{" "}
          <Link href="/como-parar" className="text-leaf-bright underline">
            {t.home.p2link2}
          </Link>{" "}
          {t.home.p2b}
        </p>
      </section>
    </main>
  );
}

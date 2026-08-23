"use client";

import Link from "next/link";
import LiveCounter from "@/components/LiveCounter";
import { useLanguage } from "@/components/LanguageProvider";
import { speciesNames } from "@/lib/i18n/translations";

interface SpeciesData {
  slug: string;
  nome: string;
  total_anual: number;
  unidade: string;
  fonte: string;
  ano_referencia: number;
}

export default function EspecieContent({
  species,
  ratePerSecond,
}: {
  species: SpeciesData;
  ratePerSecond: number;
}) {
  const { t, locale } = useLanguage();
  const isWeight = species.unidade === "kg";
  const nome = speciesNames[species.slug]?.[locale] ?? species.nome;

  const localeCode = locale === "pt" ? "pt-BR" : locale === "en" ? "en-US" : "es-ES";

  return (
    <main className="mx-auto max-w-[960px] px-7 py-16">
      <Link
        href="/"
        className="font-mono text-[11px] uppercase tracking-[0.06em] text-bone-dim hover:text-leaf-bright"
      >
        {t.especie.voltar}
      </Link>
      <h1 className="font-display font-semibold text-[clamp(32px,5vw,48px)] tracking-tight mt-4 mb-6">
        {nome}
      </h1>

      <div className="max-w-sm mb-10">
        <LiveCounter
          ratePerSecond={ratePerSecond}
          label={`${nome}${isWeight ? " (kg)" : ""}`}
        />
      </div>

      <table className="w-full border-collapse mb-4">
        <tbody>
          <tr className="border-b border-hairline">
            <th className="text-left py-2.5 pr-3 font-mono text-[11px] uppercase tracking-[0.06em] text-bone-dim font-normal">
              {t.especie.totalAnual}
            </th>
            <td className="py-2.5 text-bone">
              {species.total_anual.toLocaleString(localeCode)} {species.unidade}
            </td>
          </tr>
          <tr className="border-b border-hairline">
            <th className="text-left py-2.5 pr-3 font-mono text-[11px] uppercase tracking-[0.06em] text-bone-dim font-normal">
              {t.especie.taxaSegundo}
            </th>
            <td className="py-2.5 text-bone">
              {ratePerSecond.toFixed(4)} {species.unidade}/s
            </td>
          </tr>
          <tr className="border-b border-hairline">
            <th className="text-left py-2.5 pr-3 font-mono text-[11px] uppercase tracking-[0.06em] text-bone-dim font-normal">
              {t.especie.fonte}
            </th>
            <td className="py-2.5 text-bone">{species.fonte}</td>
          </tr>
          <tr>
            <th className="text-left py-2.5 pr-3 font-mono text-[11px] uppercase tracking-[0.06em] text-bone-dim font-normal">
              {t.especie.anoReferencia}
            </th>
            <td className="py-2.5 text-bone">{species.ano_referencia}</td>
          </tr>
        </tbody>
      </table>

      <p className="text-bone-dim text-sm">
        {t.especie.verCalculo}{" "}
        <Link href="/metodologia" className="text-leaf-bright underline">
          {t.especie.metodologiaLink}
        </Link>
        .
      </p>
    </main>
  );
}

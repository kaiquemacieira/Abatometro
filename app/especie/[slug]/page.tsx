import { notFound } from "next/navigation";
import Link from "next/link";
import LiveCounter from "@/components/LiveCounter";
import { getAllSlugs, getRate, getSpecies } from "@/lib/rate";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export default async function EspeciePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const species = getSpecies(slug);
  if (!species) notFound();

  const isWeight = species.unidade === "kg";

  return (
    <main className="mx-auto max-w-[960px] px-7 py-16">
      <Link
        href="/"
        className="font-mono text-[11px] uppercase tracking-[0.06em] text-bone-dim hover:text-leaf-bright"
      >
        ← contador geral
      </Link>
      <h1 className="font-display font-semibold text-[clamp(32px,5vw,48px)] tracking-tight mt-4 mb-6">
        {species.nome}
      </h1>

      <div className="max-w-sm mb-10">
        <LiveCounter
          ratePerSecond={getRate(slug)}
          label={`${species.nome}${isWeight ? " (kg)" : ""}`}
        />
      </div>

      <table className="w-full border-collapse mb-4">
        <tbody>
          <tr className="border-b border-hairline">
            <th className="text-left py-2.5 pr-3 font-mono text-[11px] uppercase tracking-[0.06em] text-bone-dim font-normal">
              total anual
            </th>
            <td className="py-2.5 text-bone">
              {species.total_anual.toLocaleString("pt-BR")} {species.unidade}
            </td>
          </tr>
          <tr className="border-b border-hairline">
            <th className="text-left py-2.5 pr-3 font-mono text-[11px] uppercase tracking-[0.06em] text-bone-dim font-normal">
              taxa por segundo
            </th>
            <td className="py-2.5 text-bone">
              {getRate(slug).toFixed(4)} {species.unidade}/s
            </td>
          </tr>
          <tr className="border-b border-hairline">
            <th className="text-left py-2.5 pr-3 font-mono text-[11px] uppercase tracking-[0.06em] text-bone-dim font-normal">
              fonte
            </th>
            <td className="py-2.5 text-bone">{species.fonte}</td>
          </tr>
          <tr>
            <th className="text-left py-2.5 pr-3 font-mono text-[11px] uppercase tracking-[0.06em] text-bone-dim font-normal">
              ano de referência
            </th>
            <td className="py-2.5 text-bone">{species.ano_referencia}</td>
          </tr>
        </tbody>
      </table>

      <p className="text-bone-dim text-sm">
        Ver o cálculo completo na{" "}
        <Link href="/metodologia" className="text-leaf-bright underline">
          metodologia
        </Link>
        .
      </p>
    </main>
  );
}

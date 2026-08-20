import Link from "next/link";
import LiveCounter from "@/components/LiveCounter";
import ParticleField from "@/components/ParticleField";
import { getAllSlugs, getRate, getSpecies } from "@/lib/rate";

export default function Home() {
  const slugs = getAllSlugs();

  return (
    <main>
      <header className="relative border-b border-hairline px-7 pt-20 pb-14 overflow-hidden">
        <ParticleField />
        <div className="mx-auto max-w-[960px]">
          <div className="flex items-center gap-2.5 font-mono text-[12.5px] uppercase tracking-[0.18em] text-leaf-bright">
            <span className="relative inline-flex h-[7px] w-[7px] rounded-full bg-blood-bright shadow-[0_0_8px_var(--color-blood-bright)] animate-pulse" />
            ao vivo · desde 2026
          </div>
          <h1 className="font-display font-semibold text-[clamp(38px,6.4vw,64px)] leading-[1.02] tracking-tight mt-4 mb-3.5">
            Quantos animais foram <em className="italic font-light text-leaf-bright">abatidos</em> hoje.
          </h1>
          <p className="text-bone-dim text-[17px] max-w-[600px] mb-7">
            Uma estimativa contínua, por espécie, baseada em dados anuais da
            FAOSTAT. Sem julgamento — só o número, e um caminho pra quem
            quiser diminuí-lo.
          </p>
          <div className="flex flex-wrap gap-3 mb-11">
            <Link
              href="/jornada"
              className="font-mono text-[12.5px] uppercase tracking-[0.05em] px-5 py-3 rounded-sm bg-leaf text-bg font-bold hover:bg-leaf-bright transition-colors"
            >
              começar minha jornada
            </Link>
            <Link
              href="/ongs"
              className="font-mono text-[12.5px] uppercase tracking-[0.05em] px-5 py-3 rounded-sm border border-hairline text-bone hover:border-leaf-bright hover:text-leaf-bright transition-colors"
            >
              ver ongs
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {slugs.map((slug) => {
              const species = getSpecies(slug);
              if (!species) return null;
              const isWeight = species.unidade === "kg";
              return (
                <Link key={slug} href={`/especie/${slug}`}>
                  <LiveCounter
                    ratePerSecond={getRate(slug)}
                    label={`${species.nome}${isWeight ? " (kg)" : ""}`}
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-[960px] px-7 py-16">
        <div className="flex items-baseline gap-4 mb-3 border-b border-hairline pb-3.5">
          <span className="font-mono text-earth text-[13px]">01</span>
          <h2 className="font-display font-medium text-[27px] tracking-tight">
            De onde vem o número
          </h2>
        </div>
        <p className="text-bone-dim max-w-[680px] mb-4">
          Cada contador parte do total anual reportado à FAOSTAT e é
          convertido numa taxa por segundo — uma estimativa, não uma medição
          em tempo real. Os detalhes completos do cálculo estão na{" "}
          <Link href="/metodologia" className="text-leaf-bright underline">
            página de metodologia
          </Link>
          .
        </p>
        <p className="text-bone-dim max-w-[680px]">
          Se você quer transformar essa consciência em ação, a{" "}
          <Link href="/jornada" className="text-leaf-bright underline">
            jornada
          </Link>{" "}
          tem um passo a passo sem culpa, e o{" "}
          <Link href="/como-parar" className="text-leaf-bright underline">
            comparador de impacto
          </Link>{" "}
          mostra o que cada dia sem carne já muda.
        </p>
      </section>
    </main>
  );
}

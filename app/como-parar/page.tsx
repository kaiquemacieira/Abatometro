import ImpactCalculator from "@/components/ImpactCalculator";

export const metadata = { title: "Calculadora de impacto — CONTAGEM" };

export default function ComoPararPage() {
  return (
    <main className="mx-auto max-w-[960px] px-7 py-16">
      <h1 className="font-display font-semibold text-[clamp(32px,5vw,48px)] tracking-tight mb-3">
        Dias sem carne
      </h1>
      <p className="text-bone-dim max-w-[680px] mb-8">
        Clique em começar e acompanhe ao vivo o tempo sem comer carne,
        convertido em duas estimativas: gasto evitado e vidas poupadas. Já
        está numa jornada? Digite os dias direto.
      </p>
      <ImpactCalculator />
    </main>
  );
}

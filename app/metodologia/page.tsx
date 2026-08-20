export const metadata = { title: "Metodologia — CONTAGEM" };

export default function MetodologiaPage() {
  return (
    <main className="mx-auto max-w-[960px] px-7 py-16">
      <h1 className="font-display font-semibold text-[clamp(32px,5vw,48px)] tracking-tight mb-6">
        Metodologia
      </h1>
      <p className="text-bone-dim max-w-[700px] mb-4">
        Cada contador em CONTAGEM parte de um único número: o total anual de
        abate reportado à FAOSTAT para aquela espécie. Esse total é dividido
        por 31.536.000 (o número de segundos em um ano de 365 dias),
        resultando numa taxa média por segundo.
      </p>
      <p className="text-bone-dim max-w-[700px] mb-4">
        <code className="font-mono bg-bg-raised text-earth px-1.5 py-0.5 rounded-sm text-[0.9em]">
          taxa_por_segundo = total_anual / 31536000
        </code>
      </p>
      <p className="text-bone-dim max-w-[700px] mb-4">
        O número exibido na tela é, portanto, uma <strong className="text-bone">estimativa
        contínua</strong> — não uma contagem em tempo real de abates
        individuais, que não é publicamente auditável segundo a segundo. É a
        melhor aproximação possível a partir de dados oficiais agregados.
      </p>
      <p className="text-bone-dim max-w-[700px] mb-4">
        Os dados são sincronizados uma vez por dia a partir da API da
        FAOSTAT. Se a sincronização falhar, o valor anterior é mantido — o
        contador nunca zera ou trava por causa de uma falha de rede.
      </p>
      <p className="text-bone-dim max-w-[700px]">
        O contador acumulado da home conta desde 00h00 de 1º de janeiro de
        2026 (horário de Brasília) e só reinicia na virada para 2027.
      </p>
    </main>
  );
}

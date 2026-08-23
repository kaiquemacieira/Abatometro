import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import speciesData from "@/data/species.json";

export const dynamic = "force-dynamic";

// Vercel Cron Function (passo 2). Configurada em vercel.json pra rodar
// 1x/dia. Busca o total anual mais recente da API do FAOSTAT por espécie
// e regrava data/species.json, com fallback pro dado anterior se a busca
// falhar (a fonte não pode ficar sem número por causa de uma falha de rede).
//
// ATENÇÃO — endpoint/parâmetros não verificados: `area=Brazil` restringe
// a resposta à produção nacional (não ao total global que o site exibe),
// e `item=${slug}` usa o nome em português da espécie, que não é um
// código de item válido da FAOSTAT. Enquanto isso não for corrigido com
// os parâmetros corretos da API real, este endpoint tende a retornar
// valores muito menores que o real — foi isso que fez os contadores
// "reiniciarem" com números baixos. O guard-rail abaixo impede que um
// valor assim seja gravado por engano, mas não substitui consertar a
// consulta em si.
const FAOSTAT_ENDPOINT =
  "https://faostatservices.fao.org/api/v1/en/data/QCL";

// Piso de sanidade: um novo valor só é aceito se for pelo menos 50% do
// total anual global que já está em produção. Protege contra respostas
// escopadas errado (ex: só Brasil) ou de item/endpoint incorreto, que
// derrubariam o contador pra uma fração do valor real.
const MIN_ACCEPTABLE_RATIO = 0.5;

export async function GET(request: Request) {
  const authHeader = request.headers.get("authorization");
  if (
    process.env.CRON_SECRET &&
    authHeader !== `Bearer ${process.env.CRON_SECRET}`
  ) {
    return NextResponse.json({ error: "não autorizado" }, { status: 401 });
  }

  const current = { ...speciesData } as Record<
    string,
    (typeof speciesData)[keyof typeof speciesData]
  >;
  const updated: string[] = [];
  const failed: string[] = [];
  const rejected: string[] = [];

  for (const slug of Object.keys(current)) {
    try {
      const res = await fetch(`${FAOSTAT_ENDPOINT}?area=World&item=${slug}`, {
        next: { revalidate: 0 },
      });
      if (!res.ok) throw new Error(`FAOSTAT respondeu ${res.status}`);
      const json = await res.json();
      const novoTotal = json?.data?.[0]?.Value;
      const totalAtual = current[slug].total_anual;
      const piso = totalAtual * MIN_ACCEPTABLE_RATIO;

      if (typeof novoTotal !== "number" || novoTotal <= 0) {
        failed.push(slug);
      } else if (novoTotal < piso) {
        // Valor muito abaixo do esperado: provavelmente escopo/endpoint
        // errado, não uma queda real de abate global. Mantém o dado
        // atual em vez de gravar um número quebrado.
        rejected.push(slug);
      } else {
        current[slug] = {
          ...current[slug],
          total_anual: novoTotal,
          ano_referencia: new Date().getFullYear(),
        };
        updated.push(slug);
      }
    } catch {
      failed.push(slug);
    }
  }

  if (updated.length > 0) {
    const filePath = path.join(process.cwd(), "data", "species.json");
    await fs.writeFile(filePath, JSON.stringify(current, null, 2) + "\n");
  }

  return NextResponse.json({
    sincronizado_em: new Date().toISOString(),
    atualizados: updated,
    mantidos_com_fallback: failed,
    rejeitados_por_sanidade: rejected,
  });
}

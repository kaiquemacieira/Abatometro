import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import speciesData from "@/data/species.json";

export const dynamic = "force-dynamic";

// Vercel Cron Function (passo 2). Configurada em vercel.json pra rodar
// 1x/dia. Busca o total anual mais recente da API do FAOSTAT por espécie
// e regrava data/species.json — com fallback pro dado anterior se a busca
// falhar (a fonte não pode ficar sem número por causa de uma falha de rede).
const FAOSTAT_ENDPOINT =
  "https://faostatservices.fao.org/api/v1/en/data/QCL";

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

  for (const slug of Object.keys(current)) {
    try {
      const res = await fetch(`${FAOSTAT_ENDPOINT}?area=Brazil&item=${slug}`, {
        next: { revalidate: 0 },
      });
      if (!res.ok) throw new Error(`FAOSTAT respondeu ${res.status}`);
      const json = await res.json();
      const novoTotal = json?.data?.[0]?.Value;
      if (typeof novoTotal === "number" && novoTotal > 0) {
        current[slug] = {
          ...current[slug],
          total_anual: novoTotal,
          ano_referencia: new Date().getFullYear(),
        };
        updated.push(slug);
      } else {
        failed.push(slug);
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
  });
}

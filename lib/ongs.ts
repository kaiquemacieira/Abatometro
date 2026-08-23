import ongsData from "@/data/ongs.json";

export type OngCausa =
  | "resgate"
  | "veganismo"
  | "direito-animal"
  | "jornalismo"
  | "ativismo-de-rua";

export interface Ong {
  nome: string;
  causa: OngCausa;
  resumo: string;
  site: string;
  regiao?: string;
}

export function getOngs(): Ong[] {
  return ongsData as Ong[];
}

export const CAUSA_LABELS: Record<OngCausa, string> = {
  resgate: "Resgate",
  veganismo: "Veganismo",
  "direito-animal": "Direito animal",
  jornalismo: "Jornalismo",
  "ativismo-de-rua": "Ativismo de rua",
};

export const CAUSA_COLORS: Record<OngCausa, string> = {
  resgate: "var(--color-leaf)",
  veganismo: "var(--color-leaf-bright)",
  "direito-animal": "var(--color-blood)",
  jornalismo: "var(--color-ocean)",
  "ativismo-de-rua": "var(--color-earth)",
};

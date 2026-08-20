// Constantes da calculadora de impacto (passo 12).
// ATENÇÃO: valores de exemplo pra desenvolvimento — calibrar com dados
// reais do IBGE (POF - Pesquisa de Orçamentos Familiares) e FAOSTAT antes
// de publicar. Nunca apresentar os resultados como dado científico exato
// na interface — sempre como estimativa.
export const CONSUMO_KG_DIA = 0.3; // kg de carne/dia, média estimada por pessoa
export const PRECO_MEDIO_KG = 32; // R$/kg, média estimada entre carnes
export const ANIMAIS_POR_DIA = 0.3; // estimativa simplificada de animais poupados/dia

export interface ImpactoResult {
  gastoEvitado: number;
  vidasPoupadas: number;
}

export function calcularImpacto(dias: number): ImpactoResult {
  const diasValidos = Number.isFinite(dias) && dias > 0 ? dias : 0;
  return {
    gastoEvitado: diasValidos * CONSUMO_KG_DIA * PRECO_MEDIO_KG,
    vidasPoupadas: diasValidos * ANIMAIS_POR_DIA,
  };
}

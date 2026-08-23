// Constantes e lógica da calculadora de impacto (passo 12).
//
// Metodologia "animais poupados": em vez de tratar 1kg de carne como
// equivalente a uma fração fixa de "1 animal" (o que distorce o resultado,
// já que um boi e um frango têm rendimentos de carcaça completamente
// diferentes), calculamos por espécie: quanto do consumo diário vai pra
// cada espécie (distribuição da dieta, base IBGE/POF) e dividimos pelo
// rendimento médio de carne comestível por animal daquela espécie
// (base Embrapa/FAO). A soma das frações por espécie dá o número real
// de "animais equivalentes" poupados no dia.
//
// Fontes de referência: IBGE (POF - Pesquisa de Orçamentos Familiares)
// para a distribuição da dieta, e Embrapa/FAOSTAT para os rendimentos
// médios de carcaça por espécie.

export const CONSUMO_KG_DIA = 0.3; // kg de carne/dia, média estimada por pessoa
export const PRECO_MEDIO_KG = 32; // R$/kg, média estimada entre carnes

// Perfil de cada espécie na dieta média: fração do consumo total de carne
// (percentualDieta) e quantos kg de carne comestível um único animal
// dessa espécie rende em média (rendimentoPorAnimalKg).
//
// Escalável: pra adicionar uma espécie nova (ex.: peixe, pato), basta
// incluir mais uma entrada aqui — a soma dos percentuais deve continuar
// dando 1 (100% da dieta) e o resto do cálculo se ajusta sozinho.
export interface PerfilEspecie {
  nome: string;
  percentualDieta: number; // fração da dieta, ex.: 0.5 = 50%
  rendimentoPorAnimalKg: number; // kg de carne comestível por animal abatido
}

export const PERFIL_DIETA: PerfilEspecie[] = [
  { nome: "frango", percentualDieta: 0.5, rendimentoPorAnimalKg: 1.5 },
  { nome: "bovino", percentualDieta: 0.4, rendimentoPorAnimalKg: 180 },
  { nome: "suino", percentualDieta: 0.1, rendimentoPorAnimalKg: 60 },
];

export interface ImpactoResult {
  gastoEvitado: number;
  vidasPoupadas: number;
}

/**
 * Calcula quantos animais (equivalentes, fracionados por espécie) são
 * poupados por dia dado um consumo diário de carne em kg.
 *
 * Para cada espécie: consumoDaEspecie = consumoKgDia * percentualDieta,
 * depois animaisDaEspecie = consumoDaEspecie / rendimentoPorAnimalKg.
 * O resultado final é a soma dessas frações entre todas as espécies do
 * PERFIL_DIETA — escalável a quantas espécies forem adicionadas.
 */
export function calcularAnimaisPoupadosPorDia(
  consumoKgDia: number,
  perfil: PerfilEspecie[] = PERFIL_DIETA,
): number {
  if (!Number.isFinite(consumoKgDia) || consumoKgDia <= 0) return 0;

  return perfil.reduce((total, especie) => {
    const consumoEspecie = consumoKgDia * especie.percentualDieta;
    const animaisEspecie = consumoEspecie / especie.rendimentoPorAnimalKg;
    return total + animaisEspecie;
  }, 0);
}

/** Projeta o resultado diário de calcularAnimaisPoupadosPorDia para um ano (365 dias). */
export function calcularAnimaisPoupadosPorAno(
  consumoKgDia: number,
  perfil: PerfilEspecie[] = PERFIL_DIETA,
): number {
  return calcularAnimaisPoupadosPorDia(consumoKgDia, perfil) * 365;
}

export function calcularImpacto(dias: number): ImpactoResult {
  const diasValidos = Number.isFinite(dias) && dias > 0 ? dias : 0;
  const animaisPorDia = calcularAnimaisPoupadosPorDia(CONSUMO_KG_DIA);

  return {
    gastoEvitado: diasValidos * CONSUMO_KG_DIA * PRECO_MEDIO_KG,
    vidasPoupadas: diasValidos * animaisPorDia,
  };
}

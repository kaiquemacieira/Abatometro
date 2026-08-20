import speciesData from '../data/species.json';

/**
 * Calcula a taxa de abate por segundo para cada espécie
 * Usado pelo LiveCounter e pelo contador acumulado de 2026
 */
export function getRate(slug: string): number {
  const species = speciesData[slug as keyof typeof speciesData];
  if (!species) {
    console.warn(`Espécie ${slug} não encontrada`);
    return 0;
  }

  const totalAnual = species.total_anual;
  // 365 dias * 24 horas * 3600 segundos = 31.536.000 segundos
  return totalAnual / 31536000;
}

/**
 * Retorna todos os slugs disponíveis
 */
export function getAllSlugs(): string[] {
  return Object.keys(speciesData);
}

/**
 * Retorna os dados completos de uma espécie
 */
export function getSpecies(slug: string) {
  return speciesData[slug as keyof typeof speciesData];
}
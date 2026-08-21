import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EspecieContent from "@/components/EspecieContent";
import { getAllSlugs, getRate, getSpecies } from "@/lib/rate";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const species = getSpecies(slug);
  if (!species) return {};

  const title = `${species.nome}, contador de abate`;
  const description = `Contador ao vivo estimado de ${species.nome.toLowerCase()} abatidos, dado FAOSTAT ${species.ano_referencia}. Parte do CONTAGEM, projeto de conscientização vegana.`;

  return {
    title,
    description,
    alternates: { canonical: `/especie/${slug}` },
    openGraph: { title, description },
  };
}

export default async function EspeciePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const species = getSpecies(slug);
  if (!species) notFound();

  return (
    <EspecieContent
      species={{ ...species, slug }}
      ratePerSecond={getRate(slug)}
    />
  );
}

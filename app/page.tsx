import type { Metadata } from "next";
import HomeContent from "@/components/HomeContent";
import { getAllSlugs, getRate, getSpecies } from "@/lib/rate";

export const metadata: Metadata = {
  title: "CONTAGEM, quantos animais foram abatidos hoje",
  description:
    "Contador ao vivo estimado de animais abatidos por espécie no Brasil, dados FAOSTAT. Um projeto de conscientização vegana com caminho pra reduzir o consumo de carne.",
  alternates: { canonical: "/" },
};

export default function Home() {
  const slugs = getAllSlugs();
  const species = slugs
    .map((slug) => {
      const s = getSpecies(slug);
      if (!s) return null;
      return {
        slug,
        nome: s.nome,
        unidade: s.unidade,
        ratePerSecond: getRate(slug),
      };
    })
    .filter((s): s is NonNullable<typeof s> => s !== null);

  return <HomeContent species={species} />;
}

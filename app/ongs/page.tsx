import type { Metadata } from "next";
import OngsContent from "@/components/OngsContent";
import { getOngs } from "@/lib/ongs";

export const metadata: Metadata = {
  title: "ONGs",
  description:
    "Diretório de ONGs de veganismo, direito animal e resgate no Brasil pra quem quer se envolver, doar ou aprender mais.",
  alternates: { canonical: "/ongs" },
};

export default function OngsPage() {
  const ongs = getOngs();
  return <OngsContent ongs={ongs} />;
}

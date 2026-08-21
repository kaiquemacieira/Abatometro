import type { Metadata } from "next";
import SobreContent from "@/components/SobreContent";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Conheça o CONTAGEM: um projeto de conscientização vegana com contador ao vivo de abate, diretório de ONGs de direito animal e um guia sem julgamento pra reduzir o consumo de carne.",
  alternates: { canonical: "/sobre" },
};

export default function SobrePage() {
  return <SobreContent />;
}

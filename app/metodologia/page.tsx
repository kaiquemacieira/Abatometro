import type { Metadata } from "next";
import MetodologiaContent from "@/components/MetodologiaContent";

export const metadata: Metadata = {
  title: "Metodologia",
  description:
    "Como o CONTAGEM calcula a taxa de abate por segundo a partir dos totais anuais da FAOSTAT, por espécie.",
  alternates: { canonical: "/metodologia" },
};

export default function MetodologiaPage() {
  return <MetodologiaContent />;
}

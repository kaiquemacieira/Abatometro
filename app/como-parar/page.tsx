import type { Metadata } from "next";
import ComoPararContent from "@/components/ComoPararContent";

export const metadata: Metadata = {
  title: "Calculadora de impacto vegano",
  description:
    "Acompanhe ao vivo há quanto tempo você está sem comer carne e veja o impacto da sua jornada vegana em gasto evitado e vidas poupadas.",
  alternates: { canonical: "/como-parar" },
};

export default function ComoPararPage() {
  return <ComoPararContent />;
}

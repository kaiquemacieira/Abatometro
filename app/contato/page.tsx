import type { Metadata } from "next";
import ContatoContent from "@/components/ContatoContent";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com o CONTAGEM por e-mail ou WhatsApp: sugestões de ONGs veganas, dados incorretos ou dúvidas sobre veganismo e direito animal.",
  alternates: { canonical: "/contato" },
};

export default function ContatoPage() {
  return <ContatoContent />;
}

import OngGrid from "@/components/OngGrid";
import { getOngs } from "@/lib/ongs";

export const metadata = { title: "ONGs — CONTAGEM" };

export default function OngsPage() {
  const ongs = getOngs();

  return (
    <main className="mx-auto max-w-[960px] px-7 py-16">
      <h1 className="font-display font-semibold text-[clamp(32px,5vw,48px)] tracking-tight mb-3">
        Diretório de ONGs
      </h1>
      <p className="text-bone-dim max-w-[680px] mb-8">
        Organizações de causa animal pra quem quer se envolver, doar, ou
        aprender mais. Links verificados na publicação — encontrou algo
        desatualizado?{" "}
        <a href="/contato" className="text-leaf-bright underline">
          nos avise
        </a>
        .
      </p>
      <OngGrid ongs={ongs} />
    </main>
  );
}

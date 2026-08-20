export const metadata = { title: "Sobre — CONTAGEM" };

export default function SobrePage() {
  return (
    <main className="mx-auto max-w-[960px] px-7 py-16">
      <h1 className="font-display font-semibold text-[clamp(32px,5vw,48px)] tracking-tight mb-6">
        Sobre o CONTAGEM
      </h1>
      <p className="text-bone-dim max-w-[700px] mb-4">
        CONTAGEM é um projeto de conscientização com três pilares: um
        contador ao vivo estimado de animais abatidos por espécie, um
        diretório de ONGs de causa animal, e um hub pedagógico pra quem quer
        reduzir ou parar o consumo de carne — no ritmo que fizer sentido pra
        cada pessoa.
      </p>
      <p className="text-bone-dim max-w-[700px] mb-4">
        O tom aqui é sério e direto, mas sem julgamento moral de quem está
        lendo. A ideia não é culpar ninguém — é dar visibilidade a um número
        que normalmente fica invisível, e um caminho concreto pra quem
        quiser agir.
      </p>
      <p className="text-bone-dim max-w-[700px]">
        Dúvidas, sugestões de ONGs ou dados incorretos: veja a{" "}
        <a href="/contato" className="text-leaf-bright underline">
          página de contato
        </a>
        .
      </p>
    </main>
  );
}

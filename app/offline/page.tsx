export const metadata = { title: "Offline — CONTAGEM" };

export default function OfflinePage() {
  const dataSincronizacao = new Date().toLocaleDateString("pt-BR");

  return (
    <main className="mx-auto max-w-[960px] px-7 py-16 text-center">
      <h1 className="font-display font-semibold text-[clamp(28px,4.5vw,40px)] tracking-tight mb-4">
        Você está offline
      </h1>
      <p className="text-bone-dim max-w-[500px] mx-auto">
        O contador volta a atualizar quando a conexão voltar. Dado
        sincronizado em {dataSincronizacao}.
      </p>
    </main>
  );
}

import ContactCard from "@/components/ContactCard";

export const metadata = { title: "Contato — CONTAGEM" };

export default function ContatoPage() {
  return (
    <main className="mx-auto max-w-[960px] px-7 py-16">
      <h1 className="font-display font-semibold text-[clamp(32px,5vw,48px)] tracking-tight mb-3">
        Fale comigo
      </h1>
      <p className="text-bone-dim max-w-[680px] mb-10">
        Canal direto pra quem quiser sugerir uma ONG, relatar um dado
        incorreto, ou simplesmente conversar sobre a causa.
      </p>
      <div className="grid sm:grid-cols-2 gap-4">
        <ContactCard
          icone="email"
          valor="kaaiqq@gmail.com"
          href="mailto:kaaiqq@gmail.com"
          nota="Resposta em até alguns dias — melhor canal pra sugestões mais longas."
        />
        <ContactCard
          icone="whatsapp"
          valor="(79) 98852-9932"
          href="https://wa.me/5579988529932"
          target="_blank"
          nota="Contato mais rápido, direto — clique pra abrir a conversa."
        />
      </div>
    </main>
  );
}

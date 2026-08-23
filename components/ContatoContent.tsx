"use client";

import ContactCard from "@/components/ContactCard";
import { useLanguage } from "@/components/LanguageProvider";

export default function ContatoContent() {
  const { t } = useLanguage();
  return (
    <main className="mx-auto max-w-[960px] px-7 py-16">
      <h1 className="font-display font-semibold text-[clamp(32px,5vw,48px)] tracking-tight mb-3">
        {t.contato.title}
      </h1>
      <p className="text-bone-dim max-w-[680px] mb-10">{t.contato.lede}</p>
      <div className="grid sm:grid-cols-2 gap-4">
        <ContactCard
          tipo="email"
          valor="kaaiqq@gmail.com"
          href="mailto:kaaiqq@gmail.com"
          nota={t.contato.emailNota}
        />
        <ContactCard
          tipo="whatsapp"
          valor="(79) 98852-9932"
          href="https://wa.me/5579988529932"
          target="_blank"
          nota={t.contato.whatsappNota}
        />
      </div>
    </main>
  );
}

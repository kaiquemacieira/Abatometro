"use client";

import { useLanguage } from "@/components/LanguageProvider";

export default function SobreContent() {
  const { t } = useLanguage();
  return (
    <main className="mx-auto max-w-[960px] px-7 py-16">
      <h1 className="font-display font-semibold text-[clamp(32px,5vw,48px)] tracking-tight mb-6">
        {t.sobre.title}
      </h1>
      <p className="text-bone-dim max-w-[700px] mb-4">{t.sobre.p1}</p>
      <p className="text-bone-dim max-w-[700px] mb-4">{t.sobre.p2}</p>
      <p className="text-bone-dim max-w-[700px]">
        {t.sobre.p3a}{" "}
        <a href="/contato" className="text-leaf-bright underline">
          {t.sobre.p3link}
        </a>
        .
      </p>
    </main>
  );
}

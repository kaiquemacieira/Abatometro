"use client";

import { useLanguage } from "@/components/LanguageProvider";

export default function MetodologiaContent() {
  const { t } = useLanguage();
  return (
    <main className="mx-auto max-w-[960px] px-7 py-16">
      <h1 className="font-display font-semibold text-[clamp(32px,5vw,48px)] tracking-tight mb-6">
        {t.metodologia.title}
      </h1>
      <p className="text-bone-dim max-w-[700px] mb-4">{t.metodologia.p1}</p>
      <p className="text-bone-dim max-w-[700px] mb-4">
        <code className="font-mono bg-bg-raised text-earth px-1.5 py-0.5 rounded-sm text-[0.9em]">
          {t.metodologia.formula}
        </code>
      </p>
      <p className="text-bone-dim max-w-[700px] mb-4">
        {t.metodologia.p3a}{" "}
        <strong className="text-bone">{t.metodologia.p3strong}</strong>,{" "}
        {t.metodologia.p3b}
      </p>
      <p className="text-bone-dim max-w-[700px] mb-4">{t.metodologia.p4}</p>
      <p className="text-bone-dim max-w-[700px]">{t.metodologia.p5}</p>
    </main>
  );
}

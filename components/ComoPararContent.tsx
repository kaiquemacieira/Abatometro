"use client";

import ImpactCalculator from "@/components/ImpactCalculator";
import { useLanguage } from "@/components/LanguageProvider";

export default function ComoPararContent() {
  const { t } = useLanguage();
  return (
    <main className="mx-auto max-w-[960px] px-7 py-16">
      <h1 className="font-display font-semibold text-[clamp(32px,5vw,48px)] tracking-tight mb-3">
        {t.comoParar.title}
      </h1>
      <p className="text-bone-dim max-w-[680px] mb-8">{t.comoParar.lede}</p>
      <ImpactCalculator />
    </main>
  );
}

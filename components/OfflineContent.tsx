"use client";

import { useLanguage } from "@/components/LanguageProvider";

export default function OfflineContent() {
  const { t, locale } = useLanguage();
  const localeCode = locale === "pt" ? "pt-BR" : locale === "en" ? "en-US" : "es-ES";
  const dataSincronizacao = new Date().toLocaleDateString(localeCode);

  return (
    <main className="mx-auto max-w-[960px] px-7 py-16 text-center">
      <h1 className="font-display font-semibold text-[clamp(28px,4.5vw,40px)] tracking-tight mb-4">
        {t.offline.title}
      </h1>
      <p className="text-bone-dim max-w-[500px] mx-auto">
        {t.offline.p} {dataSincronizacao}.
      </p>
    </main>
  );
}

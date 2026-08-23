"use client";

import { useLanguage } from "./LanguageProvider";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="mx-auto max-w-[960px] px-7 py-10 pb-24 md:pb-10 flex flex-wrap justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.04em] text-bone-dim border-t border-hairline">
      <span>CONTAGEM</span>
      <span>{t.footer.dados}</span>
      <span>{t.footer.dev}</span>
    </footer>
  );
}

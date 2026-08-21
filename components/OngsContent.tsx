"use client";

import OngGrid from "@/components/OngGrid";
import { useLanguage } from "@/components/LanguageProvider";
import type { Ong } from "@/lib/ongs";

export default function OngsContent({ ongs }: { ongs: Ong[] }) {
  const { t } = useLanguage();
  return (
    <main className="mx-auto max-w-[960px] px-7 py-16">
      <h1 className="font-display font-semibold text-[clamp(32px,5vw,48px)] tracking-tight mb-3">
        {t.ongs.title}
      </h1>
      <p className="text-bone-dim max-w-[680px] mb-8">
        {t.ongs.lede}{" "}
        <a href="/contato" className="text-leaf-bright underline">
          {t.ongs.avise}
        </a>
        .
      </p>
      <OngGrid ongs={ongs} />
    </main>
  );
}

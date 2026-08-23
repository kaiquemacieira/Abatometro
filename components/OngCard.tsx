"use client";

import { CAUSA_COLORS, type Ong } from "@/lib/ongs";
import { useLanguage } from "./LanguageProvider";
import { causaLabels } from "@/lib/i18n/translations";

export default function OngCard({ ong }: { ong: Ong }) {
  const { locale, t } = useLanguage();
  return (
    <div
      className="flex flex-col gap-2.5 rounded-md border border-hairline bg-bg-card p-5 transition-transform hover:-translate-y-0.5"
      style={{ borderTop: `3px solid ${CAUSA_COLORS[ong.causa]}` }}
    >
      <span
        className="font-mono text-[10.5px] uppercase tracking-[0.06em] w-fit px-2 py-0.5 rounded-sm"
        style={{ color: CAUSA_COLORS[ong.causa] }}
      >
        {causaLabels[ong.causa][locale]}
      </span>
      <h3 className="font-sans font-semibold text-[15.5px] text-bone">
        {ong.nome}
      </h3>
      <p className="text-bone-dim text-sm flex-1">{ong.resumo}</p>
      {ong.regiao && (
        <span className="font-mono text-[10.5px] text-bone-dim">
          {ong.regiao}
        </span>
      )}
      <a
        href={ong.site}
        target="_blank"
        rel="noopener noreferrer"
        className="font-mono text-[11px] uppercase tracking-[0.05em] text-leaf-bright hover:underline w-fit"
      >
        {t.ongs.visitar}
      </a>
    </div>
  );
}

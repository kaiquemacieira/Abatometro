"use client";

import { useState } from "react";
import OngCard from "./OngCard";
import { CAUSA_LABELS, type Ong, type OngCausa } from "@/lib/ongs";

export default function OngGrid({ ongs }: { ongs: Ong[] }) {
  const [filtro, setFiltro] = useState<OngCausa | "todas">("todas");
  const causas = Object.keys(CAUSA_LABELS) as OngCausa[];
  const filtradas =
    filtro === "todas" ? ongs : ongs.filter((o) => o.causa === filtro);

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setFiltro("todas")}
          className={`font-mono text-[11px] uppercase tracking-[0.05em] px-3 py-1.5 rounded-sm border transition-colors ${
            filtro === "todas"
              ? "border-leaf-bright text-leaf-bright"
              : "border-hairline text-bone-dim hover:text-bone"
          }`}
        >
          todas
        </button>
        {causas.map((causa) => (
          <button
            key={causa}
            onClick={() => setFiltro(causa)}
            className={`font-mono text-[11px] uppercase tracking-[0.05em] px-3 py-1.5 rounded-sm border transition-colors ${
              filtro === causa
                ? "border-leaf-bright text-leaf-bright"
                : "border-hairline text-bone-dim hover:text-bone"
            }`}
          >
            {CAUSA_LABELS[causa]}
          </button>
        ))}
      </div>

      <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }}>
        {filtradas.map((ong) => (
          <OngCard key={ong.nome} ong={ong} />
        ))}
      </div>
    </div>
  );
}

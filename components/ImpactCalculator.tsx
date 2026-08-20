"use client";

import { useEffect, useRef, useState } from "react";
import { calcularImpacto } from "@/lib/impact-config";

const STORAGE_KEY = "contagem:inicio-sem-carne";

function formatClock(diffMs: number) {
  const dias = Math.floor(diffMs / 86400000);
  const horas = Math.floor((diffMs % 86400000) / 3600000);
  const min = Math.floor((diffMs % 3600000) / 60000);
  return `${dias}d ${horas}h ${min}min`;
}

export default function ImpactCalculator() {
  const [liveStart, setLiveStart] = useState<number | null>(null);
  const [clock, setClock] = useState("0d 0h 0min");
  const [manualDias, setManualDias] = useState("0");
  const [resultado, setResultado] = useState<{
    gastoEvitado: number;
    vidasPoupadas: number;
  } | null>(null);
  const intervalRef = useRef<number | null>(null);

  // sessionStorage só existe no navegador: lido depois de montado (evita
  // mismatch de hidratação, já que o servidor não tem acesso a ele).
  // Supabase seria a fonte quando houver login; sem autenticação
  // implementada ainda, o fallback é sessionStorage — dura a sessão do
  // navegador, como pedido na proposta.
  useEffect(() => {
    const saved = window.sessionStorage.getItem(STORAGE_KEY);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (saved) setLiveStart(Number(saved));
  }, []);

  useEffect(() => {
    if (liveStart === null) return;

    function tick() {
      const diffMs = Date.now() - (liveStart as number);
      setClock(formatClock(diffMs));
      setResultado(calcularImpacto(diffMs / 86400000));
    }

    tick();
    intervalRef.current = window.setInterval(tick, 1000);
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, [liveStart]);

  function handleComecar() {
    const now = Date.now();
    window.sessionStorage.setItem(STORAGE_KEY, String(now));
    setLiveStart(now);
  }

  function handleCalcularManual() {
    const dias = parseFloat(manualDias) || 0;
    setResultado(calcularImpacto(dias));
  }

  return (
    <div className="rounded-md border border-hairline bg-bg-raised p-6">
      {liveStart === null ? (
        <button
          type="button"
          onClick={handleComecar}
          className="font-mono text-[12.5px] uppercase tracking-[0.05em] px-5 py-3 rounded-sm bg-leaf text-bg font-bold hover:bg-leaf-bright transition-colors"
        >
          começar agora
        </button>
      ) : (
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-bone-dim mb-1.5">
            você está sem comer carne há
          </div>
          <div className="font-mono font-bold tabular-nums text-leaf-bright text-[clamp(22px,4vw,30px)]">
            {clock}
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-end gap-2.5 mt-5">
        <label htmlFor="diasInput" className="text-bone-dim text-sm">
          já estou nessa há
        </label>
        <input
          id="diasInput"
          type="number"
          min={0}
          value={manualDias}
          onChange={(e) => setManualDias(e.target.value)}
          className="w-24 rounded-sm border border-hairline bg-bg px-2.5 py-1.5 text-bone font-mono tabular-nums"
        />
        <label htmlFor="diasInput" className="text-bone-dim text-sm">
          dias
        </label>
        <button
          type="button"
          onClick={handleCalcularManual}
          className="font-mono text-[12px] uppercase tracking-[0.05em] px-4 py-1.5 rounded-sm border border-hairline text-bone hover:border-leaf-bright hover:text-leaf-bright transition-colors"
        >
          calcular
        </button>
      </div>

      {resultado && (
        <div className="grid sm:grid-cols-2 gap-3 mt-6">
          <div className="rounded-sm border border-hairline bg-bg-card p-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-bone-dim mb-1.5">
              gasto evitado
            </div>
            <div className="font-mono font-bold text-[22px] text-bone">
              {resultado.gastoEvitado.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
            </div>
          </div>
          <div className="rounded-sm border border-hairline bg-bg-card p-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-bone-dim mb-1.5">
              vidas poupadas (estimativa)
            </div>
            <div className="font-mono font-bold text-[22px] text-leaf-bright">
              {resultado.vidasPoupadas.toFixed(1).replace(".", ",")}
            </div>
          </div>
        </div>
      )}

      <p className="text-bone-dim text-xs mt-5 max-w-[620px]">
        Estimativa simplificada para fins de conscientização: considera
        consumo médio de 0,3kg de carne/dia a R$32/kg e uma média de 0,3
        animal poupado por dia — números que precisam ser recalibrados com
        fontes como IBGE (POF) e FAOSTAT antes de ir ao ar, pra não
        apresentar estimativa como dado exato.
      </p>
    </div>
  );
}

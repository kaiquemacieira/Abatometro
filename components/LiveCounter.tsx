"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "./LanguageProvider";

// 00h00 de 01/01/2026, horário de Brasília (-03:00). O contador nunca
// reinicia sozinho, só na virada pra 2027 (passo 11), idealmente via
// env var pra não depender de deploy manual todo ano.
const YEAR_START = new Date(
  process.env.NEXT_PUBLIC_CONTADOR_INICIO ?? "2026-01-01T00:00:00-03:00"
).getTime();

interface LiveCounterProps {
  ratePerSecond: number;
  label: string;
  decimals?: number;
}

export default function LiveCounter({
  ratePerSecond,
  label,
  decimals = 0,
}: LiveCounterProps) {
  const { t } = useLanguage();
  const [display, setDisplay] = useState("0");
  const [flash, setFlash] = useState(false);
  const lastWhole = useRef(0);

  useEffect(() => {
    let raf: number;

    function tick() {
      // requestAnimationFrame em vez de setInterval: sem drift acumulado,
      // o valor é sempre recalculado a partir do tempo real decorrido.
      const elapsedSeconds = Math.max(0, (Date.now() - YEAR_START) / 1000);
      const value = elapsedSeconds * ratePerSecond;
      const whole = Math.floor(value);

      setDisplay(
        decimals > 0
          ? value.toFixed(decimals).replace(".", ",")
          : whole.toLocaleString("pt-BR")
      );

      if (whole !== lastWhole.current) {
        lastWhole.current = whole;
        setFlash(true);
        window.setTimeout(() => setFlash(false), 80);
      }

      raf = requestAnimationFrame(tick);
    }

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [ratePerSecond, decimals]);

  return (
    <div
      className={`rounded-sm border border-hairline bg-bg-raised px-4 py-3 ${
        flash ? "counter-flash" : ""
      }`}
    >
      <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-bone-dim mb-1.5">
        {label}
      </div>
      <div className="font-mono font-bold tabular-nums text-blood-bright text-[clamp(22px,4vw,32px)]">
        {display}
      </div>
      <div className="font-mono text-[10.5px] text-bone-dim mt-1.5">
        <strong className="text-blood-bright font-bold">2026</strong>{" "}
        · {t.counter.continua}
      </div>
    </div>
  );
}

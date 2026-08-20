"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "contagem:reduzir-movimento";

/**
 * Toggle de acessibilidade independente da preferência do sistema
 * (passo 7). Quando ativado, adiciona a classe .force-reduced-motion
 * no <html>, que o globals.css usa pra desligar animações.
 */
export default function ReducedMotionToggle() {
  const [reduced, setReduced] = useState(false);

  // localStorage só existe no navegador: lido depois de montado (evita
  // mismatch de hidratação, já que o texto do botão depende desse valor).
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReduced(window.localStorage.getItem(STORAGE_KEY) === "1");
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("force-reduced-motion", reduced);
  }, [reduced]);

  function toggle() {
    const next = !reduced;
    setReduced(next);
    window.localStorage.setItem(STORAGE_KEY, next ? "1" : "0");
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={reduced}
      className="font-mono text-[11px] uppercase tracking-[0.04em] text-bone-dim hover:text-leaf-bright transition-colors border border-hairline rounded-sm px-2 py-1"
      title="Reduzir movimento"
    >
      {reduced ? "movimento: reduzido" : "reduzir movimento"}
    </button>
  );
}

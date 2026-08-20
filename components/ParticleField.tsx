"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const ParticleFieldCanvas = dynamic(() => import("./ParticleFieldCanvas"), {
  ssr: false,
});

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

// Detecta dispositivo de baixo desempenho de forma simples: sem WebGL,
// poucos núcleos de CPU, ou preferência de "reduzir movimento" (do SO
// ou do toggle manual — passo 7) — em qualquer um desses casos cai pro
// fundo estático em gradiente.
function isLowPerfDevice(): boolean {
  if (!supportsWebGL()) return true;
  const cores = navigator.hardwareConcurrency ?? 4;
  if (cores <= 2) return true;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  if (document.documentElement.classList.contains("force-reduced-motion"))
    return true;
  return false;
}

export default function ParticleField() {
  const [render3d, setRender3d] = useState(false);

  // A detecção de WebGL/CPU só existe no navegador: o servidor sempre
  // renderiza o fallback estático primeiro (evita mismatch de
  // hidratação) e o canvas 3D substitui depois de montado, se o
  // dispositivo aguentar.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRender3d(!isLowPerfDevice());
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {render3d ? (
        <ParticleFieldCanvas />
      ) : (
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 650px 320px at 10% 0%, rgba(91,140,81,0.16), transparent 70%), radial-gradient(ellipse 500px 400px at 92% 20%, rgba(74,146,161,0.10), transparent 70%)",
          }}
        />
      )}
    </div>
  );
}

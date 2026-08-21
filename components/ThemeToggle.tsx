"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

const STORAGE_KEY = "contagem:tema";

/**
 * Alterna entre tema claro e escuro trocando a classe .light no <html>.
 * O globals.css redefine as variáveis de cor sob essa classe, então
 * todos os componentes que usam as classes utilitárias (bg-bg, text-bone
 * etc.) já se adaptam automaticamente, sem precisar de lógica extra.
 *
 * Um script inline no <head> (ver layout.tsx) aplica a classe antes da
 * hidratação, pra evitar o flash de tema errado no carregamento.
 */
export default function ThemeToggle() {
  // Claro é o padrão do site (ver themeInitScript em layout.tsx);
  // o valor real é sincronizado com a classe do <html> no useEffect abaixo.
  const [light, setLight] = useState(true);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLight(document.documentElement.classList.contains("light"));
  }, []);

  function toggle() {
    const next = !light;
    setLight(next);
    document.documentElement.classList.toggle("light", next);
    window.localStorage.setItem(STORAGE_KEY, next ? "light" : "dark");
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={light}
      aria-label={light ? "Ativar tema escuro" : "Ativar tema claro"}
      title={light ? "Tema escuro" : "Tema claro"}
      className="flex items-center justify-center w-7 h-7 rounded-sm border border-hairline text-bone-dim hover:text-leaf-bright transition-colors shrink-0"
    >
      {light ? <Moon size={14} /> : <Sun size={14} />}
    </button>
  );
}

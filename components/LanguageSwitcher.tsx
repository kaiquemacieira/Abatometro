"use client";

import { useEffect, useRef, useState } from "react";
import { LOCALES, LOCALE_LABELS } from "@/lib/i18n/translations";
import { useLanguage } from "./LanguageProvider";

export default function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div className="relative shrink-0" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Trocar idioma / change language / cambiar idioma"
        title={LOCALE_LABELS[locale].name}
        className="flex items-center gap-1 justify-center h-7 px-2 rounded-sm border border-hairline text-bone-dim hover:text-leaf-bright transition-colors font-mono text-[11px]"
      >
        <span aria-hidden="true">{LOCALE_LABELS[locale].flag}</span>
        <span className="uppercase">{locale}</span>
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute right-0 mt-1.5 w-40 rounded-sm border border-hairline bg-bg-card shadow-lg overflow-hidden z-50"
        >
          {LOCALES.map((l) => (
            <li key={l}>
              <button
                type="button"
                role="option"
                aria-selected={locale === l}
                onClick={() => {
                  setLocale(l);
                  setOpen(false);
                }}
                className={`w-full flex items-center gap-2 px-3 py-2 text-left text-sm hover:bg-bg-raised transition-colors ${
                  locale === l ? "text-leaf-bright" : "text-bone"
                }`}
              >
                <span aria-hidden="true">{LOCALE_LABELS[l].flag}</span>
                {LOCALE_LABELS[l].name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

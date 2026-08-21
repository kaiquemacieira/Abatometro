"use client";

import Link from "next/link";
import ReducedMotionToggle from "./ReducedMotionToggle";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";
import InstallButton from "./InstallButton";
import { useLanguage } from "./LanguageProvider";

export default function Nav() {
  const { t } = useLanguage();

  const links = [
    { href: "/", label: t.nav.contador },
    { href: "/jornada", label: t.nav.jornada },
    { href: "/ongs", label: t.nav.ongs },
    { href: "/como-parar", label: t.nav.calculadora },
    { href: "/metodologia", label: t.nav.metodologia },
    { href: "/sobre", label: t.nav.sobre },
    { href: "/contato", label: t.nav.contato },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-bg/90 backdrop-blur-md border-b border-hairline">
      <div className="mx-auto max-w-[960px] px-7 flex items-center justify-between py-3.5 gap-4">
        <Link
          href="/"
          className="font-mono text-[13px] tracking-[0.06em] text-leaf-bright shrink-0"
        >
          {t.nav.brand}
        </Link>
        <div className="flex items-center gap-4 flex-wrap justify-end">
          <div className="hidden md:flex gap-5 font-mono text-[11.5px] uppercase tracking-[0.04em]">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-bone-dim hover:text-leaf-bright transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>
          <InstallButton />
          <ReducedMotionToggle />
          <ThemeToggle />
          <LanguageSwitcher />
        </div>
      </div>
    </nav>
  );
}

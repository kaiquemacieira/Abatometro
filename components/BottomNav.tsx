"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Sprout, HeartHandshake, Calculator, User } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

export default function BottomNav() {
  const pathname = usePathname();
  const { t } = useLanguage();

  const items = [
    { href: "/", label: t.bottomNav.contador, Icon: Home },
    { href: "/jornada", label: t.bottomNav.jornada, Icon: Sprout },
    { href: "/ongs", label: t.bottomNav.ongs, Icon: HeartHandshake },
    { href: "/como-parar", label: t.bottomNav.calculadora, Icon: Calculator },
    { href: "/sobre", label: t.bottomNav.sobre, Icon: User },
  ];

  return (
    <nav
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-bg/95 backdrop-blur-md border-t border-hairline pb-[env(safe-area-inset-bottom)]"
      aria-label="navegação principal"
    >
      <div className="flex items-stretch justify-between">
        {items.map(({ href, label, Icon }) => {
          const active =
            href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex-1 flex flex-col items-center justify-center gap-1 py-2.5 transition-colors ${
                active ? "text-leaf-bright" : "text-bone-dim"
              }`}
              aria-current={active ? "page" : undefined}
            >
              <Icon
                size={22}
                strokeWidth={active ? 2.4 : 1.8}
                aria-hidden="true"
              />
              <span className="font-mono text-[9.5px] uppercase tracking-[0.03em]">
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

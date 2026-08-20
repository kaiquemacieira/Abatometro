import Link from "next/link";
import ReducedMotionToggle from "./ReducedMotionToggle";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/", label: "contador" },
  { href: "/jornada", label: "jornada" },
  { href: "/ongs", label: "ongs" },
  { href: "/como-parar", label: "calculadora" },
  { href: "/metodologia", label: "metodologia" },
  { href: "/sobre", label: "sobre" },
  { href: "/contato", label: "contato" },
];

export default function Nav() {
  return (
    <nav className="sticky top-0 z-50 bg-bg/90 backdrop-blur-md border-b border-hairline">
      <div className="mx-auto max-w-[960px] px-7 flex items-center justify-between py-3.5 gap-4">
        <Link
          href="/"
          className="font-mono text-[13px] tracking-[0.06em] text-leaf-bright shrink-0"
        >
          CONTAGEM
        </Link>
        <div className="flex items-center gap-4 flex-wrap justify-end">
          <div className="flex gap-5 font-mono text-[11.5px] uppercase tracking-[0.04em]">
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
          <ReducedMotionToggle />
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}

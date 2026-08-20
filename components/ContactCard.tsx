export default function ContactCard({
  icone,
  valor,
  href,
  nota,
  target,
}: {
  icone: string;
  valor: string;
  href: string;
  nota: string;
  target?: "_blank";
}) {
  return (
    <a
      href={href}
      target={target}
      rel={target ? "noopener noreferrer" : undefined}
      className="flex flex-col gap-2 rounded-md border border-hairline bg-bg-card p-6 hover:border-leaf-bright transition-colors"
    >
      <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-leaf-bright">
        {icone}
      </span>
      <span className="font-sans font-semibold text-bone">{valor}</span>
      <p className="text-bone-dim text-sm">{nota}</p>
    </a>
  );
}

export default function InfoCard({
  titulo,
  children,
}: {
  titulo: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-md border border-hairline bg-bg-card p-5">
      <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-leaf-bright mb-2">
        {titulo}
      </div>
      <p className="text-bone-dim text-sm">{children}</p>
    </div>
  );
}

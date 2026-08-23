export default function MythCard({
  mito,
  fato,
}: {
  mito: string;
  fato: string;
}) {
  return (
    <div className="grid sm:grid-cols-2 gap-3 mb-3">
      <div className="rounded-md border border-hairline bg-bg-raised p-4">
        <span className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-blood-bright block mb-1.5">
          mito
        </span>
        <p className="text-bone-dim text-sm">{mito}</p>
      </div>
      <div className="rounded-md border border-hairline bg-bg-raised p-4">
        <span className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-leaf-bright block mb-1.5">
          fato
        </span>
        <p className="text-bone-dim text-sm">{fato}</p>
      </div>
    </div>
  );
}

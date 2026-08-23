export default function TimelineStep({
  numero,
  titulo,
  children,
}: {
  numero: number;
  titulo: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative pl-9 pb-8 border-l border-hairline last:border-transparent last:pb-0">
      <span className="absolute left-[-9px] top-0 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-leaf text-bg font-mono text-[10px] font-bold">
        {numero}
      </span>
      <h4 className="font-sans font-semibold text-[15px] text-bone mb-1.5">
        {titulo}
      </h4>
      <p className="text-bone-dim text-sm max-w-[620px]">{children}</p>
    </div>
  );
}

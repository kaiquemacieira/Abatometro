import { Mail } from "lucide-react";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.87.5 3.62 1.44 5.15L2 22l5.09-1.53a9.86 9.86 0 0 0 4.95 1.32h.01c5.46 0 9.9-4.45 9.9-9.91C21.95 6.45 17.5 2 12.04 2Zm5.79 14.11c-.24.68-1.4 1.32-1.93 1.4-.5.08-1.09.11-1.75-.11-.4-.13-.92-.31-1.6-.6-2.8-1.21-4.63-4.02-4.77-4.21-.14-.19-1.14-1.52-1.14-2.9 0-1.37.72-2.05.98-2.33.24-.27.53-.34.71-.34h.5c.16 0 .38-.03.58.44.24.57.81 1.98.88 2.12.07.14.11.3.02.49-.09.19-.14.3-.28.46-.14.16-.29.36-.42.48-.14.13-.28.28-.12.55.16.27.71 1.17 1.52 1.9 1.05.94 1.93 1.23 2.2 1.37.27.14.43.12.59-.07.16-.19.68-.79.86-1.06.18-.27.36-.22.6-.13.24.09 1.55.73 1.82.86.27.14.45.2.51.32.07.12.07.65-.17 1.33Z" />
    </svg>
  );
}

export default function ContactCard({
  tipo,
  valor,
  href,
  nota,
  target,
}: {
  tipo: "email" | "whatsapp";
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
      className="flex flex-col gap-3 rounded-md border border-hairline bg-bg-card p-6 hover:border-leaf-bright transition-colors"
    >
      <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.06em] text-leaf-bright">
        {tipo === "email" ? (
          <Mail size={16} aria-hidden="true" />
        ) : (
          <WhatsAppIcon className="w-4 h-4" />
        )}
        {tipo === "email" ? "email" : "whatsapp"}
      </span>
      <span className="font-sans font-semibold text-bone">{valor}</span>
      <p className="text-bone-dim text-sm">{nota}</p>
    </a>
  );
}

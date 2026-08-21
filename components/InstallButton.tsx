"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

function isStandalone() {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    // iOS Safari
    (window.navigator as { standalone?: boolean }).standalone === true
  );
}

/**
 * Aparece só quando o navegador sinaliza (via beforeinstallprompt) que o
 * PWA pode ser instalado, ou seja, quando ainda não está instalado. Some
 * assim que a instalação é concluída, e volta a aparecer se o app for
 * desinstalado e o navegador disparar o evento de novo.
 */
export default function InstallButton() {
  const { t } = useLanguage();
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [installing, setInstalling] = useState(false);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setInstalled(isStandalone());

    function onBeforeInstallPrompt(e: Event) {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setInstalled(false);
    }

    function onAppInstalled() {
      setInstalled(true);
      setDeferredPrompt(null);
      setInstalling(false);
    }

    window.addEventListener("beforeinstallprompt", onBeforeInstallPrompt);
    window.addEventListener("appinstalled", onAppInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstallPrompt);
      window.removeEventListener("appinstalled", onAppInstalled);
    };
  }, []);

  if (installed || !deferredPrompt) return null;

  async function handleInstall() {
    if (!deferredPrompt) return;
    setInstalling(true);
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setInstalled(true);
    }
    setDeferredPrompt(null);
    setInstalling(false);
  }

  return (
    <button
      type="button"
      onClick={handleInstall}
      disabled={installing}
      className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.05em] px-3 py-1.5 rounded-sm bg-leaf text-bg font-bold hover:bg-leaf-bright transition-colors shrink-0 disabled:opacity-60"
    >
      <Download size={13} aria-hidden="true" />
      {installing ? t.install.installing : t.install.cta}
    </button>
  );
}

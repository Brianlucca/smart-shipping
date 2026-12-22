import { Download } from "lucide-react";
import { useInstall } from "../hooks/useInstall";

export default function InstallButton() {
  const { available, install, showHelp } = useInstall();
  if (!available) return null;

  return (
    <div className="relative">
      <button type="button" className="btn" onClick={install} aria-label="Instalar o app">
        <Download className="h-5 w-5" />
        <span className="hidden sm:inline">Instalar</span>
      </button>
      {showHelp && (
        <p role="status" className="absolute right-0 top-full z-10 mt-2 w-64 rounded-xl border border-line bg-bg p-3 text-sm">
          No iPhone: no Safari, toque em Compartilhar e depois em “Adicionar à Tela de Início”.
        </p>
      )}
    </div>
  );
}

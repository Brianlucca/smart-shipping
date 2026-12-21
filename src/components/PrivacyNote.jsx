import { Clock, ShieldCheck, UserX, FileCheck } from "lucide-react";
import { formatBytes } from "../utils/format";

export default function PrivacyNote({ limits }) {
  const minutes = Math.round(limits.fileTtlMs / 60000);
  const items = [
    { Icon: Clock, text: `Os arquivos somem sozinhos em ${minutes} minutos` },
    { Icon: UserX, text: "Sem login e sem cadastro" },
    { Icon: FileCheck, text: `Até ${formatBytes(limits.maxFileBytes)} por arquivo, vídeo até ${formatBytes(limits.maxVideoBytes)}` },
  ];
  const exts = limits.allowedTypes.exts.map((e) => e.replace(/^\./, "").toUpperCase());

  return (
    <aside className="rounded-card border border-line bg-surface p-5 text-sm" aria-label="Privacidade e limites">
      <ul className="grid gap-2 sm:grid-cols-3">
        {items.map(({ Icon, text }) => (
          <li key={text} className="flex items-start gap-2 text-muted">
            <Icon className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            {text}
          </li>
        ))}
      </ul>
      <details className="mt-3 text-muted">
        <summary className="flex min-h-[44px] cursor-pointer items-center gap-2 font-medium text-fg">
          <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />
          Quais tipos de arquivo posso enviar?
        </summary>
        <p className="pb-1">
          Imagens, vídeos, áudios, PDF, Word, Excel, PowerPoint, TXT, CSV e ZIP ({exts.join(", ")}).
          Projeto educacional: não envie dados sensíveis.
        </p>
      </details>
    </aside>
  );
}

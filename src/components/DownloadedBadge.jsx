import { CheckCheck } from "lucide-react";

export default function DownloadedBadge() {
  return (
    <p className="inline-flex items-center gap-1 text-xs font-semibold text-accent" role="status">
      <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
      Baixado
    </p>
  );
}

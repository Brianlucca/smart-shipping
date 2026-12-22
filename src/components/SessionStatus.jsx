import { useNow } from "../hooks/useNow";
import { formatCountdown } from "../utils/format";

const label = ({ sent, downloaded, received }) => {
  if (received) return `Chegou: ${received} do celular`;
  if (downloaded) return `Baixado no celular: ${downloaded} de ${sent}`;
  if (sent) return `Prontos para o celular: ${sent}`;
  return "Aguardando envio";
};

export default function SessionStatus({ expiresAt, sent, downloaded, received }) {
  const now = useNow();
  const active = sent || received;

  return (
    <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm">
      <span role="status" className={`inline-flex items-center gap-1.5 font-semibold ${active ? "text-accent" : "text-fg"}`}>
        <span className={`h-2 w-2 rounded-full ${active ? "bg-accent" : "animate-pulse bg-muted"}`} aria-hidden="true" />
        {label({ sent, downloaded, received })}
      </span>
      <span className="text-muted">
        · QR válido por <span className="tabular-nums">{formatCountdown(expiresAt - now)}</span>
      </span>
    </p>
  );
}

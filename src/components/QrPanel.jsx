import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Check, Copy, RefreshCcw } from "lucide-react";
import { useNow } from "../hooks/useNow";
import { formatCountdown } from "../utils/format";

export default function QrPanel({ session, state, error, sentCount = 0, onRenew }) {
  const now = useNow();
  const [copied, setCopied] = useState(false);
  const ready = state === "ready" && session;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(session.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copie o link e abra no celular:", session.url);
    }
  };

  return (
    <section className="rounded-card border border-line bg-surface p-6 text-center" aria-labelledby="qr-title">
      <h2 id="qr-title" className="mb-1 text-lg font-semibold">
        <span className="text-muted">2. </span>Escaneie com o celular
      </h2>
      <p className="mb-4 text-sm text-muted">Abra a câmera do celular e aponte para o código. Não precisa instalar nada.</p>

      <div className="mx-auto grid aspect-square w-full max-w-[260px] place-items-center rounded-2xl bg-white p-3">
        {ready ? (
          <QRCodeSVG value={session.url} size={236} className="h-full w-full" title="QR Code da sessão" />
        ) : (
          <p className="px-4 text-sm text-slate-600" role="status">
            {state === "loading" && "Gerando código…"}
            {state === "expired" && "Este código expirou. Toque em Novo código."}
            {state === "error" && (error || "Não foi possível gerar o código. Tente de novo.")}
          </p>
        )}
      </div>

      {ready && (
        <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm">
          <span role="status" className={`inline-flex items-center gap-1.5 font-semibold ${sentCount ? "text-accent" : "text-fg"}`}>
            <span className={`h-2 w-2 rounded-full ${sentCount ? "bg-accent" : "animate-pulse bg-muted"}`} aria-hidden="true" />
            {sentCount ? `Enviado: ${sentCount} no celular` : "Aguardando envio"}
          </span>
          <span className="text-muted">
            · código válido por <span className="tabular-nums">{formatCountdown(session.expiresAt - now)}</span>
          </span>
        </p>
      )}

      <div className="mt-5 grid grid-cols-2 gap-2">
        <button type="button" className="btn" onClick={copy} disabled={!ready}>
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copied ? "Link copiado" : "Copiar link"}
        </button>
        <button type="button" className="btn" onClick={onRenew} disabled={state === "loading"}>
          <RefreshCcw className={`h-4 w-4 ${state === "loading" ? "animate-spin" : ""}`} />
          Novo código
        </button>
      </div>
    </section>
  );
}

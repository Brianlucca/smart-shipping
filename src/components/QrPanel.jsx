import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Check, Copy, RefreshCcw } from "lucide-react";

export default function QrPanel({ session, state, error, onRenew }) {
  const [copied, setCopied] = useState(false);
  const ready = state === "ready" && session;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(session.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copie o link:", session.url);
    }
  };

  return (
    <section className="rounded-card border border-line bg-surface p-6 text-center" aria-labelledby="qr-title">
      <h2 id="qr-title" className="mb-1 text-base font-semibold">
        Escaneie no celular
      </h2>
      <p className="mb-5 text-sm text-muted">Abra a câmera e aponte para o código.</p>

      <div className="mx-auto grid aspect-square w-full max-w-[240px] place-items-center rounded-2xl bg-white p-3">
        {ready ? (
          <QRCodeSVG value={session.url} size={216} className="h-full w-full" title="QR Code da sessão" />
        ) : (
          <p className="px-4 text-sm text-slate-600" role="status">
            {state === "loading" && "Gerando código…"}
            {state === "expired" && "Sessão expirada."}
            {state === "error" && (error || "Servidor indisponível.")}
          </p>
        )}
      </div>

      {ready && <p className="mt-4 break-all text-xs text-muted">{session.url}</p>}

      <div className="mt-5 grid grid-cols-2 gap-2">
        <button type="button" className="btn" onClick={copy} disabled={!ready}>
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copied ? "Copiado" : "Copiar link"}
        </button>
        <button type="button" className="btn" onClick={onRenew} disabled={state === "loading"}>
          <RefreshCcw className={`h-4 w-4 ${state === "loading" ? "animate-spin" : ""}`} />
          Nova sessão
        </button>
      </div>
    </section>
  );
}

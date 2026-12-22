import { QRCodeSVG } from "qrcode.react";
import { RefreshCcw } from "lucide-react";
import CopyButton from "./CopyButton";
import PairCode from "./PairCode";
import PasswordSetting from "./PasswordSetting";
import SessionStatus from "./SessionStatus";
import { sessionPath } from "../utils/route";

const MESSAGES = {
  loading: "Gerando QR…",
  expired: "Este QR expirou. Toque em Novo QR.",
};

export default function QrPanel({ session, state, error, sent, downloaded, received, onRenew, onPassword }) {
  const ready = state === "ready" && session;
  const link = ready ? `${window.location.origin}${sessionPath(session.id)}` : "";

  return (
    <section className="rounded-card border border-line bg-surface p-6 text-center" aria-labelledby="qr-title">
      <h2 id="qr-title" className="mb-1 text-lg font-semibold">
        <span className="text-muted">2. </span>
        <span className="sm:hidden">Mostre este QR</span>
        <span className="hidden sm:inline">Escaneie com o celular</span>
      </h2>
      <p className="mb-4 text-sm text-muted">
        <span className="sm:hidden">No outro aparelho, abra a câmera e aponte para o código.</span>
        <span className="hidden sm:inline">Abra a câmera do celular e aponte para o código.</span> Não precisa instalar nada.
      </p>

      <div className="mx-auto grid aspect-square w-full max-w-[260px] place-items-center rounded-2xl bg-white p-3">
        {ready ? (
          <QRCodeSVG value={link} size={236} className="h-full w-full" title="QR Code da sessão" />
        ) : (
          <p className="px-4 text-sm text-slate-600" role="status">
            {MESSAGES[state] || error || "Não foi possível gerar o QR. Tente de novo."}
          </p>
        )}
      </div>

      {ready && <SessionStatus expiresAt={session.expiresAt} sent={sent} downloaded={downloaded} received={received} />}

      <div className="mt-5 grid grid-cols-2 gap-2">
        <CopyButton value={link} label="Copiar link" copiedLabel="Link copiado" disabled={!ready} />
        <button type="button" className="btn" onClick={onRenew} disabled={state === "loading"}>
          <RefreshCcw className={`h-4 w-4 ${state === "loading" ? "animate-spin" : ""}`} />
          Novo QR
        </button>
      </div>

      {ready && (
        <>
          <PairCode key={session.id} sessionId={session.id} />
          <PasswordSetting key={`password-${session.id}`} active={session.passwordRequired} onChange={onPassword} />
        </>
      )}
    </section>
  );
}

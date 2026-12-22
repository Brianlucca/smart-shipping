import PasswordGate from "./PasswordGate";

export default function SessionGate({ state, error, onRetry, onUnlock, children }) {
  if (state === "ready") return children;
  if (state === "locked") return <PasswordGate onUnlock={onUnlock} />;

  return (
    <div className="rounded-card border border-dashed border-line bg-surface p-8 text-center" role="status">
      {state === "loading" && <p className="text-muted">Conectando ao computador…</p>}
      {state === "expired" && (
        <>
          <p className="text-lg font-semibold">Esta sessão expirou</p>
          <p className="mt-1 text-muted">Volte ao computador e gere um novo QR Code.</p>
          <a href="/" className="btn mt-4">
            Ir para o início
          </a>
        </>
      )}
      {state === "error" && (
        <>
          <p className="text-muted">{error}</p>
          <button type="button" className="btn mt-4" onClick={onRetry}>
            Tentar de novo
          </button>
        </>
      )}
    </div>
  );
}

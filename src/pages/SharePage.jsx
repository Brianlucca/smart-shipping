import { useEffect, useState } from "react";
import CodeForm from "../components/CodeForm";
import SessionGate from "../components/SessionGate";
import ShareSend from "../components/ShareSend";
import { useSession } from "../hooks/useSession";
import { clearShared, readShared } from "../services/shareStore";

function ShareSession({ id, shared }) {
  const data = useSession(id);
  return (
    <SessionGate state={data.state} error={data.error} onRetry={() => data.renew()} onUnlock={data.unlock}>
      <ShareSend session={data.session} sync={data.sync} shared={shared} />
    </SessionGate>
  );
}

const summary = ({ files, text }) => {
  if (!files.length) return "1 texto pronto para enviar.";
  return `${files.length} arquivo(s)${text ? " e 1 texto" : ""} prontos para enviar.`;
};

export default function SharePage() {
  const [shared, setShared] = useState();
  const [sessionId, setSessionId] = useState("");

  useEffect(() => {
    readShared()
      .then((pending) => setShared(pending ?? null))
      .catch(() => setShared(null));
  }, []);

  const discard = async () => {
    await clearShared().catch(() => {});
    setSessionId("");
    setShared(null);
  };

  if (shared === undefined) return null;

  return (
    <main className="mx-auto max-w-xl space-y-4 px-4 pb-16">
      <h1 className="text-2xl font-bold">Enviar para o computador</h1>
      {!shared && (
        <div className="rounded-card border border-line bg-surface p-5 text-sm text-muted">
          <p>
            Nada para enviar. No Android, instale o Smart Shipping e use “Compartilhar” em uma foto, arquivo ou link. No
            iPhone essa opção não existe: abra o link da sessão.
          </p>
          <a href="/" className="btn mt-4">
            Ir para o início
          </a>
        </div>
      )}
      {shared && !sessionId && (
        <div className="space-y-3 rounded-card border border-line bg-surface p-5">
          <p className="font-semibold">{summary(shared)}</p>
          <p className="text-sm text-muted">No computador, abra o Smart Shipping e toque em “Gerar código de 6 números”.</p>
          <CodeForm onResolved={({ id }) => setSessionId(id)} submitLabel="Continuar" />
        </div>
      )}
      {shared && sessionId && <ShareSession id={sessionId} shared={shared} />}
      {shared && (
        <button type="button" className="btn w-full text-muted" onClick={discard}>
          Descartar
        </button>
      )}
    </main>
  );
}

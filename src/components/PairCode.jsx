import { useState } from "react";
import { Hash } from "lucide-react";
import { useNow } from "../hooks/useNow";
import { createCode } from "../services/api";
import { formatCountdown } from "../utils/format";

export default function PairCode({ sessionId }) {
  const now = useNow();
  const [pair, setPair] = useState(null);
  const [error, setError] = useState("");
  const live = pair && pair.codeExpiresAt > now;

  const generate = async () => {
    setError("");
    try {
      setPair(await createCode(sessionId));
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div className="mt-3">
      {live ? (
        <div className="rounded-2xl border border-accent/60 bg-accent/10 p-3" role="status">
          <p className="select-all text-4xl font-bold tabular-nums tracking-[0.2em]">{pair.code}</p>
          <p className="mt-1 text-sm text-muted">
            No celular, abra <span className="font-semibold text-fg">{window.location.host}</span> e toque em “Tenho um
            código”. Só funciona uma vez: depois de usado, gere outro. Expira em{" "}
            <span className="tabular-nums">{formatCountdown(pair.codeExpiresAt - now)}</span>.
          </p>
          <button type="button" className="btn mt-2" onClick={() => setPair(null)}>
            Já usei, esconder
          </button>
        </div>
      ) : (
        <button type="button" className="btn w-full" onClick={generate}>
          <Hash className="h-4 w-4" aria-hidden="true" />
          Sem câmera? Gerar código de 6 números
        </button>
      )}
      {error && (
        <p className="mt-2 text-sm text-danger" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

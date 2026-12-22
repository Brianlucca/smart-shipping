import { useState } from "react";
import { resolveCode } from "../services/api";
import { clearToken } from "../services/tokens";

export default function CodeForm({ onResolved, submitLabel = "Entrar" }) {
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const target = await resolveCode(code);
      // Quem entra por código sempre digita a senha, mesmo na aba que criou a sessão.
      clearToken(target.id);
      onResolved(target);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-2">
      <label htmlFor="pair-code" className="block text-sm text-muted">
        Digite os 6 números que aparecem no computador
      </label>
      <div className="flex gap-2">
        <input
          id="pair-code"
          className="field min-w-0 flex-1 text-center text-xl tabular-nums tracking-[0.3em]"
          inputMode="numeric"
          autoComplete="one-time-code"
          placeholder="000000"
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
          autoFocus
        />
        <button type="submit" className="btn btn-primary" disabled={code.length !== 6 || busy}>
          {busy ? "Aguarde…" : submitLabel}
        </button>
      </div>
      {error && (
        <p className="text-sm text-danger" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}

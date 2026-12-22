import { useState } from "react";
import { Lock } from "lucide-react";

export default function PasswordGate({ onUnlock }) {
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await onUnlock(password);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-3 rounded-card border border-line bg-surface p-5">
      <h2 className="flex items-center gap-2 text-lg font-semibold">
        <Lock className="h-5 w-5 text-accent" aria-hidden="true" />
        Digite a senha
      </h2>
      <p className="text-sm text-muted">Quem abriu o código no computador protegeu com uma senha.</p>
      <input
        type="password"
        className="field w-full"
        aria-label="Senha"
        maxLength={64}
        required
        autoFocus
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="submit" className="btn btn-primary w-full" disabled={busy || password.length < 4}>
        {busy ? "Aguarde…" : "Entrar"}
      </button>
      {error && (
        <p className="text-sm text-danger" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}

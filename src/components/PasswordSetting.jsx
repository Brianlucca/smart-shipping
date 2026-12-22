import { useState } from "react";
import { Lock } from "lucide-react";

export default function PasswordSetting({ active, onChange }) {
  const [password, setPassword] = useState("");

  if (active) {
    return (
      <p className="mt-3 flex flex-wrap items-center justify-center gap-2 text-sm">
        <Lock className="h-4 w-4 text-accent" aria-hidden="true" />
        <span>Protegido com senha.</span>
        <button type="button" className="min-h-[44px] px-2 font-semibold text-muted underline" onClick={() => onChange("")}>
          Tirar (gera outro QR)
        </button>
      </p>
    );
  }

  const submit = (e) => {
    e.preventDefault();
    onChange(password);
  };

  return (
    <details className="mt-2 text-sm">
      <summary className="flex min-h-[44px] cursor-pointer items-center justify-center gap-2 font-medium text-muted">
        <Lock className="h-4 w-4" aria-hidden="true" />
        Proteger com senha (opcional)
      </summary>
      <form onSubmit={submit} className="space-y-2">
        <div className="flex gap-2">
          <input
            type="password"
            className="field min-w-0 flex-1"
            aria-label="Senha da sessão"
            placeholder="4 caracteres ou mais"
            autoComplete="new-password"
            minLength={4}
            maxLength={64}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit" className="btn">
            Ativar
          </button>
        </div>
        <p className="text-muted">Isso gera um novo QR Code. O que já foi enviado não passa para ele.</p>
      </form>
    </details>
  );
}

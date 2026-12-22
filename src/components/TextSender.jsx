import { useState } from "react";
import { MessageSquareText } from "lucide-react";
import { sendText } from "../services/api";

export default function TextSender({ sessionId, from, onSent, initialText = "" }) {
  const [text, setText] = useState(initialText);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await sendText(sessionId, text, from);
      setText("");
      await onSent();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <details className="rounded-card border border-line bg-surface px-5 py-2" open={initialText ? true : undefined}>
      <summary className="flex min-h-[44px] cursor-pointer items-center gap-2 text-sm font-semibold">
        <MessageSquareText className="h-4 w-4 text-accent" aria-hidden="true" />
        Enviar texto ou link
      </summary>
      <form onSubmit={submit} className="space-y-2 pb-3">
        <textarea
          className="field w-full py-2"
          rows={3}
          maxLength={5000}
          aria-label="Texto ou link"
          placeholder="Cole aqui um link, endereço, recado…"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit" className="btn w-full" disabled={!sessionId || busy || !text.trim()}>
          {busy ? "Enviando…" : "Enviar texto"}
        </button>
        {error && (
          <p className="text-sm text-danger" role="alert">
            {error}
          </p>
        )}
      </form>
    </details>
  );
}

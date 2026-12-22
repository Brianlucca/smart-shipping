import { Send, X } from "lucide-react";
import FileIcon from "./FileIcon";
import { formatBytes } from "../utils/format";

export default function FileQueue({ items, maxBatchBytes, maxFiles, overLimit, overBatch, progress, sending, error, sendLabel = "Enviar para o celular", onRemove, onSend }) {
  if (!items.length && !error) return null;
  const canSend = items.some((i) => !i.reason) && !overLimit && !overBatch && !sending;

  return (
    <section className="rounded-card border border-line bg-surface p-5" aria-labelledby="queue-title">
      <h2 id="queue-title" className="mb-3 text-base font-semibold">
        Prontos para enviar ({items.length})
      </h2>

      <ul className="divide-y divide-line">
        {items.map(({ id, file, reason }) => (
          <li key={id} className="flex items-center gap-3 py-2">
            <FileIcon type={file.type} className="h-5 w-5 shrink-0 text-muted" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{file.name}</p>
              <p className={`text-xs ${reason ? "text-danger" : "text-muted"}`}>
                {reason || formatBytes(file.size)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onRemove(id)}
              disabled={sending}
              aria-label={`Remover ${file.name}`}
              className="grid h-11 w-11 place-items-center rounded-xl text-muted hover:bg-line/50 hover:text-fg"
            >
              <X className="h-4 w-4" />
            </button>
          </li>
        ))}
      </ul>

      {overLimit && (
        <p className="mt-3 text-sm text-danger" role="alert">
          Dá para enviar até {maxFiles} arquivos por vez. Tire alguns da lista.
        </p>
      )}
      {overBatch && (
        <p className="mt-3 text-sm text-danger" role="alert">
          Os arquivos juntos passam de {formatBytes(maxBatchBytes)}. Tire alguns da lista.
        </p>
      )}
      {error && (
        <p className="mt-3 text-sm text-danger" role="alert">
          {error}
        </p>
      )}

      {sending && (
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-line" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full bg-accent transition-all" style={{ width: `${progress}%` }} />
        </div>
      )}

      {items.length > 0 && (
        <button type="button" className="btn btn-primary mt-4 w-full" onClick={onSend} disabled={!canSend}>
          <Send className="h-4 w-4" />
          {sending ? `Enviando… ${progress}%` : sendLabel}
        </button>
      )}
    </section>
  );
}

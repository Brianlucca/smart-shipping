import { Send } from "lucide-react";
import PreviewModal from "./PreviewModal";
import QueueItem from "./QueueItem";
import { formatBytes } from "../utils/format";
import { usePreview } from "../hooks/usePreview";

export default function FileQueue({ items, maxBatchBytes, maxFiles, overLimit, overBatch, progress, sending, error, sendLabel = "Enviar para o celular", onRemove, onSend }) {
  const [preview, setPreview] = usePreview(items);
  if (!items.length && !error) return null;
  const canSend = items.some((i) => !i.reason) && !overLimit && !overBatch && !sending;

  return (
    <section className="rounded-card border border-line bg-surface p-5" aria-labelledby="queue-title">
      <h2 id="queue-title" className="mb-3 text-base font-semibold">
        Prontos para enviar ({items.length})
      </h2>

      <ul className="divide-y divide-line">
        {items.map(({ id, file, reason }) => (
          <QueueItem key={id} id={id} file={file} reason={reason} disabled={sending} onRemove={() => onRemove(id)} onPreview={setPreview} />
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
      {preview && <PreviewModal file={preview} onClose={() => setPreview(null)} />}
    </section>
  );
}

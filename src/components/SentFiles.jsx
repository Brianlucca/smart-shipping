import { Trash2 } from "lucide-react";
import DownloadedBadge from "./DownloadedBadge";
import FileIcon from "./FileIcon";
import { useNow } from "../hooks/useNow";
import { formatBytes, formatCountdown } from "../utils/format";

export default function SentFiles({ title, files, onDelete }) {
  const now = useNow();
  if (!files.length) return null;

  return (
    <section className="rounded-card border border-line bg-surface p-5" aria-labelledby="sent-title">
      <h2 id="sent-title" className="mb-3 text-base font-semibold">
        {title}
      </h2>
      <ul className="divide-y divide-line">
        {files.map((file) => (
          <li key={file.id} className="flex items-center gap-3 py-2">
            <FileIcon kind={file.kind} className="h-5 w-5 shrink-0 text-accent" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{file.name}</p>
              <p className="text-xs text-muted">
                {formatBytes(file.bytes)} · some em{" "}
                <span className="tabular-nums text-danger">{formatCountdown(file.expiresAt - now)}</span>
              </p>
              {file.downloadedAt && <DownloadedBadge />}
            </div>
            <button
              type="button"
              onClick={() => onDelete(file.id)}
              aria-label={`Apagar ${file.name}`}
              className="icon-btn hover:text-danger"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

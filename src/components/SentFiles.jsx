import { Trash2 } from "lucide-react";
import DownloadedBadge from "./DownloadedBadge";
import FileRow from "./FileRow";
import PreviewModal from "./PreviewModal";
import { useNow } from "../hooks/useNow";
import { formatBytes, formatCountdown } from "../utils/format";
import { usePreview } from "../hooks/usePreview";

export default function SentFiles({ title, files, onDelete }) {
  const now = useNow();
  const [preview, setPreview] = usePreview(files);
  if (!files.length) return null;

  return (
    <section className="rounded-card border border-line bg-surface p-5" aria-labelledby="sent-title">
      <h2 id="sent-title" className="mb-3 text-base font-semibold">
        {title}
      </h2>
      <ul className="divide-y divide-line">
        {files.map((file) => (
          <FileRow
            key={file.id}
            file={file}
            onPreview={setPreview}
            meta={
              <>
                <span className="block text-xs text-muted">
                  {formatBytes(file.bytes)} · some em{" "}
                  <span className="tabular-nums text-danger">{formatCountdown(file.expiresAt - now)}</span>
                </span>
                {file.downloadedAt && <DownloadedBadge />}
              </>
            }
          >
            <button type="button" onClick={() => onDelete(file.id)} aria-label={`Apagar ${file.name}`} className="icon-btn hover:text-danger">
              <Trash2 className="h-4 w-4" />
            </button>
          </FileRow>
        ))}
      </ul>
      {preview && <PreviewModal file={preview} onClose={() => setPreview(null)} />}
    </section>
  );
}

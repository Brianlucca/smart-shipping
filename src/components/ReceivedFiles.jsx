import { useState } from "react";
import { Download } from "lucide-react";
import DownloadedBadge from "./DownloadedBadge";
import Thumbnail from "./Thumbnail";
import PreviewModal from "./PreviewModal";
import { useNow } from "../hooks/useNow";
import { downloadLink } from "../services/api";
import { formatBytes, formatCountdown } from "../utils/format";

export default function ReceivedFiles({ title, files, zipUrl, me }) {
  const now = useNow();
  const [preview, setPreview] = useState(null);
  if (!files.length) return null;

  return (
    <section className="rounded-card border border-accent/60 bg-surface p-5" aria-labelledby="received-title">
      <h2 id="received-title" className="mb-2 text-base font-semibold" aria-live="polite">
        {title} ({files.length})
      </h2>
      {files.length > 1 && zipUrl && (
        <a className="btn btn-primary mb-2 w-full" href={downloadLink(zipUrl, me)}>
          <Download className="h-4 w-4" aria-hidden="true" />
          Baixar tudo (.zip)
        </a>
      )}
      <ul className="divide-y divide-line">
        {files.map((file) => (
          <li key={file.id} className="flex items-center gap-3 py-2">
            <Thumbnail file={file} onPreview={setPreview} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium" title={file.name}>
                {file.name}
              </p>
              <p className="text-xs text-muted">
                {formatBytes(file.bytes)} · some em{" "}
                <span className="tabular-nums text-danger">{formatCountdown(file.expiresAt - now)}</span>
              </p>
              {file.downloadedAt && <DownloadedBadge />}
            </div>
            <a className={`btn shrink-0 px-3 ${file.downloadedAt ? "" : "btn-primary"}`} href={downloadLink(file.downloadUrl, me)} aria-label={`Baixar ${file.name}`}>
              Baixar
            </a>
          </li>
        ))}
      </ul>
      {preview && <PreviewModal file={preview} onClose={() => setPreview(null)} />}
    </section>
  );
}

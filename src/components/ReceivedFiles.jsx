import { Download } from "lucide-react";
import DownloadedBadge from "./DownloadedBadge";
import FileRow from "./FileRow";
import PreviewModal from "./PreviewModal";
import { useNow } from "../hooks/useNow";
import { downloadLink } from "../services/api";
import { formatBytes, formatCountdown } from "../utils/format";
import { usePreview } from "../hooks/usePreview";

export default function ReceivedFiles({ title, files, zipUrl, me }) {
  const now = useNow();
  const [preview, setPreview] = usePreview(files);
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
            <a className={`btn shrink-0 px-3 ${file.downloadedAt ? "" : "btn-primary"}`} href={downloadLink(file.downloadUrl, me)} aria-label={`Baixar ${file.name}`}>
              Baixar
            </a>
          </FileRow>
        ))}
      </ul>
      {preview && <PreviewModal file={preview} onClose={() => setPreview(null)} />}
    </section>
  );
}

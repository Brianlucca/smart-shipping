import { useState } from "react";
import { FolderUp } from "lucide-react";
import { formatBytes } from "../utils/format";
import { buildAccept } from "../utils/fileRules";

export default function DropZone({
  onFiles,
  disabled,
  maxBytes,
  maxVideoBytes,
  allowedTypes,
  title,
  hint,
}) {
  const [dragging, setDragging] = useState(false);

  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    if (!disabled) onFiles(e.dataTransfer.files);
  };

  return (
    <label
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
      className={`flex cursor-pointer flex-col items-center gap-2 rounded-card border-2 border-dashed px-6 py-12 text-center transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent ${
        dragging ? "border-accent bg-accent/10" : "border-line bg-surface hover:border-accent/60"
      } ${disabled ? "pointer-events-none opacity-50" : ""}`}
    >
      <span className="text-lg font-semibold">
        {title ?? (
          <>
            <span className="text-muted">1. </span>Escolha os arquivos<span className="hidden sm:inline"> do seu PC</span>
          </>
        )}
      </span>
      <span className="btn btn-primary mt-1 px-6">
        <FolderUp className="h-5 w-5" aria-hidden="true" />
        Escolher arquivos
      </span>
      <span className={`text-sm text-muted ${hint ? "" : "hidden sm:block"}`}>
        {hint ?? "ou arraste e solte aqui · também dá para colar (Ctrl+V)"}
      </span>
      <span className="text-xs text-muted">Até {formatBytes(maxBytes)} por arquivo, vídeo até {formatBytes(maxVideoBytes)}</span>
      <input
        type="file"
        multiple
        accept={buildAccept(allowedTypes)}
        disabled={disabled}
        className="sr-only"
        onChange={(e) => {
          onFiles(e.target.files);
          e.target.value = "";
        }}
      />
    </label>
  );
}

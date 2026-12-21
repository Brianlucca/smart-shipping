import { useState } from "react";
import { UploadCloud } from "lucide-react";
import { formatBytes } from "../utils/format";

export default function DropZone({ onFiles, disabled, maxBytes }) {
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
      className={`flex cursor-pointer flex-col items-center gap-2 rounded-card border-2 border-dashed px-6 py-10 text-center transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent ${
        dragging ? "border-accent bg-accent/10" : "border-line bg-surface hover:border-accent/60"
      } ${disabled ? "pointer-events-none opacity-50" : ""}`}
    >
      <UploadCloud className="h-9 w-9 text-accent" aria-hidden="true" />
      <span className="font-semibold">Arraste arquivos aqui, clique ou cole (Ctrl+V)</span>
      <span className="text-sm text-muted">Até {formatBytes(maxBytes)} por arquivo</span>
      <input
        type="file"
        multiple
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

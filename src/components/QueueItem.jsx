import { useEffect, useState } from "react";
import { X } from "lucide-react";
import FileRow from "./FileRow";
import { fileKind, formatBytes } from "../utils/format";

export default function QueueItem({ id, file, reason, disabled, onRemove, onPreview }) {
  const [url, setUrl] = useState("");

  useEffect(() => {
    const local = URL.createObjectURL(file);
    setUrl(local);
    return () => URL.revokeObjectURL(local);
  }, [file]);

  const meta = <span className={`block text-xs ${reason ? "text-danger" : "text-muted"}`}>{reason || formatBytes(file.size)}</span>;

  return (
    <FileRow file={{ id, name: file.name, kind: fileKind(file.type), url }} meta={meta} onPreview={onPreview}>
      <button type="button" onClick={onRemove} disabled={disabled} aria-label={`Remover ${file.name}`} className="icon-btn hover:text-fg">
        <X className="h-4 w-4" />
      </button>
    </FileRow>
  );
}

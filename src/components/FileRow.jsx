import { useState } from "react";
import { Eye } from "lucide-react";
import FileIcon from "./FileIcon";

const PREVIEWABLE = ["image", "video", "audio", "pdf"];

export default function FileRow({ file, meta, onPreview, children }) {
  // HEIC e links já apagados não abrem no navegador: cai no ícone.
  const [brokenUrl, setBrokenUrl] = useState("");
  const broken = brokenUrl === file.url;
  const canPreview = Boolean(file.url) && !broken && PREVIEWABLE.includes(file.kind);
  const Area = canPreview ? "button" : "div";
  const props = canPreview ? { type: "button", onClick: () => onPreview(file) } : {};

  return (
    <li className="flex items-center gap-2 py-2">
      <Area {...props} className="flex min-w-0 flex-1 items-center gap-3 rounded-xl text-left">
        <span className="relative grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-xl bg-line/50 text-accent">
          {file.kind === "image" && file.url && !broken ? (
            <img src={file.url} alt="" loading="lazy" onError={() => setBrokenUrl(file.url)} className="h-full w-full object-cover" />
          ) : (
            <FileIcon kind={file.kind} />
          )}
          {canPreview && (
            <span className="absolute bottom-0.5 right-0.5 rounded-md bg-black/65 p-0.5 text-white">
              <Eye className="h-3 w-3" aria-hidden="true" />
            </span>
          )}
        </span>
        <span className="min-w-0 flex-1">
          {canPreview && <span className="sr-only">Ver </span>}
          <span className={`break-all text-sm font-medium ${canPreview ? "line-clamp-2" : "block"}`}>{file.name}</span>
          {meta}
        </span>
      </Area>
      {children}
    </li>
  );
}

import { useEffect, useRef } from "react";

function Media({ file }) {
  const className = "max-h-[70vh] w-full rounded-lg object-contain";
  if (file.kind === "image") return <img src={file.url} alt={file.name} className={className} />;
  if (file.kind === "video") return <video src={file.url} controls autoPlay className={className} />;
  if (file.kind === "audio") return <audio src={file.url} controls className="w-full" />;
  return <iframe src={file.url} title={file.name} className="h-[70vh] w-full rounded-lg bg-white" />;
}

export default function PreviewModal({ file, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    ref.current.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      aria-label={file.name}
      className="w-[min(100%-2rem,60rem)] rounded-card border border-line bg-surface p-3 text-fg backdrop:bg-black/75"
    >
      <button type="button" className="btn mb-2 w-full" onClick={() => ref.current.close()}>
        Fechar
      </button>
      <p className="mb-2 break-all text-sm">{file.name}</p>
      <Media file={file} />
      {file.kind === "pdf" && (
        <a className="btn mt-2 w-full" href={file.url} target="_blank" rel="noopener noreferrer">
          Não apareceu? Abrir o PDF
        </a>
      )}
    </dialog>
  );
}

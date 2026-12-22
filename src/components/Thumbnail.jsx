import FileIcon from "./FileIcon";

const PREVIEWABLE = ["image", "video", "audio", "pdf"];

export default function Thumbnail({ file, onPreview }) {
  const box = "grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-xl bg-line/50 text-accent";
  const content =
    file.kind === "image" ? (
      <img src={file.url} alt="" loading="lazy" className="h-full w-full object-cover" />
    ) : (
      <FileIcon kind={file.kind} />
    );

  if (!PREVIEWABLE.includes(file.kind)) return <span className={box}>{content}</span>;

  return (
    <button type="button" className={box} onClick={() => onPreview(file)} aria-label={`Ver ${file.name}`}>
      {content}
    </button>
  );
}

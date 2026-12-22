import { splitLinks } from "../utils/links";

export default function LinkedText({ text }) {
  return (
    <p className="whitespace-pre-wrap break-words text-sm">
      {splitLinks(text).map(({ part, isLink }, i) =>
        isLink ? (
          <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="break-all text-accent underline">
            {part}
          </a>
        ) : (
          part
        ),
      )}
    </p>
  );
}

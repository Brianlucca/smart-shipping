import { Trash2 } from "lucide-react";
import CopyButton from "./CopyButton";
import LinkedText from "./LinkedText";
import { useNow } from "../hooks/useNow";

const OTHER_SIDE = { pc: "Veio do computador", phone: "Veio do celular" };

export default function TextList({ texts, me, onDelete }) {
  const now = useNow();
  const live = texts.filter((t) => t.expiresAt > now);
  if (!live.length) return null;

  return (
    <section className="rounded-card border border-line bg-surface p-5" aria-labelledby="texts-title">
      <h2 id="texts-title" className="mb-2 text-base font-semibold">
        Textos e links
      </h2>
      <ul className="divide-y divide-line">
        {live.map((item) => (
          <li key={item.id} className="py-3">
            <p className="mb-1 text-xs text-muted">{item.from === me ? "Você enviou" : OTHER_SIDE[item.from]}</p>
            <LinkedText text={item.text} />
            <div className="mt-2 flex justify-end gap-2">
              <CopyButton value={item.text} />
              <button type="button" onClick={() => onDelete(item.id)} aria-label="Apagar texto" className="icon-btn hover:text-danger">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

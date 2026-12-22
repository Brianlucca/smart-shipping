import { Check, Copy } from "lucide-react";
import { useCopy } from "../hooks/useCopy";

export default function CopyButton({ value, label = "Copiar", copiedLabel = "Copiado", className = "btn", disabled }) {
  const { copied, copy } = useCopy();
  const Icon = copied ? Check : Copy;

  return (
    <button type="button" className={className} onClick={() => copy(value)} disabled={disabled}>
      <Icon className="h-4 w-4" aria-hidden="true" />
      {copied ? copiedLabel : label}
    </button>
  );
}

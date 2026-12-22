import { useState } from "react";

// Fecha a prévia quando o arquivo sai da lista (enviado, apagado ou expirado).
export function usePreview(items) {
  const [preview, setPreview] = useState(null);
  if (preview && !items.some((i) => i.id === preview.id)) setPreview(null);
  return [preview, setPreview];
}

import { useCallback, useEffect, useState } from "react";
import { checkFile } from "../utils/fileRules";

let nextId = 0;

export function useFileQueue(limits) {
  const [items, setItems] = useState([]);

  const add = useCallback((fileList) => {
    const incoming = Array.from(fileList).map((file) => ({ id: ++nextId, file }));
    if (incoming.length) setItems((prev) => [...prev, ...incoming]);
  }, []);

  const remove = useCallback((id) => setItems((prev) => prev.filter((i) => i.id !== id)), []);
  const clear = useCallback(() => setItems([]), []);

  useEffect(() => {
    const onPaste = (e) => add(e.clipboardData?.files ?? []);
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [add]);

  const withStatus = items.map((i) => ({ ...i, reason: checkFile(i.file, limits) }));
  const sendable = withStatus.filter((i) => !i.reason);
  const batchBytes = sendable.reduce((sum, i) => sum + i.file.size, 0);

  return {
    items: withStatus,
    sendable,
    overLimit: sendable.length > limits.maxFiles,
    overBatch: batchBytes > limits.maxBatchBytes,
    add,
    remove,
    clear,
  };
}

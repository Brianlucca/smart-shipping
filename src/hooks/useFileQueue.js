import { useCallback, useEffect, useState } from "react";

let nextId = 0;

export function useFileQueue({ maxBytes, maxFiles }) {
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

  const withStatus = items.map((i) => ({ ...i, tooBig: i.file.size > maxBytes }));
  const sendable = withStatus.filter((i) => !i.tooBig);

  return {
    items: withStatus,
    sendable,
    overLimit: sendable.length > maxFiles,
    add,
    remove,
    clear,
  };
}

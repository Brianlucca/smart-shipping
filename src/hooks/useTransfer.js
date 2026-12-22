import { useState } from "react";
import { deleteFile, deleteText, uploadFiles } from "../services/api";

export function useTransfer({ session, queue, sync, from }) {
  const [sending, setSending] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");

  const attempt = async (action) => {
    setError("");
    try {
      await action();
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    } finally {
      await sync();
    }
  };

  const send = async () => {
    setSending(true);
    setProgress(0);
    const sent = await attempt(async () => {
      await uploadFiles(session.id, queue.sendable.map((i) => i.file), from, setProgress);
      queue.clear();
    });
    setSending(false);
    return sent;
  };

  return {
    sending,
    progress,
    error,
    send,
    removeFile: (fileId) => attempt(() => deleteFile(session.id, fileId)),
    removeText: (textId) => attempt(() => deleteText(session.id, textId)),
    reset: () => setError(""),
  };
}

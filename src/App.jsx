import { useState } from "react";
import Header from "./components/Header";
import QrPanel from "./components/QrPanel";
import DropZone from "./components/DropZone";
import FileQueue from "./components/FileQueue";
import SentFiles from "./components/SentFiles";
import { useSession } from "./hooks/useSession";
import { useFileQueue } from "./hooks/useFileQueue";
import { deleteFile, uploadFiles } from "./services/api";
import { formatBytes } from "./utils/format";

const DEFAULT_LIMITS = { maxFileBytes: 10 * 1024 * 1024, maxFiles: 10 };

export default function App() {
  const { session, files, state, error: sessionError, renew, sync } = useSession();
  const limits = session ?? DEFAULT_LIMITS;
  const queue = useFileQueue({ maxBytes: limits.maxFileBytes, maxFiles: limits.maxFiles });

  const [sending, setSending] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");

  const send = async () => {
    setSending(true);
    setError("");
    setProgress(0);
    try {
      await uploadFiles(session.id, queue.sendable.map((i) => i.file), setProgress);
      queue.clear();
      await sync();
    } catch (e) {
      setError(e.message);
    } finally {
      setSending(false);
    }
  };

  const remove = async (fileId) => {
    try {
      await deleteFile(session.id, fileId);
      await sync();
    } catch (e) {
      setError(e.message);
    }
  };

  const newSession = () => {
    queue.clear();
    setError("");
    renew();
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto grid max-w-6xl gap-6 px-4 pb-16 lg:grid-cols-[360px_1fr]">
        <div className="lg:sticky lg:top-6 lg:self-start">
          <QrPanel session={session} state={state} error={sessionError} onRenew={newSession} />
        </div>

        <div className="space-y-6">
          <DropZone onFiles={queue.add} disabled={state !== "ready"} maxBytes={limits.maxFileBytes} />
          <FileQueue
            items={queue.items}
            maxBytes={limits.maxFileBytes}
            maxFiles={limits.maxFiles}
            overLimit={queue.overLimit}
            progress={progress}
            sending={sending}
            error={error}
            onRemove={queue.remove}
            onSend={send}
          />
          <SentFiles files={files} onDelete={remove} />
          <p className="text-center text-xs text-muted">
            Os arquivos somem sozinhos em 5 minutos. Limite de {formatBytes(limits.maxFileBytes)} por arquivo.
            Projeto educacional, não envie dados sensíveis.
          </p>
        </div>
      </main>
    </div>
  );
}

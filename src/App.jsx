import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import PrivacyNote from "./components/PrivacyNote";
import QrPanel from "./components/QrPanel";
import DropZone from "./components/DropZone";
import FileQueue from "./components/FileQueue";
import SentFiles from "./components/SentFiles";
import { useSession } from "./hooks/useSession";
import { useFileQueue } from "./hooks/useFileQueue";
import { deleteFile, uploadFiles } from "./services/api";
import { DEFAULT_LIMITS } from "./config/limits";
import { useNow } from "./hooks/useNow";

export default function App() {
  const { session, files, state, error: sessionError, renew, sync } = useSession();
  const limits = { ...DEFAULT_LIMITS, ...session };
  const queue = useFileQueue(limits);
  const now = useNow();

  const liveFiles = files.filter((f) => f.expiresAt > now);
  const step = liveFiles.length ? 3 : queue.items.length ? 2 : 1;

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
      <Hero />
      <HowItWorks active={step} />
      <main className="mx-auto grid max-w-6xl gap-6 px-4 pb-16 lg:grid-cols-[1fr_380px]">
        <div className="order-2 lg:sticky lg:top-6 lg:self-start">
          <QrPanel session={session} state={state} error={sessionError} sentCount={liveFiles.length} onRenew={newSession} />
        </div>

        <div className="order-1 space-y-6">
          <DropZone onFiles={queue.add} disabled={state !== "ready"}
            maxBytes={limits.maxFileBytes}
            maxVideoBytes={limits.maxVideoBytes}
            allowedTypes={limits.allowedTypes}
          />
          <FileQueue
            items={queue.items}
            maxBatchBytes={limits.maxBatchBytes}
            maxFiles={limits.maxFiles}
            overLimit={queue.overLimit}
            overBatch={queue.overBatch}
            progress={progress}
            sending={sending}
            error={error}
            onRemove={queue.remove}
            onSend={send}
          />
          <SentFiles files={files} onDelete={remove} />
          <PrivacyNote limits={limits} />
        </div>
      </main>
    </div>
  );
}

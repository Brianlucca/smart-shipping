import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import PrivacyNote from "../components/PrivacyNote";
import QrPanel from "../components/QrPanel";
import DropZone from "../components/DropZone";
import FileQueue from "../components/FileQueue";
import ReceivedFiles from "../components/ReceivedFiles";
import SentFiles from "../components/SentFiles";
import TextList from "../components/TextList";
import TextSender from "../components/TextSender";
import { useSession } from "../hooks/useSession";
import { useFileQueue } from "../hooks/useFileQueue";
import { useTransfer } from "../hooks/useTransfer";
import { useNow } from "../hooks/useNow";
import { DEFAULT_LIMITS } from "../config/limits";

export default function HomePage() {
  const { session, files, texts, zipUrl, state, error, renew, sync } = useSession();
  const limits = { ...DEFAULT_LIMITS, ...session };
  const queue = useFileQueue(limits);
  const transfer = useTransfer({ session, queue, sync, from: "pc" });
  const now = useNow();

  const live = files.filter((f) => f.expiresAt > now);
  const sent = live.filter((f) => f.from !== "phone");
  const received = live.filter((f) => f.from === "phone");
  const downloaded = sent.filter((f) => f.downloadedAt).length;
  const allDownloaded = sent.length > 0 && downloaded === sent.length;
  const step = sent.length ? 3 : queue.items.length ? 2 : 1;

  const newSession = () => {
    if (!renew()) return;
    queue.clear();
    transfer.reset();
  };

  return (
    <>
      <Hero />
      <HowItWorks active={step} />
      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 pb-16 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="order-2 lg:sticky lg:top-6 lg:self-start">
          <QrPanel
            session={session}
            state={state}
            error={error}
            sent={sent.length}
            downloaded={downloaded}
            received={received.length}
            onRenew={newSession}
            onPassword={renew}
          />
        </div>

        <div className="order-1 min-w-0 space-y-6">
          <ReceivedFiles title="Chegaram do celular" files={received} zipUrl={zipUrl} me="pc" />
          <DropZone
            onFiles={queue.add}
            disabled={state !== "ready"}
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
            progress={transfer.progress}
            sending={transfer.sending}
            error={transfer.error}
            onRemove={queue.remove}
            onSend={transfer.send}
          />
          <SentFiles title={allDownloaded ? "3. Já estão no celular" : "3. Prontos para o celular"} files={sent} onDelete={transfer.removeFile} />
          <TextList texts={texts} me="pc" onDelete={transfer.removeText} />
          <TextSender sessionId={state === "ready" ? session.id : undefined} from="pc" onSent={sync} />
          <PrivacyNote limits={limits} />
        </div>
      </main>
    </>
  );
}

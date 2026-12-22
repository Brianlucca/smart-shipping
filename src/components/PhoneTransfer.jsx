import DropZone from "./DropZone";
import FileQueue from "./FileQueue";
import ReceivedFiles from "./ReceivedFiles";
import SentFiles from "./SentFiles";
import TextList from "./TextList";
import TextSender from "./TextSender";
import { useFileQueue } from "../hooks/useFileQueue";
import { useTransfer } from "../hooks/useTransfer";
import { useNow } from "../hooks/useNow";
import { DEFAULT_LIMITS } from "../config/limits";
import { formatCountdown } from "../utils/format";

export default function PhoneTransfer({ session, files, texts, zipUrl, sync }) {
  const limits = { ...DEFAULT_LIMITS, ...session };
  const queue = useFileQueue(limits);
  const transfer = useTransfer({ session, queue, sync, from: "phone" });
  const now = useNow();

  const live = files.filter((f) => f.expiresAt > now);
  const received = live.filter((f) => f.from !== "phone");
  const sent = live.filter((f) => f.from === "phone");

  return (
    <>
      <div>
        <h1 className="text-2xl font-bold">Conectado ao computador</h1>
        <p className="text-sm text-muted">
          Esta página atualiza sozinha · acaba em{" "}
          <span className="tabular-nums">{formatCountdown(session.expiresAt - now)}</span>
        </p>
      </div>

      <ReceivedFiles title="Chegaram do computador" files={received} zipUrl={zipUrl} me="phone" />
      {!received.length && (
        <p className="rounded-card border border-dashed border-line p-5 text-center text-sm text-muted" role="status">
          O que o computador enviar aparece aqui para baixar.
        </p>
      )}
      <TextList texts={texts} me="phone" onDelete={transfer.removeText} />

      <DropZone
        onFiles={queue.add}
        title="Enviar para o computador"
        hint="Fotos, vídeos ou documentos deste celular"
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
        sendLabel="Enviar para o computador"
        onRemove={queue.remove}
        onSend={transfer.send}
      />
      <SentFiles title="Já estão no computador" files={sent} onDelete={transfer.removeFile} />
      <TextSender sessionId={session.id} from="phone" onSent={sync} />
    </>
  );
}

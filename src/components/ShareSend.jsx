import { useEffect, useRef, useState } from "react";
import { CheckCheck } from "lucide-react";
import FileQueue from "./FileQueue";
import TextSender from "./TextSender";
import { useFileQueue } from "../hooks/useFileQueue";
import { useTransfer } from "../hooks/useTransfer";
import { clearSharedPart } from "../services/shareStore";
import { DEFAULT_LIMITS } from "../config/limits";
import { sessionPath } from "../utils/route";

const TEXT_SENT = "Texto enviado para o computador.";

export default function ShareSend({ session, sync, shared }) {
  const limits = { ...DEFAULT_LIMITS, ...session };
  const queue = useFileQueue(limits);
  const transfer = useTransfer({ session, queue, sync, from: "phone" });
  const [done, setDone] = useState([]);
  const loaded = useRef(false);
  const { add } = queue;

  useEffect(() => {
    if (loaded.current) return;
    loaded.current = true;
    add(shared.files);
  }, [add, shared]);

  const finish = async (part, message) => {
    setDone((prev) => [...prev, message]);
    await clearSharedPart(part).catch(() => {});
  };

  const sendFiles = async () => {
    if (await transfer.send()) await finish("files", "Arquivos enviados para o computador.");
  };

  return (
    <>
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
        onSend={sendFiles}
      />
      {shared.text && !done.includes(TEXT_SENT) && (
        <TextSender
          sessionId={session.id}
          from="phone"
          initialText={shared.text}
          onSent={() => finish("text", TEXT_SENT)}
        />
      )}
      {done.map((message) => (
        <p key={message} className="flex items-center gap-2 font-semibold text-accent" role="status">
          <CheckCheck className="h-5 w-5" aria-hidden="true" />
          {message}
        </p>
      ))}
      <a href={sessionPath(session.id)} className="btn w-full">
        Abrir a sessão
      </a>
    </>
  );
}

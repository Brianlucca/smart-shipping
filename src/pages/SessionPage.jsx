import SessionGate from "../components/SessionGate";
import PhoneTransfer from "../components/PhoneTransfer";
import { useSession } from "../hooks/useSession";

export default function SessionPage({ id }) {
  const data = useSession(id);

  return (
    <main className="mx-auto max-w-xl space-y-4 px-4 pb-16">
      <SessionGate state={data.state} error={data.error} onRetry={() => data.renew()} onUnlock={data.unlock}>
        <PhoneTransfer {...data} />
      </SessionGate>
    </main>
  );
}

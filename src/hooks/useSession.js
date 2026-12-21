import { useCallback, useEffect, useState } from "react";
import { createSession, getSession } from "../services/api";

const POLL_MS = 4000;

export function useSession() {
  const [session, setSession] = useState(null);
  const [files, setFiles] = useState([]);
  const [state, setState] = useState("loading");
  const [error, setError] = useState("");

  const start = useCallback(async () => {
    setState("loading");
    setError("");
    setFiles([]);
    try {
      setSession(await createSession());
      setState("ready");
    } catch (e) {
      setError(e.message);
      setState("error");
    }
  }, []);

  const sync = useCallback(async () => {
    if (!session) return;
    try {
      setFiles((await getSession(session.id)).files);
    } catch (e) {
      if (e.status === 404) setState("expired");
    }
  }, [session]);

  useEffect(() => {
    start();
  }, [start]);

  useEffect(() => {
    if (state !== "ready") return undefined;
    const timer = setInterval(sync, POLL_MS);
    return () => clearInterval(timer);
  }, [state, sync]);

  return { session, files, state, error, renew: start, sync };
}

import { useCallback, useEffect, useRef, useState } from "react";
import { createSession, getSession, unlockSession } from "../services/api";
import { saveToken } from "../services/tokens";
import { clearPcSessionId, getPcSessionId, savePcSessionId } from "../services/pcSession";

const POLL_MS = 4000;
const EMPTY = { files: [], texts: [], zipUrl: null };

const resumePcSession = async () => {
  const id = getPcSessionId();
  if (!id) return null;
  try {
    return await getSession(id);
  } catch (e) {
    if (e.status === 401 || e.status === 404) return null;
    throw e;
  }
};

export function useSession(joinId) {
  const [session, setSession] = useState(null);
  const [data, setData] = useState(EMPTY);
  const [state, setState] = useState("loading");
  const [error, setError] = useState("");
  const run = useRef(0);
  const password = useRef("");
  const id = session?.id;

  const apply = useCallback(({ files = [], texts = [], zipUrl, ...meta }) => {
    setSession((prev) => ({ ...prev, ...meta }));
    setData({ files, texts, zipUrl });
  }, []);

  const fail = useCallback((e) => {
    if (e.status === 401) return setState("locked");
    if (e.status === 404) return setState("expired");
    setError(e.message);
    setState("error");
  }, []);

  const start = useCallback(async () => {
    const current = ++run.current;
    setState("loading");
    setError("");
    setSession(null);
    setData(EMPTY);
    try {
      const existing = joinId ? await getSession(joinId) : await resumePcSession();
      const result = existing ?? (await createSession(password.current));
      if (current !== run.current) return;
      if (existing) apply(existing);
      else {
        saveToken(result.id, result.token);
        setSession(result);
      }
      if (!joinId) savePcSessionId(result.id);
      setState("ready");
    } catch (e) {
      if (current === run.current) fail(e);
    }
  }, [joinId, apply, fail]);

  const sync = useCallback(async () => {
    if (!id) return;
    const current = run.current;
    try {
      const result = await getSession(id);
      if (current === run.current) apply(result);
    } catch (e) {
      if (current === run.current && (e.status === 401 || e.status === 404)) fail(e);
    }
  }, [id, apply, fail]);

  const renew = useCallback(
    (nextPassword = password.current) => {
      // Depois de recarregar, a senha não está mais em memória: avisa antes de criar um QR sem ela.
      if (session?.passwordRequired && !nextPassword && !window.confirm("O novo QR será criado sem senha. Continuar?")) {
        return false;
      }
      password.current = nextPassword;
      clearPcSessionId();
      start();
      return true;
    },
    [start, session?.passwordRequired],
  );

  const unlock = useCallback(
    async (typed) => {
      const { token } = await unlockSession(joinId, typed);
      saveToken(joinId, token);
      await start();
    },
    [joinId, start],
  );

  useEffect(() => {
    start();
  }, [start]);

  useEffect(() => {
    if (state !== "ready") return undefined;
    const timer = setInterval(sync, POLL_MS);
    return () => clearInterval(timer);
  }, [state, sync]);

  return { session, ...data, state, error, renew, sync, unlock };
}

import { API_URL } from "../config/api";
import { getToken } from "./tokens";

const STATUS_MESSAGES = {
  413: "Um arquivo é grande demais. Veja o limite acima.",
  415: "Algum arquivo tem um tipo não aceito. Tire-o da lista e tente de novo.",
  429: "Muitas tentativas. Espere um pouco e tente de novo.",
};

const toError = (status, body, { fallback = "Não deu para falar com o servidor. Tente de novo.", messages = {} } = {}) => {
  const error = new Error(messages[status] || STATUS_MESSAGES[status] || body.error || fallback);
  error.status = status;
  return error;
};

const authHeaders = (id) => {
  const token = id && getToken(id);
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const request = async (path, { sessionId, json, errors, ...options } = {}) => {
  const headers = authHeaders(sessionId);
  if (json) {
    headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(json);
  }
  const res = await fetch(`${API_URL}${path}`, { ...options, headers }).catch(() => {
    throw new Error("Sem conexão com o servidor. Verifique sua internet.");
  });
  if (res.status === 204) return null;
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw toError(res.status, body, errors);
  return body;
};

const ignoreMissing = (error) => {
  if (error.status !== 404) throw error;
};

export const createSession = (password) =>
  request("/api/sessions", { method: "POST", json: password ? { password } : undefined });

export const getSession = (id) => request(`/api/sessions/${id}`, { sessionId: id, cache: "no-store" });

export const unlockSession = (id, password) =>
  request(`/api/sessions/${id}/unlock`, {
    method: "POST",
    json: { password },
    errors: { messages: { 401: "Senha errada. Tente de novo.", 404: "Esta sessão expirou." } },
  });

export const createCode = (id) => request(`/api/sessions/${id}/code`, { method: "POST", sessionId: id });

export const resolveCode = (code) =>
  request("/api/codes/resolve", {
    method: "POST",
    json: { code },
    errors: { messages: { 404: "Código errado, vencido ou já usado. Gere outro no computador." } },
  });

export const sendText = (id, text, from) =>
  request(`/api/sessions/${id}/texts`, {
    method: "POST",
    sessionId: id,
    json: { text, from },
    errors: {
      messages: {
        409: "Já há 20 textos guardados. Apague algum e tente de novo.",
        413: "Texto grande demais.",
      },
    },
  });

export const deleteText = (id, textId) =>
  request(`/api/sessions/${id}/texts/${textId}`, { method: "DELETE", sessionId: id }).catch(ignoreMissing);

export const deleteFile = (id, fileId) =>
  request(`/api/sessions/${id}/files/${fileId}`, { method: "DELETE", sessionId: id }).catch(ignoreMissing);

export const downloadLink = (url, by) => {
  const link = new URL(url, API_URL);
  link.searchParams.set("by", by);
  return link.href;
};

const parseJson = (text) => {
  try {
    return JSON.parse(text);
  } catch {
    return {};
  }
};

export const uploadFiles = (id, files, from, onProgress) =>
  new Promise((resolve, reject) => {
    const form = new FormData();
    form.append("from", from);
    files.forEach((file) => form.append("files", file));

    const xhr = new XMLHttpRequest();
    xhr.open("POST", `${API_URL}/api/sessions/${id}/files`);
    Object.entries(authHeaders(id)).forEach(([name, value]) => xhr.setRequestHeader(name, value));
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress(Math.round((e.loaded / e.total) * 100));
    xhr.onerror = () => reject(new Error("O envio falhou. Verifique sua internet e tente de novo."));
    xhr.onload = () => {
      const body = parseJson(xhr.responseText);
      if (xhr.status >= 200 && xhr.status < 300) return resolve(body);
      reject(toError(xhr.status, body, { fallback: "O envio falhou. Tente de novo." }));
    };
    xhr.send(form);
  });

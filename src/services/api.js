import { API_URL } from "../config/api";

const parse = async (res) => {
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(body.error || "Falha na comunicação com o servidor.");
    error.status = res.status;
    throw error;
  }
  return body;
};

const request = (path, options) =>
  fetch(`${API_URL}${path}`, options).catch(() => {
    throw new Error("Sem conexão com o servidor.");
  });

export const createSession = () => request("/api/sessions", { method: "POST" }).then(parse);

export const getSession = (id) =>
  request(`/api/sessions/${id}`, { cache: "no-store" }).then(parse);

export const deleteFile = async (id, fileId) => {
  const res = await request(`/api/sessions/${id}/files/${fileId}`, { method: "DELETE" });
  if (!res.ok && res.status !== 404) throw new Error("Não foi possível remover o arquivo.");
};

export const uploadFiles = (id, files, onProgress) =>
  new Promise((resolve, reject) => {
    const form = new FormData();
    files.forEach((file) => form.append("files", file));

    const xhr = new XMLHttpRequest();
    xhr.open("POST", `${API_URL}/api/sessions/${id}/files`);
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress(Math.round((e.loaded / e.total) * 100));
    xhr.onerror = () => reject(new Error("Erro ao enviar. Verifique a conexão."));
    xhr.onload = () => {
      let body = {};
      try {
        body = JSON.parse(xhr.responseText);
      } catch {
        /* resposta sem JSON */
      }
      if (xhr.status >= 200 && xhr.status < 300) return resolve(body);
      const error = new Error(body.error || "Falha no envio.");
      error.status = xhr.status;
      reject(error);
    };
    xhr.send(form);
  });

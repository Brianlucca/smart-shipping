import { API_URL } from "../config/api";

const STATUS_MESSAGES = {
  413: "Um arquivo é grande demais. Veja o limite acima.",
  415: "Algum arquivo tem um tipo não aceito. Tire-o da lista e tente de novo.",
};

const messageFor = (status, body, fallback) => STATUS_MESSAGES[status] || body.error || fallback;

const parse = async (res) => {
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(messageFor(res.status, body, "Não deu para falar com o servidor. Tente de novo."));
    error.status = res.status;
    throw error;
  }
  return body;
};

const request = (path, options) =>
  fetch(`${API_URL}${path}`, options).catch(() => {
    throw new Error("Sem conexão com o servidor. Verifique sua internet.");
  });

export const createSession = () => request("/api/sessions", { method: "POST" }).then(parse);

export const getSession = (id) =>
  request(`/api/sessions/${id}`, { cache: "no-store" }).then(parse);

export const deleteFile = async (id, fileId) => {
  const res = await request(`/api/sessions/${id}/files/${fileId}`, { method: "DELETE" });
  if (!res.ok && res.status !== 404) throw new Error("Não deu para apagar o arquivo. Tente de novo.");
};

export const uploadFiles = (id, files, onProgress) =>
  new Promise((resolve, reject) => {
    const form = new FormData();
    files.forEach((file) => form.append("files", file));

    const xhr = new XMLHttpRequest();
    xhr.open("POST", `${API_URL}/api/sessions/${id}/files`);
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress(Math.round((e.loaded / e.total) * 100));
    xhr.onerror = () => reject(new Error("O envio falhou. Verifique sua internet e tente de novo."));
    xhr.onload = () => {
      let body = {};
      try {
        body = JSON.parse(xhr.responseText);
      } catch {
        /* resposta sem JSON */
      }
      if (xhr.status >= 200 && xhr.status < 300) return resolve(body);
      const error = new Error(messageFor(xhr.status, body, "O envio falhou. Tente de novo."));
      error.status = xhr.status;
      reject(error);
    };
    xhr.send(form);
  });

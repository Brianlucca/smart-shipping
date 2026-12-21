import { formatBytes } from "./format";

const VIDEO_EXTS = ["mp4", "webm", "mov"];

export const extOf = (name = "") => {
  const dot = name.lastIndexOf(".");
  return dot < 0 ? "" : name.slice(dot + 1).toLowerCase();
};

const isVideo = (file) => VIDEO_EXTS.includes(extOf(file.name));

export const buildAccept = ({ mimes = [], exts = [] }) =>
  [...exts.map((e) => `.${e.replace(/^\./, "")}`), ...mimes].join(",");

export function checkFile(file, limits) {
  const exts = limits.allowedTypes.exts.map((e) => e.replace(/^\./, "").toLowerCase());
  if (!exts.includes(extOf(file.name))) return "Este tipo de arquivo não é aceito";
  const max = isVideo(file) ? limits.maxVideoBytes : limits.maxFileBytes;
  if (file.size > max) return `Grande demais (máximo ${formatBytes(max)}). Não será enviado`;
  return "";
}

const MB = 1024 * 1024;

export const DEFAULT_ALLOWED_TYPES = {
  mimes: [
    "image/jpeg", "image/png", "image/gif", "image/webp", "image/avif", "image/heic", "image/heif",
    "video/mp4", "video/webm", "video/quicktime",
    "audio/mpeg", "audio/wav", "audio/mp4", "audio/ogg",
    "application/pdf", "text/plain", "text/csv",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    "application/vnd.oasis.opendocument.text",
    "application/zip",
  ],
  exts: [
    "jpg", "jpeg", "png", "gif", "webp", "avif", "heic", "heif",
    "mp4", "webm", "mov",
    "mp3", "wav", "m4a", "ogg",
    "pdf", "txt", "csv", "docx", "xlsx", "pptx", "odt", "zip",
  ],
};

export const DEFAULT_LIMITS = {
  maxFileBytes: 10 * MB,
  maxVideoBytes: 100 * MB,
  maxBatchBytes: 200 * MB,
  maxFiles: 10,
  fileTtlMs: 5 * 60 * 1000,
  allowedTypes: DEFAULT_ALLOWED_TYPES,
};

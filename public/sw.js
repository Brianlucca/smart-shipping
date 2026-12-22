/* eslint-env serviceworker */
const DB_NAME = "smart-shipping";
const STORE = "share";
const KEY = "pending";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

const openDb = () =>
  new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

const save = async (value) => {
  const db = await openDb();
  await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).put(value, KEY);
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  }).finally(() => db.close());
};

const readForm = async (request) => {
  const form = await request.formData();
  const files = form.getAll("files").filter((item) => item instanceof File);
  const parts = [form.get("text"), form.get("url")].filter(Boolean);
  if (!parts.length && !files.length && form.get("title")) parts.push(form.get("title"));
  return { files, text: [...new Set(parts)].join("\n").slice(0, 5000) };
};

const receiveShare = async (request) => {
  await readForm(request).then(save).catch(() => {});
  return Response.redirect("/compartilhar", 303);
};

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "POST" || url.origin !== self.location.origin) return;
  if (url.pathname === "/share-target") event.respondWith(receiveShare(event.request));
});

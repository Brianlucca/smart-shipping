const DB_NAME = "smart-shipping";
const STORE = "share";
const KEY = "pending";

const open = () =>
  new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

const run = async (mode, action) => {
  const db = await open();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode);
    const request = action(tx.objectStore(STORE));
    tx.oncomplete = () => resolve(request.result);
    tx.onerror = () => reject(tx.error);
  }).finally(() => db.close());
};

export const readShared = () => run("readonly", (store) => store.get(KEY));

export const clearShared = () => run("readwrite", (store) => store.delete(KEY));

export const clearSharedPart = async (part) => {
  const pending = await readShared();
  if (!pending) return;
  const rest = { ...pending, [part]: part === "files" ? [] : "" };
  const empty = !rest.files.length && !rest.text;
  await run("readwrite", (store) => (empty ? store.delete(KEY) : store.put(rest, KEY)));
};

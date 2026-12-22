import { useState, useSyncExternalStore } from "react";

// O navegador pode oferecer a instalação antes de o React montar, então o evento é guardado aqui.
let promptEvent = null;
const listeners = new Set();
const setPromptEvent = (event) => {
  promptEvent = event;
  listeners.forEach((notify) => notify());
};

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  setPromptEvent(event);
});
window.addEventListener("appinstalled", () => setPromptEvent(null));

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const isInstalled = () => window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const isIos = () => /iphone|ipad|ipod/i.test(navigator.userAgent);

export function useInstall() {
  const event = useSyncExternalStore(subscribe, () => promptEvent);
  const [showHelp, setShowHelp] = useState(false);
  const available = !isInstalled() && (Boolean(event) || isIos());

  const install = async () => {
    if (!event) return setShowHelp((shown) => !shown);
    await event.prompt();
    // Cada evento só pode ser usado uma vez.
    setPromptEvent(null);
  };

  return { available, install, showHelp };
}

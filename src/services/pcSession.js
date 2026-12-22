const KEY = "ss-pc-session";

const safely = (action) => {
  try {
    return action();
  } catch {
    return null;
  }
};

export const getPcSessionId = () => safely(() => sessionStorage.getItem(KEY));
export const savePcSessionId = (id) => safely(() => sessionStorage.setItem(KEY, id));
export const clearPcSessionId = () => safely(() => sessionStorage.removeItem(KEY));

const keyFor = (id) => `ss-token:${id}`;

export const getToken = (id) => {
  try {
    return sessionStorage.getItem(keyFor(id));
  } catch {
    return null;
  }
};

export const saveToken = (id, token) => {
  if (!token) return;
  try {
    sessionStorage.setItem(keyFor(id), token);
  } catch {
    /* navegação privada sem armazenamento */
  }
};

export const clearToken = (id) => {
  try {
    sessionStorage.removeItem(keyFor(id));
  } catch {
    /* navegação privada sem armazenamento */
  }
};

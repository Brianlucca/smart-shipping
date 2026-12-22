export const parseRoute = (pathname) => {
  const session = pathname.match(/^\/s\/([A-Za-z0-9_-]+)\/?$/);
  if (session) return { name: "session", id: session[1] };
  if (/^\/compartilhar\/?$/.test(pathname)) return { name: "share" };
  return { name: "home" };
};

export const sessionPath = (id) => `/s/${encodeURIComponent(id)}`;

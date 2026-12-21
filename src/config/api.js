const PRODUCTION_API = "https://smart-shipping.onrender.com";

export const API_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? `http://${window.location.hostname}:3000` : PRODUCTION_API);

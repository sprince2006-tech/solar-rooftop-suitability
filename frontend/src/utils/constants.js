// Addresses of the two backend services.
// Vite can override these with a file named frontend\.env containing VITE_BACKEND_URL=...
export const BACKEND_URL =
  import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

export const ML_SERVICE_URL =
  import.meta.env.VITE_ML_SERVICE_URL || "http://localhost:5001";

// If a service does not answer within this time, the page shows it as offline.
export const REQUEST_TIMEOUT_MS = 3000;
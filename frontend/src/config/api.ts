const configuredApiBaseUrl = import.meta.env.VITE_API_BASE_URL;

if (!configuredApiBaseUrl || !configuredApiBaseUrl.trim()) {
  throw new Error("Missing required environment variable: VITE_API_BASE_URL.");
}

const normalizedApiOrigin = configuredApiBaseUrl.trim().replace(/\/+$/, "");

export const API_ORIGIN = normalizedApiOrigin;
export const API_BASE_URL = normalizedApiOrigin.endsWith("/api")
  ? normalizedApiOrigin
  : `${normalizedApiOrigin}/api`;

export function buildApiUrl(path: string) {
  const endpoint = path.startsWith("/") ? path : `/${path}`;
  return `${API_BASE_URL}${endpoint}`;
}

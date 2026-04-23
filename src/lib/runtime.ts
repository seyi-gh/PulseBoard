const DEFAULT_LOCAL_API_URL = 'http://localhost:4000/api';
const DEFAULT_LOCAL_WS_URL = 'ws://localhost:4000/ws';

function normalizeBaseUrl(value: string): string {
  return value.endsWith('/') ? value.slice(0, -1) : value;
}

function toWebSocketUrl(url: string): string {
  return url.replace(/^http:/, 'ws:').replace(/^https:/, 'wss:');
}

function ensureApiSegment(value: string): string {
  const normalizedValue = normalizeBaseUrl(value);

  try {
    const parsed = new URL(normalizedValue);
    const pathname = normalizeBaseUrl(parsed.pathname || '/');

    if (pathname === '' || pathname === '/') {
      parsed.pathname = '/api';
    }

    return normalizeBaseUrl(parsed.toString());
  } catch {
    if (normalizedValue === '' || normalizedValue === '/') {
      return '/api';
    }

    return normalizedValue;
  }
}

export function getApiBaseUrl(): string {
  const configuredUrl = import.meta.env.VITE_API_URL?.trim();

  if (import.meta.env.DEV) {
    return ensureApiSegment(configuredUrl || DEFAULT_LOCAL_API_URL);
  }

  if (!configuredUrl) {
    return '/api';
  }

  return ensureApiSegment(configuredUrl);
}

export function getWebSocketUrl(): string {
  const configuredUrl = import.meta.env.VITE_WS_URL?.trim();

  if (configuredUrl) {
    return configuredUrl;
  }

  if (import.meta.env.DEV) {
    return DEFAULT_LOCAL_WS_URL;
  }

  const apiUrl = getApiBaseUrl();
  const websocketUrl = new URL('/ws', apiUrl.endsWith('/') ? apiUrl : `${apiUrl}/`).toString();

  return toWebSocketUrl(websocketUrl);
}

export function joinServiceUrl(baseUrl: string, path: string): string {
  if (baseUrl.startsWith('http://') || baseUrl.startsWith('https://')) {
    return new URL(path, baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`).toString();
  }

  const normalizedBase = normalizeBaseUrl(baseUrl);
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  return `${normalizedBase}${normalizedPath}`;
}
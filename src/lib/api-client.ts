// Static exports may ship without a build-time API override. Only Mendyr's
// public domains should default to the live backend.
function apiOrigin() {
  const configured = process.env.NEXT_PUBLIC_API_URL?.trim();
  if (configured) return configured.replace(/\/+$/, '');
  if (
    typeof window !== 'undefined' &&
    ['mendyr.app', 'www.mendyr.app'].includes(window.location.hostname)
  ) {
    return 'https://mendyr-backend-v1.fastapicloud.dev';
  }
  return 'http://localhost:8000';
}

export function apiUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${apiOrigin()}${normalizedPath}`;
}

export async function apiFetch(path: string, init: RequestInit = {}): Promise<Response> {
  return fetch(apiUrl(path), {
    credentials: 'include',
    ...init,
    headers: {
      ...(init.body ? { 'Content-Type': 'application/json' } : {}),
      ...init.headers,
    },
  });
}

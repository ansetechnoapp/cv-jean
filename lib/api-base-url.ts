const DEFAULT_API_BASE_URL = 'https://integrations-api.zodev.live';
const LEGACY_API_HOSTS = new Set(['api.zoddev.site', 'api.zodev.live']);

function normalizeApiBaseUrl(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return DEFAULT_API_BASE_URL;

  try {
    const url = new URL(trimmed);
    if (LEGACY_API_HOSTS.has(url.hostname)) {
      return DEFAULT_API_BASE_URL;
    }
    return url.origin;
  } catch {
    if ([...LEGACY_API_HOSTS].some((host) => trimmed.includes(host))) {
      return DEFAULT_API_BASE_URL;
    }
    return trimmed.replace(/\/+$/, '');
  }
}

export function getCvApiBaseUrl(): string {
  const configured =
    process.env.ZODBACK_API_URL ||
    process.env.NEXT_PUBLIC_ZODBACK_API_URL ||
    '';

  return normalizeApiBaseUrl(configured);
}

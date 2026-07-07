const STORAGE_KEY = "philflip:token";

let cachedToken: string | null = null;

export function getToken(): string | null {
  if (typeof window === "undefined") {
    return null;
  }

  if (cachedToken !== null) {
    return cachedToken;
  }

  cachedToken = window.localStorage.getItem(STORAGE_KEY);
  return cachedToken;
}

export function setToken(token: string): void {
  cachedToken = token;
  try {
    window.localStorage.setItem(STORAGE_KEY, token);
  } catch {
    // Quota exceeded or private mode — keep in memory only.
  }
}

export function clearToken(): void {
  cachedToken = null;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Fail silently.
  }
}

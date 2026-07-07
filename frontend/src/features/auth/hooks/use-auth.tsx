"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  addBookmark as apiAddBookmark,
  getBookmarks,
  getMe,
  login as apiLogin,
  register as apiRegister,
  removeBookmark as apiRemoveBookmark,
  type Bookmark,
  type LoginPayload,
  type RegisterPayload,
  type User,
} from "@/features/auth/api/auth-api";
import {
  clearToken,
  getToken,
  setToken,
} from "@/features/auth/api/token-store";

// ------------------------------------------------------------------
// Types
// ------------------------------------------------------------------

type AuthState =
  | { status: "loading" }
  | { status: "unauthenticated" }
  | { status: "authenticated"; user: User; bookmarks: Set<number> };

type AuthContextValue = {
  state: AuthState;
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => void;
  toggleBookmark: (quoteId: number) => Promise<void>;
  isBookmarked: (quoteId: number) => boolean;
};

// ------------------------------------------------------------------
// Context
// ------------------------------------------------------------------

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>(() => {
    // On the server or when no token exists, start unauthenticated immediately
    // so there's no loading flash. If a token exists we still need to validate
    // it with the API, so start in "loading" only then.
    if (typeof window === "undefined" || !getToken()) {
      return { status: "unauthenticated" };
    }
    return { status: "loading" };
  });

  // On mount: if a token exists (we started in "loading"), validate it with
  // the API. We read getToken() directly here rather than state.status so
  // the effect has an empty dependency array without a lint warning.
  useEffect(() => {
    if (!getToken()) {
      return;
    }

    let cancelled = false;

    Promise.all([getMe(), getBookmarks()])
      .then(([user, bookmarks]) => {
        if (cancelled) return;
        setState({
          status: "authenticated",
          user,
          bookmarks: new Set(bookmarks.map((b: Bookmark) => b.quote_id)),
        });
      })
      .catch(() => {
        if (cancelled) return;
        clearToken();
        setState({ status: "unauthenticated" });
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const login = useCallback(async (payload: LoginPayload) => {
    const { access_token, user } = await apiLogin(payload);
    setToken(access_token);

    const bookmarks = await getBookmarks();
    setState({
      status: "authenticated",
      user,
      bookmarks: new Set(bookmarks.map((b: Bookmark) => b.quote_id)),
    });
  }, []);

  const register = useCallback(async (payload: RegisterPayload) => {
    const { access_token, user } = await apiRegister(payload);
    setToken(access_token);
    setState({
      status: "authenticated",
      user,
      bookmarks: new Set(),
    });
  }, []);

  const logout = useCallback(() => {
    clearToken();
    setState({ status: "unauthenticated" });
  }, []);

  const toggleBookmark = useCallback(async (quoteId: number) => {
    setState((prev) => {
      if (prev.status !== "authenticated") return prev;
      const next = new Set(prev.bookmarks);
      if (next.has(quoteId)) {
        next.delete(quoteId);
      } else {
        next.add(quoteId);
      }
      return { ...prev, bookmarks: next };
    });

    try {
      if (state.status === "authenticated" && state.bookmarks.has(quoteId)) {
        await apiRemoveBookmark(quoteId);
      } else {
        await apiAddBookmark(quoteId);
      }
    } catch {
      // Roll back optimistic update on failure
      setState((prev) => {
        if (prev.status !== "authenticated") return prev;
        const next = new Set(prev.bookmarks);
        if (next.has(quoteId)) {
          next.delete(quoteId);
        } else {
          next.add(quoteId);
        }
        return { ...prev, bookmarks: next };
      });
    }
  }, [state]);

  const isBookmarked = useCallback(
    (quoteId: number) =>
      state.status === "authenticated" && state.bookmarks.has(quoteId),
    [state],
  );

  const value = useMemo(
    () => ({ state, login, register, logout, toggleBookmark, isBookmarked }),
    [state, login, register, logout, toggleBookmark, isBookmarked],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

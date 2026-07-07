"use client";

import { useCallback, useSyncExternalStore } from "react";

const STORAGE_KEY = "philflip:recent-searches";
const MAX_RECENT_SEARCHES = 6;

type Listener = () => void;
const listeners = new Set<Listener>();

let cachedRaw: string | null = null;
let cachedValue: string[] = [];

function readFromStorage(): string[] {
  if (typeof window === "undefined") {
    return [];
  }

  let raw: string | null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return [];
  }

  if (raw === cachedRaw) {
    return cachedValue;
  }

  cachedRaw = raw;
  try {
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    cachedValue = Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    cachedValue = [];
  }

  return cachedValue;
}

function persist(searches: string[]) {
  const raw = JSON.stringify(searches);
  try {
    window.localStorage.setItem(STORAGE_KEY, raw);
  } catch {
    // Storage may be unavailable (private mode, quota exceeded); the
    // in-memory cache below still keeps the UI consistent this session.
  }
  cachedRaw = raw;
  cachedValue = searches;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return readFromStorage();
}

function getServerSnapshot(): string[] {
  return [];
}

/**
 * Tracks the user's recent search terms in localStorage so they can quickly
 * return to a past search. Most-recent-first, deduplicated, capped list.
 * Uses useSyncExternalStore so reads stay hydration-safe without an effect.
 */
export function useRecentSearches() {
  const recentSearches = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const addRecentSearch = useCallback((term: string) => {
    const trimmed = term.trim();
    if (trimmed.length === 0) {
      return;
    }

    const next = [
      trimmed,
      ...readFromStorage().filter((item) => item.toLowerCase() !== trimmed.toLowerCase()),
    ].slice(0, MAX_RECENT_SEARCHES);

    persist(next);
  }, []);

  const removeRecentSearch = useCallback((term: string) => {
    persist(readFromStorage().filter((item) => item !== term));
  }, []);

  const clearRecentSearches = useCallback(() => {
    persist([]);
  }, []);

  return { recentSearches, addRecentSearch, removeRecentSearch, clearRecentSearches };
}

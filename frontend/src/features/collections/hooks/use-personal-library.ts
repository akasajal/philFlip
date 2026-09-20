"use client";

import { useCallback, useSyncExternalStore } from "react";

export type SavedEntityType = "book" | "idea" | "story" | "author";
export type ReadingStatus = "to-read" | "reading" | "completed";

export interface SavedItem {
  id: string; // `${type}:${slug}`
  type: SavedEntityType;
  slug: string;
  title: string;
  subtitle?: string;
  savedAt: string;
  status?: ReadingStatus;
}

const STORAGE_KEY = "philflip_personal_library";

let memoryCache: SavedItem[] | null = null;
let lastRaw: string | null = null;

function getStoredItemsSnapshot(): SavedItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === lastRaw && memoryCache !== null) {
      return memoryCache;
    }
    lastRaw = raw;
    memoryCache = raw ? JSON.parse(raw) : [];
    return memoryCache!;
  } catch {
    return [];
  }
}

function getServerSnapshot(): SavedItem[] {
  return [];
}

function subscribe(callback: () => void) {
  window.addEventListener("philflip_library_updated", callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener("philflip_library_updated", callback);
    window.removeEventListener("storage", callback);
  };
}

function writeStoredItems(items: SavedItem[]) {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(items);
    lastRaw = raw;
    memoryCache = items;
    localStorage.setItem(STORAGE_KEY, raw);
    window.dispatchEvent(new Event("philflip_library_updated"));
  } catch {
    // quota exceeded
  }
}

export function usePersonalLibrary() {
  const items = useSyncExternalStore(
    subscribe,
    getStoredItemsSnapshot,
    getServerSnapshot,
  );
  const isLoaded = typeof window !== "undefined";

  const saveItem = useCallback(
    (item: {
      type: SavedEntityType;
      slug: string;
      title: string;
      subtitle?: string;
      status?: ReadingStatus;
    }) => {
      const current = getStoredItemsSnapshot();
      const id = `${item.type}:${item.slug}`;
      const filtered = current.filter((i) => i.id !== id);
      const next: SavedItem[] = [
        {
          ...item,
          id,
          savedAt: new Date().toISOString(),
          status: item.status ?? (item.type === "book" ? "to-read" : undefined),
        },
        ...filtered,
      ];
      writeStoredItems(next);
    },
    [],
  );

  const removeItem = useCallback((type: SavedEntityType, slug: string) => {
    const current = getStoredItemsSnapshot();
    const id = `${type}:${slug}`;
    const next = current.filter((i) => i.id !== id);
    writeStoredItems(next);
  }, []);

  const toggleItem = useCallback(
    (item: {
      type: SavedEntityType;
      slug: string;
      title: string;
      subtitle?: string;
      status?: ReadingStatus;
    }) => {
      const current = getStoredItemsSnapshot();
      const id = `${item.type}:${item.slug}`;
      const exists = current.some((i) => i.id === id);
      const next = exists
        ? current.filter((i) => i.id !== id)
        : [
            {
              ...item,
              id,
              savedAt: new Date().toISOString(),
              status: item.status ?? (item.type === "book" ? "to-read" : undefined),
            },
            ...current,
          ];
      writeStoredItems(next);
    },
    [],
  );

  const updateStatus = useCallback(
    (type: SavedEntityType, slug: string, status: ReadingStatus) => {
      const current = getStoredItemsSnapshot();
      const id = `${type}:${slug}`;
      const next = current.map((item) =>
        item.id === id ? { ...item, status } : item,
      );
      writeStoredItems(next);
    },
    [],
  );

  const isSaved = useCallback(
    (type: SavedEntityType, slug: string) => {
      const id = `${type}:${slug}`;
      return items.some((i) => i.id === id);
    },
    [items],
  );

  const clearAll = useCallback(() => {
    writeStoredItems([]);
  }, []);

  return {
    items,
    isLoaded,
    saveItem,
    removeItem,
    toggleItem,
    updateStatus,
    isSaved,
    clearAll,
  };
}

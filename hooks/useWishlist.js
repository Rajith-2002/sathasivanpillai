"use client";

import { useCallback, useSyncExternalStore } from "react";

const WISHLIST_STORAGE_KEY = "rm_sathasivan_pillai_wishlist";
const RECENT_STORAGE_KEY = "rm_sathasivan_pillai_recently_viewed";
const WISHLIST_EVENT = "rm-wishlist-updated";
const RECENT_EVENT = "rm-recent-updated";
const EMPTY_LIST = [];

let cachedRawWishlist = null;
let cachedWishlist = EMPTY_LIST;

let cachedRawRecent = null;
let cachedRecent = EMPTY_LIST;

function getWishlistSnapshot() {
  if (typeof window === "undefined") return EMPTY_LIST;
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (raw === cachedRawWishlist) return cachedWishlist;
    cachedRawWishlist = raw;
    if (!raw) {
      cachedWishlist = EMPTY_LIST;
      return cachedWishlist;
    }
    const parsed = JSON.parse(raw);
    cachedWishlist = Array.isArray(parsed) ? parsed : EMPTY_LIST;
    return cachedWishlist;
  } catch {
    return EMPTY_LIST;
  }
}

function getServerSnapshot() {
  return EMPTY_LIST;
}

function subscribeWishlist(callback) {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(WISHLIST_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(WISHLIST_EVENT, handler);
  };
}

function subscribeHydration() {
  return () => {};
}

export function useWishlist() {
  const wishlistIds = useSyncExternalStore(
    subscribeWishlist,
    getWishlistSnapshot,
    getServerSnapshot
  );

  const isLoaded = useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false
  );

  const persist = useCallback((nextIds) => {
    try {
      const serialized = JSON.stringify(nextIds);
      cachedRawWishlist = serialized;
      cachedWishlist = nextIds;
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, serialized);
      window.dispatchEvent(new Event(WISHLIST_EVENT));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, []);

  const toggleWishlist = useCallback(
    (productId) => {
      const current = getWishlistSnapshot();
      const exists = current.includes(productId);
      const next = exists
        ? current.filter((id) => id !== productId)
        : [...current, productId];
      persist(next);
      return !exists;
    },
    [persist]
  );

  const removeFromWishlist = useCallback(
    (productId) => {
      const current = getWishlistSnapshot();
      const next = current.filter((id) => id !== productId);
      persist(next);
    },
    [persist]
  );

  const isInWishlist = useCallback(
    (productId) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  return {
    wishlistIds,
    count: wishlistIds.length,
    isLoaded,
    toggleWishlist,
    removeFromWishlist,
    isInWishlist,
  };
}

export function recordRecentlyViewed(productId) {
  if (typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(RECENT_STORAGE_KEY);
    const existing = raw ? JSON.parse(raw) : [];
    const filtered = Array.isArray(existing)
      ? existing.filter((id) => id !== productId)
      : [];
    const updated = [productId, ...filtered].slice(0, 8);
    const serialized = JSON.stringify(updated);
    cachedRawRecent = serialized;
    cachedRecent = updated;
    window.localStorage.setItem(RECENT_STORAGE_KEY, serialized);
    window.dispatchEvent(new Event(RECENT_EVENT));
  } catch {
    // Ignore storage errors
  }
}

function getRecentSnapshot() {
  if (typeof window === "undefined") return EMPTY_LIST;
  try {
    const raw = window.localStorage.getItem(RECENT_STORAGE_KEY);
    if (raw === cachedRawRecent) return cachedRecent;
    cachedRawRecent = raw;
    if (!raw) {
      cachedRecent = EMPTY_LIST;
      return cachedRecent;
    }
    const parsed = JSON.parse(raw);
    cachedRecent = Array.isArray(parsed) ? parsed : EMPTY_LIST;
    return cachedRecent;
  } catch {
    return EMPTY_LIST;
  }
}

function subscribeRecent(callback) {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(RECENT_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(RECENT_EVENT, handler);
  };
}

export function useRecentlyViewedIds() {
  return useSyncExternalStore(
    subscribeRecent,
    getRecentSnapshot,
    getServerSnapshot
  );
}

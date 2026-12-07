"use client";

import { useMemo, useSyncExternalStore } from "react";
import {
  EMPTY_STORE_RAW,
  STORE_CHANGE_EVENT,
  parseStoreRaw,
  readStoreRaw,
} from "@/lib/storage";
import type { ChildProfile, RuangOrtuStore } from "@/types/child";

function subscribeStore(callback: () => void) {
  window.addEventListener(STORE_CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(STORE_CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function useRuangOrtuStore(): {
  store: RuangOrtuStore;
  activeChild: ChildProfile | null;
  hydrated: boolean;
} {
  const raw = useSyncExternalStore(
    subscribeStore,
    readStoreRaw,
    () => EMPTY_STORE_RAW
  );

  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const store = useMemo(() => parseStoreRaw(raw), [raw]);
  const activeChild = useMemo(
    () =>
      store.children.find((child) => child.id === store.activeChildId) ??
      store.children[0] ??
      null,
    [store]
  );

  return { store, activeChild, hydrated };
}

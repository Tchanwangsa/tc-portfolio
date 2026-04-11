"use client";

import { useCallback, useRef } from "react";

/**
 * Locks and unlocks page scroll imperatively.
 * Call `lock()` to prevent scrolling and `unlock()` to restore it.
 */
export function useScrollLock() {
  const lockedRef = useRef(false);

  const lock = useCallback(() => {
    if (lockedRef.current) return;
    lockedRef.current = true;
    document.body.style.overflow = "hidden";
  }, []);

  const unlock = useCallback(() => {
    if (!lockedRef.current) return;
    lockedRef.current = false;
    document.body.style.overflow = "";
  }, []);

  return { lock, unlock };
}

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
    // Viewport scrolling lives on <html> (globals.css gives it an explicit
    // overflow so body's clip isn't propagated) — lock it there.
    document.documentElement.style.overflowY = "hidden";
  }, []);

  const unlock = useCallback(() => {
    if (!lockedRef.current) return;
    lockedRef.current = false;
    document.documentElement.style.overflowY = "";
  }, []);

  return { lock, unlock };
}

import * as React from "react";

const MOBILE_BREAKPOINT = 768;

export function useIsMobile() {
  return React.useSyncExternalStore(
    // 1. Subscribe function: sets up the listener and returns cleanup
    (onStoreChange) => {
      const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
      mql.addEventListener("change", onStoreChange);
      return () => mql.removeEventListener("change", onStoreChange);
    },
    // 2. Get snapshot (client-side): returns current value
    () => window.innerWidth < MOBILE_BREAKPOINT,
    // 3. Server snapshot (SSR fallback): prevents hydration mismatch
    () => false,
  );
}

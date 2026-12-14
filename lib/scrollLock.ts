"use client";

import { useEffect } from "react";
import type Lenis from "lenis";

/**
 * Smooth scrolling (Lenis) listens to the wheel on the whole page, so without this the
 * page behind an open dialog keeps moving. Dialogs call useScrollLock(true); scrollable
 * areas inside them also carry `data-lenis-prevent` so they scroll natively.
 */
let lenis: Lenis | null = null;
let locks = 0;

export function registerLenis(l: Lenis | null) {
  lenis = l;
}

export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const html = document.documentElement;
    if (locks++ === 0) {
      lenis?.stop();
      html.style.overflow = "hidden";
    }
    return () => {
      if (--locks === 0) {
        lenis?.start();
        html.style.overflow = "";
      }
    };
  }, [active]);
}

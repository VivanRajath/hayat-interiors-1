"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

let initialised = false;

/**
 * Render this as the LAST child of each page (not in the root layout).
 * With Cache Components the layout and page hydrate as separate units, so an
 * effect in the layout can run before the page is hydrated — AOS would then add
 * `aos-init` classes to un-hydrated HTML and cause a hydration mismatch.
 * Living inside the page tree, this effect only runs once the page has hydrated.
 */
export default function AOSInit() {
  useEffect(() => {
    if (!initialised) {
      initialised = true;
      AOS.init({
        duration: 900,
        easing: "ease-out-cubic",
        once: true,
        offset: 60,
        disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      });
    } else {
      AOS.refreshHard();
    }
  }, []);

  return null;
}

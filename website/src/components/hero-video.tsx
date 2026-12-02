"use client";

import { useEffect } from "react";

/** Loads the local hero film only when motion and connection preferences allow it. */
export function HeroVideo() {
  useEffect(() => {
    const video = document.querySelector<HTMLVideoElement>("[data-hero-video]");
    if (!video) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compact = window.matchMedia("(max-width: 700px)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string; addEventListener?: (type: "change", listener: () => void) => void; removeEventListener?: (type: "change", listener: () => void) => void } }).connection;
    const syncPlayback = () => {
      const saveData = connection?.saveData === true || ["slow-2g", "2g", "3g"].includes(connection?.effectiveType ?? "");
      if (motion.matches || compact.matches || saveData) {
        video.pause();
        if (video.hasAttribute("src")) {
          video.removeAttribute("src");
          video.load();
        }
        return;
      }
      if (!video.hasAttribute("src")) video.src = "/videos/home-hero.mp4";
      void video.play().catch(() => undefined);
    };
    syncPlayback();
    motion.addEventListener("change", syncPlayback);
    compact.addEventListener("change", syncPlayback);
    connection?.addEventListener?.("change", syncPlayback);
    return () => {
      motion.removeEventListener("change", syncPlayback);
      compact.removeEventListener("change", syncPlayback);
      connection?.removeEventListener?.("change", syncPlayback);
    };
  }, []);

  return null;
}

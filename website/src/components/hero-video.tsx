"use client";

import { useEffect } from "react";

/**
 * Shows the hero poster first, then loads and plays the local video.
 * Playback waits until the browser has enough data.
 */
export function HeroVideo() {
  useEffect(() => {
    const video = document.querySelector<HTMLVideoElement>("[data-hero-video]");
    if (!video) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let loadTimer: number | undefined;
    let disposed = false;
    let loadingStarted = false;
    let playbackStarted = false;
    let playbackInProgress = false;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.loop = true;

    const clearLoadTimer = () => {
      if (loadTimer !== undefined) {
        window.clearTimeout(loadTimer);
        loadTimer = undefined;
      }
    };

    const showPoster = () => {
      video.pause();
      delete video.dataset.playing;
    };

    const attemptPlayback = async () => {
      if (
        disposed ||
        motion.matches ||
        !loadingStarted ||
        playbackStarted ||
        playbackInProgress ||
        video.readyState < HTMLMediaElement.HAVE_FUTURE_DATA
      ) {
        return;
      }

      playbackInProgress = true;

      try {
        await video.play();

        if (!disposed && !motion.matches && !video.paused) {
          playbackStarted = true;
          video.dataset.playing = "true";
        }
      } catch {
        // Keep the poster visible. Retry when the browser becomes
        // active again or the visitor interacts with the page.
      } finally {
        playbackInProgress = false;
      }
    };

    const startLoading = () => {
      if (disposed || motion.matches || loadingStarted) return;

      loadingStarted = true;
      video.preload = "auto";
      video.src = "/videos/home-hero.mp4";
      video.load();
    };

    const scheduleLoading = () => {
      if (disposed || motion.matches || loadingStarted || loadTimer !== undefined) {
        return;
      }

      loadTimer = window.setTimeout(() => {
        loadTimer = undefined;
        startLoading();
      }, 2000);
    };

    const handleCanPlay = () => {
      void attemptPlayback();
    };

    const handlePlaying = () => {
      if (!disposed && !motion.matches) {
        playbackStarted = true;
        video.dataset.playing = "true";
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        void attemptPlayback();
      }
    };

    const handleUserInteraction = () => {
      void attemptPlayback();
    };

    const handleMotionChange = () => {
      clearLoadTimer();

      if (motion.matches) {
        showPoster();
      } else if (!playbackStarted) {
        scheduleLoading();
      }
    };

    video.addEventListener("canplay", handleCanPlay);
    video.addEventListener("playing", handlePlaying);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("pageshow", handleVisibilityChange);
    window.addEventListener("online", handleCanPlay);
    window.addEventListener("pointerdown", handleUserInteraction);
    window.addEventListener("keydown", handleUserInteraction);
    motion.addEventListener("change", handleMotionChange);

    if (!motion.matches) {
      scheduleLoading();
    }

    return () => {
      disposed = true;
      clearLoadTimer();

      video.removeEventListener("canplay", handleCanPlay);
      video.removeEventListener("playing", handlePlaying);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pageshow", handleVisibilityChange);
      window.removeEventListener("online", handleCanPlay);
      window.removeEventListener("pointerdown", handleUserInteraction);
      window.removeEventListener("keydown", handleUserInteraction);
      motion.removeEventListener("change", handleMotionChange);

      video.pause();
      delete video.dataset.playing;
    };
  }, []);

  return null;
}

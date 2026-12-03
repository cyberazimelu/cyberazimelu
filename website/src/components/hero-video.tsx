"use client";

import { useEffect } from "react";

/** Prepares the local hero film and starts it after the poster has been visible briefly. */
export function HeroVideo() {
  useEffect(() => {
    const video = document.querySelector<HTMLVideoElement>("[data-hero-video]");
    if (!video) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let playbackTimer: number | undefined;
    let disposed = false;
    let playbackAttempted = false;
    let playbackSequence = 0;

    const clearPlaybackTimer = () => {
      if (playbackTimer !== undefined) {
        window.clearTimeout(playbackTimer);
        playbackTimer = undefined;
      }
    };

    const showPoster = () => {
      video.pause();
      video.removeAttribute("src");
      video.load();
      delete video.dataset.playing;
    };

    const handlePlaying = () => {
      if (!disposed && !motion.matches) video.dataset.playing = "true";
    };

    const handleFailure = () => {
      if (!disposed) {
        showPoster();
        playbackAttempted = true;
      }
    };

    const startPlayback = async () => {
      playbackTimer = undefined;
      if (disposed || motion.matches || playbackAttempted) return;

      playbackAttempted = true;
      const currentSequence = ++playbackSequence;
      try {
        await video.play();
        if (currentSequence === playbackSequence && !disposed && !motion.matches && !video.paused) {
          video.dataset.playing = "true";
        }
      } catch {
        if (currentSequence === playbackSequence && !disposed) {
          showPoster();
          playbackAttempted = true;
        }
      }
    };

    const preparePlayback = () => {
      if (disposed || motion.matches) return;
      if (!video.hasAttribute("src")) {
        video.src = "/videos/home-hero.mp4";
        video.load();
      }
      if (!playbackAttempted && playbackTimer === undefined) {
        playbackTimer = window.setTimeout(() => void startPlayback(), 2000);
      }
    };

    const handleMotionChange = () => {
      clearPlaybackTimer();
      if (motion.matches) {
        playbackSequence += 1;
        showPoster();
        playbackAttempted = false;
      } else {
        preparePlayback();
      }
    };

    video.addEventListener("playing", handlePlaying);
    video.addEventListener("error", handleFailure);
    motion.addEventListener("change", handleMotionChange);
    preparePlayback();

    return () => {
      disposed = true;
      playbackSequence += 1;
      clearPlaybackTimer();
      motion.removeEventListener("change", handleMotionChange);
      video.removeEventListener("playing", handlePlaying);
      video.removeEventListener("error", handleFailure);
      showPoster();
    };
  }, []);

  return null;
}

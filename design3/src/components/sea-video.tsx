"use client";

import { useEffect, useRef } from "react";
import { media } from "@/lib/asset";
import { reducedMotion } from "@/lib/motion";

/**
 * The sunrise behind every page. The file already loops without a jump
 * (see scripts/make-sea-video.py). Visitors who prefer less motion see a still.
 */
export function SeaVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || reducedMotion()) return;
    video.muted = true;
    video.play().catch(() => {});
  }, []);

  return (
    <div className="sea" aria-hidden="true">
      <video ref={ref} src={media("sea.mp4")} poster={media("sea-poster.jpg")} muted loop playsInline preload="auto" disablePictureInPicture />
    </div>
  );
}

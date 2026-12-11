"use client";
/*
  The home page opening: a full-screen video of a fermented drink foaming up and
  running over the glass, with the headline in a soft dark fade at the bottom.

  How to add the video (once we have the footage):
  1. Put the files in /public/video/ as hero.mp4 (and hero.webm if you have it).
  2. Change VIDEO_READY below to true.
  Until then, the ferment board photo fills the screen instead, so the page still works.

  Why these video settings:
  - muted + playsInline: phones only autoplay videos that are silent and play in the page.
  - loop: it keeps running quietly, like a moving photograph.
  - poster: the still photo shows while the video loads, so there is never a blank screen.
  - preload="metadata": the browser doesn't download the whole video before it's needed.

  Accessibility:
  - Anything that moves for more than five seconds needs a pause button (WCAG 2.2.2).
  - If someone's device is set to reduce motion, the video does not start by itself.
  - The video is decorative (aria-hidden); the headline carries the meaning.
*/
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "./ui";

// Switch to true once /public/video/hero.mp4 exists.
const VIDEO_READY = false;

const POSTER = "/images/ferment-board.jpg";

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  // Start the video only if the person hasn't asked their device for less motion.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const lessMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (lessMotion) return;
    video
      .play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false)); // some browsers block autoplay; the poster stays
  }, []);

  function togglePlay() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setPlaying(false);
    }
  }

  return (
    // Fills the screen below the 4rem header. "svh" ignores the phone's sliding address bar.
    <section className="relative h-[calc(100svh-4rem)] min-h-[34rem] overflow-hidden bg-cocoa text-porcelain">
      {VIDEO_READY ? (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          poster={POSTER}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        >
          <source src="/video/hero.webm" type="video/webm" />
          <source src="/video/hero.mp4" type="video/mp4" />
        </video>
      ) : (
        <Image
          src={POSTER}
          alt=""
          fill
          priority
          sizes="100vw"
          className="kenburns object-cover object-[50%_45%]"
        />
      )}

      {/* Two layers so the white headline is always easy to read over moving footage:
          a light dim over the whole picture, then a deep fade behind the words. */}
      <div className="absolute inset-0 bg-cocoa/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-cocoa/95 via-cocoa/60 via-45% to-transparent to-80%" />

      <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-end px-5 pb-28 md:px-8 md:pb-20">
        <p className="rise text-[0.72rem] uppercase tracking-[0.24em] text-porcelain/90">No food left behind</p>
        <h1 className="display rise mt-4 max-w-3xl text-[2.8rem] leading-[1.05] sm:text-[3.8rem] lg:text-[5rem]">
          Build your gut back up, <em className="text-[#f0c9a8]">without cutting food out.</em>
        </h1>
        <p className="rise mt-5 max-w-md text-[1.08rem] text-porcelain/85" style={{ animationDelay: "120ms" }}>
          Start with foods your gut finds easy. Then bring the harder ones back, a little at a time, until your gut
          can enjoy them again.
        </p>
        <div className="rise mt-8 flex flex-wrap items-center gap-3" style={{ animationDelay: "200ms" }}>
          <ButtonLink href="/two-weeks">Start your two weeks</ButtonLink>
          <ButtonLink href="/check-in" variant="onDark">
            Check in first
          </ButtonLink>
        </div>
      </div>

      {/* Pause and play, only when there is a video to control. */}
      {VIDEO_READY ? (
        <button
          type="button"
          onClick={togglePlay}
          className="absolute right-5 top-5 rounded-full bg-cocoa/40 px-4 py-2 text-[0.7rem] uppercase tracking-[0.18em] text-porcelain backdrop-blur hover:bg-cocoa/60 md:right-8"
        >
          {playing ? "Pause video" : "Play video"}
        </button>
      ) : null}
    </section>
  );
}

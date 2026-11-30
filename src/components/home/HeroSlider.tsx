"use client";

import { useEffect, useRef, useState } from "react";
import Link from 'next/link';

const VIDEO_SRC = "/video/banner.mp4";
const SLIDE_DELAY_MS = 6000;

const slides = [
  {
    id: 1,
    title: "Any Computer Problem",
    desc: "Free 24/7 Hotline",
  },
  {
    id: 2,
    title: "Complete IT Solutions",
    desc: "Your Home or Office",
  },
  {
    id: 3,
    title: "Anywhere in LA",
    desc: "Support NOW!",
  },
];

export default function HeroSlider() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(0);

  // Load the (single) background video only after the first paint, when the
  // browser is idle, so it never competes with the LCP content.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const start = () => {
      video.src = VIDEO_SRC;
      video.load();
      video.play().catch(() => {});
    };
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(start, { timeout: 3000 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(start, 1500);
    return () => window.clearTimeout(t);
  }, []);

  // Autoplay: advance every 6s. Re-arms whenever the slide changes, so a
  // manual click on a dot restarts the timer.
  useEffect(() => {
    const t = window.setTimeout(
      () => setActive((i) => (i + 1) % slides.length),
      SLIDE_DELAY_MS
    );
    return () => window.clearTimeout(t);
  }, [active]);

  return (
    <section className="relative w-full h-[calc(60vh-80px)] md:h-[calc(100vh-80px)] overflow-hidden bg-black">
      {/* Single background video shared by all slides */}
      <video
        ref={videoRef}
        poster="/images/hero-poster.webp"
        preload="none"
        loop
        muted
        playsInline
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 z-[1]"></div>

      {/* Slides: all stacked, only the active one is visible (cross-fade) */}
      {slides.map((slide, i) => {
        const isActive = i === active;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 z-10 flex items-center justify-center transition-opacity duration-700 ease-in-out ${
              isActive ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            <div className="relative max-w-7xl mx-auto w-full px-6 text-center">
              <h1 className="text-5xl md:text-8xl lg:text-[8rem] font-bold tracking-tight leading-[0.9] text-white/90 drop-shadow-2xl mb-6">
                {slide.title}
              </h1>

              <p className="text-lg md:text-2xl mb-10 max-w-2xl text-gray-200 mx-auto font-medium">
                {slide.desc}
              </p>

              <div>
                <Link
                  href="/contact"
                  prefetch={false}
                  tabIndex={isActive ? 0 : -1}
                  className="inline-block bg-[#C81E1E] hover:bg-white hover:text-black text-white px-12 py-4 rounded-full font-bold transition-all transform hover:scale-105 active:scale-95 shadow-xl"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        );
      })}

      {/* Pagination dots */}
      <div className="absolute bottom-[30px] left-0 right-0 z-20 flex justify-center items-center gap-2">
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === active}
            className={`h-3 rounded-md bg-white transition-all duration-300 ${
              i === active ? "w-[30px] !bg-[#ff0000] opacity-100" : "w-3 opacity-40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

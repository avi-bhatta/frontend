"use client";

import { useEffect, useMemo, useRef, useState } from "react";

export default function CustomAgentShowcase({
  eyebrow = "Custom Agents",
  title = "Automate repetitive work for your team.",
  footer = "Make a Custom Agent for any work that repeats.",
  items = [],
  fallbackVideoSrc,
  className = "",
}) {
  const videoRef = useRef(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const hasItems = items.length > 0;

  const selectedItem = useMemo(() => {
    if (!hasItems) return null;
    return items[selectedIndex] ?? items[0];
  }, [hasItems, items, selectedIndex]);

  const activeVideoSrc = selectedItem?.videoSrc ?? fallbackVideoSrc;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !activeVideoSrc) return;

    video.load();

    const playPromise = video.play();

    if (playPromise !== undefined) {
      playPromise.then(() => setIsPaused(false)).catch(() => setIsPaused(true));
    }
  }, [activeVideoSrc]);

  const selectItem = (index) => {
    setSelectedIndex(index);
  };

  const goToNextItem = () => {
    if (!hasItems) return;

    setSelectedIndex((currentIndex) =>
      currentIndex === items.length - 1 ? 0 : currentIndex + 1,
    );
  };

  const goToPreviousItem = () => {
    if (!hasItems) return;

    setSelectedIndex((currentIndex) => Math.max(currentIndex - 1, 0));
  };

  const togglePlayback = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
        setIsPaused(false);
      } catch {
        setIsPaused(true);
      }
    } else {
      video.pause();
      setIsPaused(true);
    }
  };

  const isFirstItem = selectedIndex === 0;
  const isLastItem = selectedIndex === items.length - 1;

  return (
    <div
      className={`mx-auto max-w-7xl overflow-hidden rounded-2xl bg-white ${className}`}
    >
      <div className="grid min-h-[420px] lg:grid-cols-[0.75fr_1.15fr]">
        {/* Left Panel */}
        <div className="flex flex-col justify-between bg-white p-6 md:p-8">
          <div>
            <p className="text-sm text-gray-700">{eyebrow}</p>

            <h2 className="mt-2 max-w-sm text-2xl font-bold leading-tight text-black">
              {title}
            </h2>

            <div className="mt-4 flex h-9 w-9 items-center justify-center rounded-full bg-black text-lg text-white">
              →
            </div>
          </div>

          {hasItems && (
            <div className="mt-16">
              {items.map((item, index) => {
                const isActive = index === selectedIndex;

                return (
                  <button
                    type="button"
                    key={item.label}
                    onClick={() => selectItem(index)}
                    className={`flex w-full items-center gap-3 border-b border-gray-200 py-4 text-left transition last:border-b-0 ${
                      isActive ? "opacity-100" : "opacity-70 hover:opacity-100"
                    }`}
                  >
                    <div className="flex w-full flex-col">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-full ${
                            item.bg ?? "bg-gray-300"
                          } text-lg`}
                        >
                          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-white">
                            {item.icon}
                          </span>
                        </div>

                        <p className="font-semibold text-black">{item.label}</p>
                      </div>

                      {isActive && item.subLabel && (
                        <p className="mt-2 text-sm leading-snug text-gray-500">
                          {item.subLabel}
                        </p>
                      )}
                    </div>
                    {/* <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full ${
                        item.bg ?? "bg-gray-300"
                      } text-lg`}
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-md bg-white">
                        {item.icon}
                      </span>
                    </div>

                    <p className="font-semibold text-black">{item.label}</p> */}
                  </button>
                );
              })}

              {footer && <p className="mt-4 text-sm text-gray-500">{footer}</p>}
            </div>
          )}
        </div>

        {/* Right Video Panel */}
        <div className="relative flex min-h-[420px] items-stretch justify-center bg-[#fbfaf8]">
          {/* Previous Arrow */}
          {hasItems && !isFirstItem && (
            <button
              type="button"
              aria-label="Previous video"
              onClick={goToPreviousItem}
              className="absolute left-0 top-1/2 z-20 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-2xl shadow-lg ring-1 ring-black/5 transition-all hover:scale-105 lg:flex"
            >
              ‹
            </button>
          )}

          {/* Next Arrow */}
          {hasItems && !isLastItem && (
            <button
              type="button"
              aria-label="Next video"
              onClick={goToNextItem}
              className="absolute right-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-2xl shadow-lg ring-1 ring-black/5 transition-all hover:scale-105 lg:flex"
            >
              ›
            </button>
          )}

          {/* Video */}
          <div className="relative h-full w-full overflow-hidden bg-[#f7f6f3]">
            {activeVideoSrc ? (
              <video
                ref={videoRef}
                className="h-full w-full object-cover"
                muted
                // loop
                playsInline
                autoPlay
                onPlay={() => setIsPaused(false)}
                onPause={() => setIsPaused(true)}
                onEnded={goToNextItem}
              >
                <source src={activeVideoSrc} type="video/mp4" />
              </video>
            ) : (
              <div className="flex h-full w-full items-center justify-center p-8 text-center text-gray-500">
                Add a videoSrc to show a preview here.
              </div>
            )}
          </div>

          {/* Play/Pause */}
          {activeVideoSrc && (
            <button
              type="button"
              aria-label={isPaused ? "Play video" : "Pause video"}
              onClick={togglePlayback}
              className="absolute bottom-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-lg shadow-md backdrop-blur"
            >
              {isPaused ? "▶" : "⏸"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

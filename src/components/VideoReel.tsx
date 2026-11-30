"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { videos } from "@/lib/data";

export default function VideoReel() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  const scroll = (dir: number) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <>
      <div className="mt-12 flex justify-end gap-2 md:-mt-14 md:mb-8">
        <button
          onClick={() => scroll(-1)}
          aria-label="Scroll videos left"
          className="grid h-11 w-11 place-items-center rounded-full text-white ring-1 ring-white/25 transition hover:bg-white hover:text-ink"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={() => scroll(1)}
          aria-label="Scroll videos right"
          className="grid h-11 w-11 place-items-center rounded-full text-white ring-1 ring-white/25 transition hover:bg-white hover:text-ink"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div
        ref={track}
        className="no-scrollbar -mx-5 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:mt-0 md:gap-6 md:px-0"
      >
        {videos.map((v, i) => (
          <button
            key={v.id}
            onClick={() => setActive(v.id)}
            className="group relative aspect-[4/5] w-[78%] shrink-0 snap-start overflow-hidden rounded-3xl bg-white/5 text-left sm:w-[46%] lg:w-[31%]"
            data-aos="fade-left"
            data-aos-delay={Math.min(i, 3) * 100}
          >
            <Image
              src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
              alt={v.title}
              fill
              sizes="(min-width:1024px) 31vw, (min-width:640px) 46vw, 78vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
            <span className="absolute top-1/2 left-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/40 backdrop-blur-md transition duration-500 group-hover:scale-110 group-hover:bg-brand group-hover:ring-brand">
              <Play className="ml-1 h-6 w-6 fill-current" />
            </span>
            <div className="absolute inset-x-0 bottom-0 p-5">
              <p className="text-xs tracking-[0.2em] text-gold uppercase">Film {String(i + 1).padStart(2, "0")}</p>
              <p className="mt-1 font-serif text-xl text-white">{v.title}</p>
            </div>
          </button>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[70] grid place-items-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            onClick={() => setActive(null)}
            aria-label="Close video"
            className="absolute top-4 right-4 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="aspect-video w-full max-w-5xl overflow-hidden rounded-2xl" onClick={(e) => e.stopPropagation()}>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${active}?autoplay=1&rel=0`}
              title="Hayat Interiors project video"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              className="h-full w-full"
            />
          </div>
        </div>
      )}
    </>
  );
}

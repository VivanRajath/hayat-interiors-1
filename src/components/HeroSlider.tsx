"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { heroSlides } from "@/lib/data";

const DURATION = 6500;

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const total = heroSlides.length;

  const go = useCallback((dir: number) => setIndex((i) => (i + dir + total) % total), [total]);

  useEffect(() => {
    const t = setTimeout(() => go(1), DURATION);
    return () => clearTimeout(t);
  }, [index, go]);

  return (
    <section className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-charcoal">
      {heroSlides.map((s, i) => (
        <div
          key={s.image}
          className={`absolute inset-0 transition-opacity duration-[1400ms] ${i === index ? "opacity-100" : "opacity-0"}`}
          aria-hidden={i !== index}
        >
          <Image
            src={s.image}
            alt={s.caption}
            fill
            preload={i === 0}
            sizes="100vw"
            className={`object-cover ${i === index ? "animate-kenburns" : ""}`}
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/30 to-charcoal/50" />

      <div className="container-x relative flex h-full flex-col justify-end pt-28 pb-10 md:pb-14">
        <span className="eyebrow !text-gold" data-aos="fade-up">
          Luxury Interiors · Bangalore
        </span>
        <h1
          className="mt-5 max-w-4xl font-serif text-[2.75rem] leading-[1.02] text-white sm:text-6xl md:text-7xl 2xl:text-8xl"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          Designs That <em className="text-gold not-italic md:italic">Feel</em> Like Home
        </h1>

        <p
          key={index}
          className="mt-6 max-w-xl text-base text-white/75 transition-opacity md:text-lg"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          {heroSlides[index].caption}
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row" data-aos="fade-up" data-aos-delay="300">
          <Link href="/contact#contact-form" className="btn bg-brand text-white hover:bg-brand-dark">
            Begin Your Project <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            href="/our-projects"
            className="btn bg-white/10 text-white ring-1 ring-white/30 backdrop-blur hover:bg-white hover:text-ink"
          >
            View Portfolio
          </Link>
        </div>

        {/* Controls */}
        <div className="mt-10 flex items-center justify-between gap-6 border-t border-white/15 pt-6 pr-16 md:pr-20">
          <div className="flex items-center gap-4 text-white">
            <span className="font-serif text-2xl">{String(index + 1).padStart(2, "0")}</span>
            <div className="flex gap-2">
              {heroSlides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className="relative h-[3px] w-10 overflow-hidden rounded-full bg-white/25 md:w-16"
                >
                  {i === index && (
                    <span
                      className="absolute inset-y-0 left-0 bg-gold"
                      style={{ animation: `heroProgress ${DURATION}ms linear forwards` }}
                    />
                  )}
                  {i < index && <span className="absolute inset-0 bg-white/70" />}
                </button>
              ))}
            </div>
            <span className="text-sm text-white/50">{String(total).padStart(2, "0")}</span>
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <button
              onClick={() => go(-1)}
              aria-label="Previous slide"
              className="grid h-11 w-11 place-items-center rounded-full text-white ring-1 ring-white/30 transition hover:bg-white hover:text-ink"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next slide"
              className="grid h-11 w-11 place-items-center rounded-full text-white ring-1 ring-white/30 transition hover:bg-white hover:text-ink"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <style>{`@keyframes heroProgress { from { width: 0 } to { width: 100% } }`}</style>
    </section>
  );
}

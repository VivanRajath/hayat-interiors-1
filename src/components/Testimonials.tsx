"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { testimonials } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = testimonials.length;
  const t = testimonials[i];

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => setI((x) => (x + 1) % n), 7000);
    return () => clearTimeout(id);
  }, [i, paused, n]);

  return (
    <section className="bg-sand py-20 md:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <SectionHeading
            eyebrow="Client Stories"
            title="Homes our clients love living in."
            subtitle="Every project is a partnership. Here's what families across Bangalore have to say."
          />
          <div className="mt-10 flex gap-2" data-aos="fade-up">
            <button
              onClick={() => setI((i - 1 + n) % n)}
              aria-label="Previous testimonial"
              className="grid h-12 w-12 place-items-center rounded-full ring-1 ring-ink/20 transition hover:bg-ink hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => setI((i + 1) % n)}
              aria-label="Next testimonial"
              className="grid h-12 w-12 place-items-center rounded-full bg-ink text-white transition hover:bg-brand"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          className="relative lg:col-span-8"
          data-aos="fade-left"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative overflow-hidden rounded-[2rem] bg-white p-8 shadow-xl shadow-ink/5 md:p-14">
            <Quote className="absolute top-8 right-8 h-20 w-20 text-brand/10 md:h-28 md:w-28" />
            <div className="flex gap-1 text-gold">
              {Array.from({ length: 5 }).map((_, k) => (
                <Star key={k} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <blockquote key={i} className="animate-[fadeIn_.6s_ease] mt-6 font-serif text-xl leading-relaxed text-ink md:text-3xl md:leading-snug">
              &ldquo;{t.text}&rdquo;
            </blockquote>
            <div className="mt-10 flex flex-wrap items-end justify-between gap-6 border-t border-line pt-6">
              <div>
                <p className="font-semibold text-ink">{t.name}</p>
                <p className="text-sm text-muted">{t.location}</p>
              </div>
              <span className="rounded-full bg-cream px-4 py-2 text-xs font-medium tracking-wide text-brand">
                {t.project}
              </span>
            </div>
          </div>
          <div className="mt-6 flex justify-center gap-2 lg:justify-start">
            {testimonials.map((_, k) => (
              <button
                key={k}
                onClick={() => setI(k)}
                aria-label={`Show testimonial ${k + 1}`}
                className={`h-1.5 rounded-full transition-all duration-500 ${k === i ? "w-10 bg-brand" : "w-4 bg-ink/20"}`}
              />
            ))}
          </div>
        </div>
      </div>
      <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(10px) } to { opacity: 1; transform: none } }`}</style>
    </section>
  );
}

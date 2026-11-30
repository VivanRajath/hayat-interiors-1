import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Clock, IndianRupee } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Testimonials from "@/components/Testimonials";
import CTABand from "@/components/CTABand";
import AOSInit from "@/components/AOSInit";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Interior Design Services Bangalore - Residential, Modular Kitchen, Villa Design | Hayat Interiors",
  description:
    "Residential interiors, modular kitchens, luxury styling, renovation, turnkey projects, lighting and home automation in Bangalore.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What We Offer"
        title="Our Services"
        subtitle="Comprehensive interior design that honours Indian heritage with contemporary luxury."
        image="/assets/living-room.jpg"
      />

      {/* Quick index */}
      <div className="sticky top-[76px] z-30 border-b border-line bg-cream/90 backdrop-blur-md transition-[top] duration-500 ease-out md:top-[84px] [html[data-nav-hidden]_&]:top-0">
        <div className="container-x no-scrollbar flex gap-2 overflow-x-auto py-3">
          {services.map((s) => (
            <a
              key={s.slug}
              href={`#${s.slug}`}
              className="shrink-0 rounded-full px-4 py-2 text-sm text-slate ring-1 ring-line transition hover:bg-brand hover:text-white hover:ring-brand"
            >
              {s.title}
            </a>
          ))}
        </div>
      </div>

      <section className="container-x py-20 md:py-28">
        <SectionHeading
          eyebrow="Explore Our Services"
          title="Everything your home needs, under one roof."
          subtitle="Transparent starting prices and timelines — every quote is tailored after a free consultation."
        />

        <div className="mt-16 space-y-20 md:space-y-28">
          {services.map((s, i) => (
            <article
              key={s.slug}
              id={s.slug}
              className="grid scroll-mt-40 items-center gap-8 md:gap-14 lg:grid-cols-2"
            >
              <div
                className={`relative aspect-[4/3] overflow-hidden rounded-[2rem] ${i % 2 ? "lg:order-2" : ""}`}
                data-aos={i % 2 ? "fade-left" : "fade-right"}
              >
                <Image src={s.image} alt={s.title} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition duration-1000 hover:scale-105" />
                <span className="absolute top-5 left-5 grid h-12 w-12 place-items-center rounded-full bg-white font-serif text-lg text-brand">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div data-aos="fade-up">
                <p className="text-xs font-semibold tracking-[0.25em] text-slate uppercase">{s.short}</p>
                <h3 className="mt-3 font-serif text-3xl md:text-4xl">{s.title}</h3>
                <p className="mt-4 leading-relaxed text-muted">{s.description}</p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-4 py-2 text-sm font-medium text-brand">
                    <IndianRupee className="h-4 w-4" /> {s.price}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-slate ring-1 ring-line">
                    <Clock className="h-4 w-4" /> {s.timeline}
                  </span>
                </div>

                <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-ink">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand text-white">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <Link href="/contact#contact-form" className="btn mt-8 bg-ink text-white hover:bg-brand">
                  Learn More &amp; Book Consultation <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Testimonials />
      <CTABand />
      <AOSInit />
    </>
  );
}

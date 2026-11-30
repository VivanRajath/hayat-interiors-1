import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Camera, CheckCircle2, FileCheck2, MessageCircle, ShieldCheck, Video } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Testimonials from "@/components/Testimonials";
import CTABand from "@/components/CTABand";
import AOSInit from "@/components/AOSInit";
import { phases } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Design Process - 6 Phase Transparent Interior Design Journey | Hayat Interiors",
  description: "From discovery to handover — our transparent, collaborative 6-phase interior design process.",
};

const highlights = [
  { value: "12 Weeks", label: "Average consultation-to-handover timeline" },
  { value: "100%", label: "Transparency with real-time project updates" },
  { value: "10 Years", label: "Warranty on modular work, with a support team" },
];

const virtual = [
  { Icon: Video, title: "Zoom Meetings", text: "Design reviews from anywhere — ideal for NRI families." },
  { Icon: FileCheck2, title: "Digital Approvals", text: "Sign off on drawings and materials online." },
  { Icon: Camera, title: "Live Site Updates", text: "Photos and videos from site at every milestone." },
  { Icon: MessageCircle, title: "Instant Messaging", text: "A dedicated group with your project manager." },
];

const compare = [
  ["Initial Consultation", "Free, in-depth & on-site", "Brief, often chargeable"],
  ["Design Visualisation", "Photo-real 3D renders", "2D layouts only"],
  ["Material Sourcing", "Curated premium partners", "Limited options"],
  ["Project Tracking", "Live updates & photos", "Occasional calls"],
  ["Quality Control", "Checkpoints every phase", "Final inspection only"],
  ["Cultural Integration", "Indian heritage, thoughtfully", "Generic templates"],
  ["Post-Completion Support", "Warranty + dedicated support", "Minimal"],
  ["Remote Collaboration", "Fully remote-ready", "In-person only"],
];

export default function DesignProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Transparent & Collaborative"
        title="From Vision To Reality"
        subtitle="A clear, six-phase journey — so you always know what's happening, what's next, and what it costs."
        image="/hero2.jpg"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/contact#contact-form" className="btn bg-brand text-white hover:bg-brand-dark">
            Book Free Consultation <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link href="/our-projects" className="btn bg-white/10 text-white ring-1 ring-white/30 backdrop-blur hover:bg-white hover:text-ink">
            View Our Projects
          </Link>
        </div>
      </PageHero>

      {/* Highlights */}
      <section className="container-x -mt-10 relative z-10">
        <div className="grid gap-4 rounded-[2rem] bg-white p-6 shadow-xl shadow-ink/5 sm:grid-cols-3 md:p-10">
          {highlights.map((h, i) => (
            <div key={h.label} className="text-center sm:border-l sm:border-line sm:first:border-0" data-aos="fade-up" data-aos-delay={i * 100}>
              <p className="font-serif text-4xl text-brand md:text-5xl">{h.value}</p>
              <p className="mx-auto mt-2 max-w-[16rem] text-sm text-muted">{h.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="container-x py-20 md:py-28">
        <SectionHeading align="center" eyebrow="The Journey" title="Six phases. Zero surprises." />
        <ol className="relative mx-auto mt-16 max-w-4xl">
          <span className="absolute top-0 bottom-0 left-6 w-px bg-gradient-to-b from-brand via-slate/40 to-transparent md:left-1/2" />
          {phases.map((p, i) => (
            <li key={p.n} className={`relative mb-12 pl-20 md:mb-16 md:w-1/2 md:pl-0 ${i % 2 ? "md:ml-auto md:pl-16" : "md:pr-16 md:text-right"}`}>
              <span
                className={`absolute top-0 left-0 grid h-12 w-12 place-items-center rounded-full bg-brand font-serif text-white ring-8 ring-cream md:left-auto ${
                  i % 2 ? "md:-left-6" : "md:-right-6"
                }`}
              >
                {p.n}
              </span>
              <div data-aos={i % 2 ? "fade-left" : "fade-right"}>
                <span className="inline-block rounded-full bg-brand/10 px-3 py-1 text-xs font-medium text-brand">{p.duration}</span>
                <h3 className="mt-3 font-serif text-2xl md:text-3xl">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Virtual */}
      <section className="bg-charcoal py-20 md:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading dark eyebrow="Remote Ready" title="Virtual Consultation Capabilities" subtitle="Designed for busy professionals and NRI families — manage your entire project from anywhere in the world." />
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {virtual.map(({ Icon, title, text }, i) => (
                <div key={title} className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 transition hover:bg-white/10" data-aos="fade-up" data-aos-delay={i * 80}>
                  <Icon className="h-6 w-6 text-gold" />
                  <h3 className="mt-4 font-medium text-white">{title}</h3>
                  <p className="mt-1 text-sm text-white/60">{text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]" data-aos="fade-left">
            <Image src="/design-process-image-2.jpg" alt="Design review" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="container-x py-20 md:py-28">
        <SectionHeading align="center" eyebrow="Why Hayat" title="How We Compare To Industry Standards" />
        <div className="mt-12 overflow-hidden rounded-[2rem] bg-white ring-1 ring-line" data-aos="fade-up">
          <div className="grid grid-cols-[1.1fr_1fr_1fr] bg-brand text-sm font-medium text-white md:text-base">
            <div className="p-4 md:p-6">Aspect</div>
            <div className="p-4 md:p-6">Hayat Interiors</div>
            <div className="p-4 text-white/70 md:p-6">Typical Industry</div>
          </div>
          {compare.map(([a, h, t]) => (
            <div key={a} className="grid grid-cols-[1.1fr_1fr_1fr] border-t border-line text-sm md:text-base">
              <div className="p-4 font-medium md:p-6">{a}</div>
              <div className="flex gap-2 p-4 text-brand md:p-6">
                <CheckCircle2 className="mt-0.5 hidden h-4 w-4 shrink-0 sm:block" /> {h}
              </div>
              <div className="p-4 text-slate md:p-6">{t}</div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start gap-6 rounded-[2rem] bg-sand p-8 md:flex-row md:items-center md:p-10" data-aos="fade-up">
          <ShieldCheck className="h-12 w-12 shrink-0 text-brand" />
          <div>
            <h3 className="font-serif text-2xl">Our Commitment To You</h3>
            <p className="mt-2 text-muted">
              Warranty on workmanship and materials, a dedicated support team after handover, and care &amp; maintenance guides for every finish in your home.
            </p>
          </div>
        </div>
      </section>

      <Testimonials />
      <CTABand title="Ready To Begin Your Design Journey?" />
      <AOSInit />
    </>
  );
}

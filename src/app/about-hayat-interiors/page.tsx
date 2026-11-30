import type { Metadata } from "next";
import Image from "next/image";
import { Award, Gem, Handshake, Heart, Lightbulb, ShieldCheck } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Counter from "@/components/Counter";
import CTABand from "@/components/CTABand";
import AOSInit from "@/components/AOSInit";
import { principles, stats } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Hayat Interiors - Where Modern Minimalism Meets Timeless Indian Soul",
  description: "The story, philosophy and values behind Hayat Interiors, Bangalore.",
};

const values = [
  { Icon: Gem, title: "Excellence", text: "Uncompromising standards in design, materials and execution." },
  { Icon: ShieldCheck, title: "Integrity", text: "Honest pricing, clear timelines and no hidden surprises." },
  { Icon: Lightbulb, title: "Innovation", text: "Smart technology and fresh ideas in every project." },
  { Icon: Handshake, title: "Collaboration", text: "Your vision, refined by our expertise — together." },
  { Icon: Heart, title: "Client Satisfaction", text: "We measure success by how you feel at home." },
];

const certs = [
  { title: "Incorporation Certificate", by: "Ministry of Corporate Affairs" },
  { title: "Certified Interior Designer", by: "Institute of Indian Interior Designers" },
  { title: "Sustainable Design Specialist", by: "Indian Green Building Council" },
];

const studio = [
  { title: "Design Studio", image: "/assets/Living.jpg" },
  { title: "Material Library", image: "/home/luxury-styling.jpg" },
  { title: "Carpentry Workshop", image: "/home/kitchen.png" },
  { title: "Client Consultation Room", image: "/home/consultation.png" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="Where Modern Minimalism Meets Timeless Indian Soul"
        subtitle="Craftsmanship and design that honour both contemporary living and Indian heritage."
        image="/about-hero.png"
      />

      <section className="container-x grid items-center gap-12 py-20 md:py-28 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading eyebrow="Hayat" title={<>Life in <em className="text-brand">every</em> space.</>} />
          <div className="mt-6 space-y-4 leading-relaxed text-muted" data-aos="fade-up">
            <p>
              Founded in 2025 by designers with over a decade of experience, Hayat Interiors blends contemporary minimalism with a
              culturally rooted sensibility.
            </p>
            <p>
              We deliver end to end — from the first sketch to the final cushion — so every home is considered, cohesive and built to last.
              We don&apos;t just design how homes look; we design how life feels inside them.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} data-aos="fade-up">
                <p className="font-serif text-3xl text-brand"><Counter value={s.value} suffix={s.suffix} /></p>
                <p className="mt-1 text-xs text-slate">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]" data-aos="fade-left">
          <Image src="/about-rightside.jpg" alt="Hayat Interiors design studio" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </section>

      {/* Principles */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Our Philosophy" title="Design Principles That Guide Us" />
          <div className="mt-14 grid gap-px overflow-hidden rounded-[2rem] bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((p, i) => (
              <div key={p.title} className="group bg-white p-8 transition hover:bg-brand md:p-10" data-aos="fade-up" data-aos-delay={(i % 3) * 80}>
                <span className="font-serif text-4xl text-brand/25 transition group-hover:text-white/30">0{i + 1}</span>
                <h3 className="mt-4 font-serif text-2xl transition group-hover:text-white">{p.title}</h3>
                <p className="mt-2 text-muted transition group-hover:text-white/75">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="container-x py-20 md:py-28">
        <SectionHeading eyebrow="Our Values" title="What we stand for." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {values.map(({ Icon, title, text }, i) => (
            <div key={title} className="rounded-3xl bg-sand p-6" data-aos="fade-up" data-aos-delay={i * 70}>
              <span className="grid h-12 w-12 place-items-center rounded-full bg-brand text-white"><Icon className="h-5 w-5" /></span>
              <h3 className="mt-5 font-medium">{title}</h3>
              <p className="mt-1 text-sm text-muted">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {certs.map((c, i) => (
            <div key={c.title} className="flex items-center gap-4 rounded-3xl border border-line p-6" data-aos="fade-up" data-aos-delay={i * 80}>
              <Award className="h-10 w-10 shrink-0 text-brand" />
              <div>
                <p className="font-medium">{c.title}</p>
                <p className="text-sm text-slate">{c.by}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Studio */}
      <section className="bg-charcoal py-20 md:py-28">
        <div className="container-x">
          <SectionHeading dark eyebrow="Behind The Scenes" title="Our Studio Spaces" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {studio.map((s, i) => (
              <div key={s.title} className="group relative aspect-[3/4] overflow-hidden rounded-3xl" data-aos="fade-up" data-aos-delay={i * 80}>
                <Image src={s.image} alt={s.title} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition duration-1000 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <p className="absolute bottom-5 left-5 font-serif text-xl text-white">{s.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand title="Ready to Create Your Dream Home?" />
      <AOSInit />
    </>
  );
}

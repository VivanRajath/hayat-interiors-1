import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import HeroSlider from "@/components/HeroSlider";
import VideoReel from "@/components/VideoReel";
import Counter from "@/components/Counter";
import Testimonials from "@/components/Testimonials";
import BrandMarquee from "@/components/BrandMarquee";
import SectionHeading from "@/components/SectionHeading";
import CTABand from "@/components/CTABand";
import AOSInit from "@/components/AOSInit";
import { projects, services, stats } from "@/lib/data";

export default function Home() {
  return (
    <>
      <HeroSlider />

      {/* Brand story */}
      <section className="container-x grid items-center gap-12 py-20 md:py-28 lg:grid-cols-2 lg:gap-20">
        <div className="relative" data-aos="fade-right">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
            <Image src="/assets/living-room.jpg" alt="Living room by Hayat Interiors" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute -right-3 -bottom-6 w-40 overflow-hidden rounded-2xl border-8 border-cream sm:w-56 md:-right-8">
            <div className="relative aspect-square">
              <Image src="/assets/dining.jpg" alt="" fill sizes="224px" className="object-cover" />
            </div>
          </div>
        </div>
        <div>
          <SectionHeading
            eyebrow="Our Story"
            title="Purpose built interiors."
            subtitle="Our vision is to deliver well-designed luxury interiors at accessible price points for households across India — without compromising on quality, integrity or value."
          />
          <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-10">
            {stats.map((s, i) => (
              <div key={s.label} data-aos="fade-up" data-aos-delay={i * 80}>
                <p className="font-serif text-4xl text-brand md:text-5xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-1 text-sm text-muted">{s.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3" data-aos="fade-up">
            <Link href="/about-hayat-interiors" className="btn bg-ink text-white hover:bg-brand">
              Our Story <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link href="/design-process" className="btn ring-1 ring-ink/20 hover:bg-ink hover:text-white">
              Our Process
            </Link>
          </div>
        </div>
      </section>

      {/* Videos */}
      <section id="in-motion" className="bg-charcoal py-20 md:py-28">
        <div className="container-x">
          <SectionHeading dark eyebrow="In Motion" title="Watch Our Projects Come to Life" subtitle="Step inside our recently completed homes." />
          <VideoReel />
        </div>
      </section>

      {/* Services bento */}
      <section className="container-x py-20 md:py-28">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="What We Offer" title="Interiors, end to end." />
          <Link href="/services" className="btn shrink-0 self-start ring-1 ring-ink/20 hover:bg-ink hover:text-white md:self-auto" data-aos="fade-up">
            All Services <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-12 grid auto-rows-[260px] gap-4 sm:grid-cols-2 md:auto-rows-[300px] lg:grid-cols-4">
          {services.slice(0, 5).map((s, i) => (
            <Link
              key={s.slug}
              href={`/services#${s.slug}`}
              className={`group relative overflow-hidden rounded-3xl ${i === 0 ? "sm:col-span-2 sm:row-span-2" : ""} ${i === 3 ? "lg:col-span-2" : ""}`}
              data-aos="fade-up"
              data-aos-delay={(i % 4) * 80}
            >
              <Image src={s.image} alt={s.title} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition duration-[1.2s] group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white">
                <div>
                  <p className="text-xs tracking-[0.2em] text-gold uppercase">{s.short}</p>
                  <h3 className={`mt-1 font-serif ${i === 0 ? "text-3xl md:text-4xl" : "text-2xl"}`}>{s.title}</h3>
                </div>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/15 backdrop-blur transition group-hover:bg-brand">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured projects */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Featured Work" title="Recently completed homes." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {projects.slice(0, 3).map((p, i) => (
              <Link key={p.slug} href={`/our-projects/${p.slug}`} className="group" data-aos="fade-up" data-aos-delay={i * 100}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
                  <Image src={p.cover} alt={p.title} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition duration-[1.2s] group-hover:scale-105" />
                </div>
                <p className="mt-4 text-xs tracking-[0.2em] text-brand uppercase">{p.location}</p>
                <h3 className="mt-1 font-serif text-2xl">{p.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
      <BrandMarquee />
      <CTABand title="Book Your Free Consultation" />
      <AOSInit />
    </>
  );
}

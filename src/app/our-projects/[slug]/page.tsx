import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Quote } from "lucide-react";
import PageHero from "@/components/PageHero";
import CTABand from "@/components/CTABand";
import AOSInit from "@/components/AOSInit";
import { projects } from "@/lib/data";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/our-projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: `${p.title} — ${p.location} | Hayat Interiors`, description: p.description } : {};
}

export default function ProjectPage({ params }: PageProps<"/our-projects/[slug]">) {
  // Reading params must sit inside <Suspense> so client navigations get an instant shell.
  return (
    <Suspense fallback={<div className="min-h-[68svh] animate-pulse bg-charcoal md:min-h-[78svh]" />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({ params }: { params: PageProps<"/our-projects/[slug]">["params"] }) {
  const { slug } = await params;
  const idx = projects.findIndex((x) => x.slug === slug);
  if (idx === -1) notFound();
  const p = projects[idx];
  const next = projects[(idx + 1) % projects.length];

  const facts = [
    ["Location", p.location],
    ["Type", p.type],
    ["Style", p.style],
    ["Area", p.area],
    ["Completed", String(p.year)],
  ];

  return (
    <>
      <PageHero eyebrow={`${p.type} · ${p.style}`} title={p.title} subtitle={p.location} image={p.cover} />

      <section className="container-x py-16 md:py-24">
        <Link href="/our-projects" className="inline-flex items-center gap-2 text-sm text-slate hover:text-brand">
          <ArrowLeft className="h-4 w-4" /> All projects
        </Link>

        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7" data-aos="fade-up">
            <h2 className="font-serif text-3xl md:text-4xl">About the project</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">{p.description}</p>
            {p.quote && (
              <figure className="mt-10 rounded-3xl bg-brand p-8 text-white md:p-10">
                <Quote className="h-8 w-8 text-gold" />
                <blockquote className="mt-4 font-serif text-2xl leading-snug">&ldquo;{p.quote.text}&rdquo;</blockquote>
                <figcaption className="mt-4 text-sm text-white/70">— {p.quote.by}</figcaption>
              </figure>
            )}
          </div>
          <dl className="h-fit divide-y divide-line rounded-3xl bg-white p-6 ring-1 ring-line md:p-8 lg:col-span-5" data-aos="fade-left">
            {facts.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-6 py-4 first:pt-0 last:pb-0">
                <dt className="text-sm text-slate">{k}</dt>
                <dd className="text-right font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2">
          {p.gallery.map((src, i) => (
            <div
              key={src}
              className={`relative overflow-hidden rounded-3xl ${i === 0 ? "aspect-[16/9] sm:col-span-2" : "aspect-[4/3]"}`}
              data-aos="fade-up"
              data-aos-delay={(i % 2) * 100}
            >
              <Image src={src} alt={`${p.title} — view ${i + 1}`} fill sizes="(min-width:640px) 50vw, 100vw" className="object-cover transition duration-1000 hover:scale-105" />
            </div>
          ))}
        </div>

        <Link
          href={`/our-projects/${next.slug}`}
          className="group mt-16 flex items-center justify-between gap-6 rounded-3xl border border-line p-6 transition hover:border-brand md:p-8"
        >
          <div>
            <p className="text-xs tracking-[0.25em] text-slate uppercase">Next project</p>
            <p className="mt-1 font-serif text-2xl md:text-3xl">{next.title}</p>
          </div>
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand text-white transition group-hover:rotate-45">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </Link>
      </section>

      <CTABand />
      <AOSInit />
    </>
  );
}

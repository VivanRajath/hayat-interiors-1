import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/data";

export default function CTABand({
  title = "Ready to Transform Your Home?",
  text = "Book a free consultation with our design team and take the first step toward a home that feels truly yours.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="container-x py-20 md:py-28">
      <div
        className="relative overflow-hidden rounded-[2rem] bg-olive px-6 py-16 text-center md:px-16 md:py-24"
        data-aos="zoom-in-up"
      >
        <Image src="/hero2.jpg" alt="" fill sizes="100vw" className="object-cover opacity-25 mix-blend-luminosity" />
        <div className="absolute inset-0 bg-gradient-to-br from-olive/80 via-olive/70 to-charcoal/90" />
        <div className="relative">
          <span className="eyebrow justify-center !text-gold">Let&apos;s talk</span>
          <h2 className="mx-auto mt-4 max-w-3xl font-serif text-3xl text-white sm:text-4xl md:text-6xl">{title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-white/70">{text}</p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/contact#contact-form" className="btn bg-brand text-white hover:bg-brand-dark">
              Book Free Consultation <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn bg-white/10 text-white ring-1 ring-white/25 hover:bg-white hover:text-ink"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

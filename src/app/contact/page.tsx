import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { WhatsApp } from "@/components/Icons";
import AOSInit from "@/components/AOSInit";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Us - Schedule Free Consultation | Hayat Interiors Bangalore",
  description: "Book a free interior design consultation with Hayat Interiors, HBR Layout, Bangalore.",
};

const cards = [
  { Icon: Phone, label: "Call us", value: site.phone, href: site.phoneHref },
  { Icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { Icon: MapPin, label: "Visit the studio", value: site.address, href: site.mapsUrl },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Let's Create Your Dream Home Together"
        subtitle="Begin your journey to a beautifully designed space — your first consultation is on us."
        image="/our-story-image.png"
      />

      <section id="contact-form" className="container-x grid scroll-mt-28 gap-10 py-20 md:py-28 lg:grid-cols-12 lg:gap-14">
        <div className="space-y-4 lg:col-span-5" data-aos="fade-right">
          {cards.map(({ Icon, label, value, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group flex gap-5 rounded-3xl bg-white p-6 ring-1 ring-line transition hover:ring-brand"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-white">
                <Icon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs tracking-[0.2em] text-slate uppercase">{label}</span>
                <span className="mt-1 block font-medium break-words">{value}</span>
              </span>
            </a>
          ))}

          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-5 rounded-3xl bg-brand p-6 text-white transition hover:bg-brand-dark"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white/15">
              <WhatsApp className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-xs tracking-[0.2em] text-white/70 uppercase">Fastest response</span>
              <span className="mt-1 block font-medium">Chat with us on WhatsApp</span>
            </span>
          </a>

          <div className="flex items-center gap-3 px-2 pt-2 text-sm text-slate">
            <Clock className="h-4 w-4" /> Consultations by appointment — in studio, on site or online.
          </div>
        </div>

        <div className="lg:col-span-7" data-aos="fade-left">
          <ContactForm />
        </div>
      </section>

      <section className="container-x pb-20 md:pb-28">
        <div className="overflow-hidden rounded-[2rem] ring-1 ring-line" data-aos="fade-up">
          <iframe
            title="Hayat Interiors location"
            src="https://www.google.com/maps?q=Telecom+Layout+HBR+Layout+Bangalore+560043&output=embed"
            className="h-[360px] w-full grayscale-[40%] md:h-[440px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
      <AOSInit />
    </>
  );
}

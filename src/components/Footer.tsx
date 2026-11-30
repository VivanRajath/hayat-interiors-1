import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { nav, services, site } from "@/lib/data";
import { Facebook, Instagram, Linkedin, Youtube } from "./Icons";

const socials = [
  { href: site.socials.instagram, Icon: Instagram, label: "Instagram" },
  { href: site.socials.facebook, Icon: Facebook, label: "Facebook" },
  { href: site.socials.linkedin, Icon: Linkedin, label: "LinkedIn" },
  { href: site.socials.youtube, Icon: Youtube, label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-charcoal text-white/70">
      <div className="container-x pt-20 pb-10">
        <div className="grid gap-12 border-b border-white/10 pb-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="inline-block rounded-2xl bg-white px-5 py-3"><Image src="/logo.avif" alt="Hayat Interiors" width={384} height={81} className="h-10 w-auto" /></div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed">
              Well-designed luxury interiors at accessible price points — where modern minimalism meets timeless Indian soul.
            </p>
            <div className="mt-8 flex gap-3">
              {socials.map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-white/15 transition hover:bg-brand hover:text-white hover:ring-brand"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="mb-5 text-xs font-semibold tracking-[0.25em] text-gold uppercase">Explore</h4>
            <ul className="space-y-3 text-sm">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="transition hover:text-white">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="mb-5 text-xs font-semibold tracking-[0.25em] text-gold uppercase">Services</h4>
            <ul className="space-y-3 text-sm">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link href={`/services#${s.slug}`} className="transition hover:text-white">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="mb-5 text-xs font-semibold tracking-[0.25em] text-gold uppercase">Studio</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  {site.address}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="h-4 w-4 shrink-0 text-brand" />
                <a href={site.phoneHref} className="hover:text-white">
                  {site.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="h-4 w-4 shrink-0 text-brand" />
                <a href={`mailto:${site.email}`} className="hover:text-white">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pointer-events-none py-6 text-center font-serif text-[22vw] leading-none text-white/[0.04] select-none md:text-[13vw]">
          Hayat
        </div>

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-white/40 md:flex-row">
          <p>© Hayat Interiors. All rights reserved.</p>
          <Link href="/contact#contact-form" className="inline-flex items-center gap-1 hover:text-white">
            Start your project <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}

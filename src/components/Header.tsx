"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { nav, site } from "@/lib/data";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the drawer whenever the route changes.
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  const [hidden, setHidden] = useState(false);

  // Hide the navbar while scrolling down, reveal it as soon as the user scrolls up.
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const delta = y - lastY;
      setScrolled(y > 40);
      if (y < 120) setHidden(false); // always visible near the top
      else if (delta > 6) setHidden(true); // scrolling down
      else if (delta < -6) setHidden(false); // scrolling up
      if (Math.abs(delta) > 6) lastY = y;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navHidden = hidden && !open;

  // Lets other sticky elements (e.g. the services quick-links bar) follow the navbar.
  useEffect(() => {
    document.documentElement.toggleAttribute("data-nav-hidden", navHidden);
  }, [navHidden]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out ${scrolled ? "py-2" : "py-3 md:py-5"} ${
          navHidden ? "pointer-events-none -translate-y-full opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
        <div className="container-x">
          <div
            className={`flex items-center justify-between rounded-full py-2 pr-2 pl-5 ring-1 backdrop-blur-xl transition-all duration-500 md:pl-6 ${
              scrolled
                ? "bg-white shadow-xl shadow-brand/10 ring-brand/10"
                : "bg-white shadow-lg shadow-black/10 ring-white/40"
            }`}
          >
            <Link href="/" className="relative z-10 shrink-0" aria-label="Hayat Interiors home">
              <Image
                src="/logo.avif"
                alt="Hayat Interiors — Designing Your Dream Home"
                width={384}
                height={81}
                loading="eager"
                className="h-9 w-auto md:h-10"
              />
            </Link>

            <nav className="hidden items-center gap-0.5 lg:flex">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3.5 py-2 text-[0.85rem] font-medium transition-colors xl:px-4 ${
                    isActive(item.href) ? "bg-brand/10 text-brand" : "text-slate hover:text-brand"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <Link
                href="/contact#contact-form"
                className="btn hidden bg-brand !px-5 !py-2.5 text-white hover:bg-brand-dark sm:inline-flex"
              >
                Book Consultation <ArrowUpRight className="h-4 w-4" />
              </Link>
              <button
                onClick={() => setOpen(true)}
                className="grid h-11 w-11 place-items-center rounded-full bg-brand text-white lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-[60] bg-cream text-ink transition-all duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="container-x flex h-full flex-col overflow-y-auto py-4">
          <div className="flex items-center justify-between">
            <Image src="/logo.avif" alt="Hayat Interiors" width={384} height={81} className="h-9 w-auto" />
            <button
              onClick={() => setOpen(false)}
              className="grid h-11 w-11 place-items-center rounded-full bg-brand text-white"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="mt-10 flex flex-col">
            {nav.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: open ? `${100 + i * 60}ms` : "0ms" }}
                className={`flex items-center justify-between border-b border-line py-4 font-serif text-3xl transition-all duration-500 ${
                  open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                } ${isActive(item.href) ? "text-brand" : "text-ink"}`}
              >
                {item.label}
                <ArrowUpRight className="h-5 w-5 text-slate" />
              </Link>
            ))}
          </nav>
          <div className="mt-auto space-y-3 pt-10">
            <Link href="/contact#contact-form" onClick={() => setOpen(false)} className="btn w-full bg-brand text-white">
              Book Free Consultation
            </Link>
            <a href={site.phoneHref} className="btn w-full text-brand ring-1 ring-brand/30">
              <Phone className="h-4 w-4" /> {site.phone}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

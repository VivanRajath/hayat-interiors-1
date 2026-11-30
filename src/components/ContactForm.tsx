"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { services, site } from "@/lib/data";

const budgets = ["Under ₹5 Lakh", "₹5 – 15 Lakh", "₹15 – 30 Lakh", "₹30 – 60 Lakh", "₹60 Lakh+"];

const field =
  "w-full rounded-2xl border border-line bg-cream/60 px-5 py-4 text-ink placeholder:text-muted/70 outline-none transition focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10";

/**
 * There is no backend yet, so submitting opens WhatsApp with the enquiry
 * pre-filled. Swap `onSubmit` for an API route / form service when ready.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const msg = [
      "Hi Hayat Interiors, I'd like to book a consultation.",
      `Name: ${d.get("name")}`,
      `Phone: ${d.get("phone")}`,
      d.get("email") && `Email: ${d.get("email")}`,
      `Service: ${d.get("service")}`,
      `Budget: ${d.get("budget")}`,
      d.get("location") && `Location: ${d.get("location")}`,
      d.get("message") && `Details: ${d.get("message")}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(`https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center rounded-[2rem] bg-white p-10 text-center shadow-xl shadow-ink/5 md:p-16">
        <CheckCircle2 className="h-14 w-14 text-brand" />
        <h3 className="mt-6 font-serif text-3xl">Thank you!</h3>
        <p className="mt-3 max-w-sm text-muted">
          Your enquiry is ready in WhatsApp — just hit send and our design team will get back to you shortly.
        </p>
        <button onClick={() => setSent(false)} className="btn mt-8 ring-1 ring-ink/20 hover:bg-ink hover:text-white">
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-[2rem] bg-white p-6 shadow-xl shadow-ink/5 sm:p-8 md:p-12">
      <h3 className="font-serif text-3xl md:text-4xl">Start Your Project</h3>
      <p className="mt-2 text-muted">Tell us a little about your home. We usually reply within a few hours.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <label className="sm:col-span-1">
          <span className="sr-only">Full name</span>
          <input name="name" required placeholder="Full name *" className={field} autoComplete="name" />
        </label>
        <label>
          <span className="sr-only">Phone</span>
          <input
            name="phone"
            required
            type="tel"
            placeholder="Phone number *"
            className={field}
            autoComplete="tel"
            pattern="[0-9+\s\-]{8,}"
          />
        </label>
        <label className="sm:col-span-2">
          <span className="sr-only">Email</span>
          <input name="email" type="email" placeholder="Email address" className={field} autoComplete="email" />
        </label>
        <label>
          <span className="sr-only">Service</span>
          <select name="service" required defaultValue="" className={field}>
            <option value="" disabled>
              Service required *
            </option>
            {services.map((s) => (
              <option key={s.slug}>{s.title}</option>
            ))}
          </select>
        </label>
        <label>
          <span className="sr-only">Budget</span>
          <select name="budget" required defaultValue="" className={field}>
            <option value="" disabled>
              Budget range *
            </option>
            {budgets.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </label>
        <label className="sm:col-span-2">
          <span className="sr-only">Property location</span>
          <input name="location" placeholder="Property location (e.g. Whitefield, Bangalore)" className={field} />
        </label>
        <label className="sm:col-span-2">
          <span className="sr-only">Project details</span>
          <textarea name="message" rows={4} placeholder="Tell us about your space…" className={`${field} resize-none`} />
        </label>
      </div>

      <button type="submit" className="btn mt-6 w-full bg-brand text-white hover:bg-brand-dark sm:w-auto">
        Book Free Consultation <ArrowUpRight className="h-4 w-4" />
      </button>
    </form>
  );
}

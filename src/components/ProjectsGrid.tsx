"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { projects } from "@/lib/data";

const filters = ["All", "Apartment", "Villa"] as const;

export default function ProjectsGrid() {
  const [f, setF] = useState<(typeof filters)[number]>("All");
  const list = f === "All" ? projects : projects.filter((p) => p.type === f);

  return (
    <>
      <div className="no-scrollbar flex gap-2 overflow-x-auto" data-aos="fade-up">
        {filters.map((x) => (
          <button
            key={x}
            onClick={() => setF(x)}
            className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition ${
              f === x ? "bg-ink text-white" : "bg-white text-ink ring-1 ring-line hover:ring-ink"
            }`}
          >
            {x === "All" ? "All Projects" : `${x}s`}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {list.map((p, i) => (
          <Link
            key={p.slug}
            href={`/our-projects/${p.slug}`}
            className="group block"
            data-aos="fade-up"
            data-aos-delay={(i % 3) * 100}
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-sand">
              <Image
                src={p.cover}
                alt={p.title}
                fill
                sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                className="object-cover transition duration-[1.2s] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-70 transition group-hover:opacity-90" />
              <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium backdrop-blur">
                {p.type} · {p.area}
              </span>
              <span className="absolute top-4 right-4 grid h-11 w-11 translate-y-2 place-items-center rounded-full bg-brand text-white opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <ArrowUpRight className="h-5 w-5" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="flex items-center gap-1.5 text-xs text-white/75">
                  <MapPin className="h-3.5 w-3.5" /> {p.location}
                </p>
                <h3 className="mt-2 font-serif text-2xl">{p.title}</h3>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

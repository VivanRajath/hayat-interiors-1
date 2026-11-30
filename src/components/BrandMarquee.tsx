import Image from "next/image";
import { brands } from "@/lib/data";

export default function BrandMarquee() {
  const row = [...brands, ...brands];
  return (
    <section className="border-y border-line bg-white py-14 md:py-16">
      <p className="text-center text-xs font-semibold tracking-[0.3em] text-muted uppercase" data-aos="fade-up">
        Our Trusted Partners
      </p>
      <div className="relative mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max animate-marquee items-center gap-14 hover:[animation-play-state:paused] md:gap-20">
          {row.map((b, i) => (
            <div key={i} className="relative h-10 w-28 shrink-0 md:h-12 md:w-36" aria-hidden={i >= brands.length}>
              <Image
                src={b.logo}
                alt={b.name}
                fill
                sizes="144px"
                className="object-contain opacity-60 grayscale transition duration-500 hover:opacity-100 hover:grayscale-0"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

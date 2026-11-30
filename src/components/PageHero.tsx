import Image from "next/image";

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative flex min-h-[68svh] items-end overflow-hidden bg-charcoal pt-32 pb-14 md:min-h-[78svh] md:pb-24">
      <Image src={image} alt="" fill preload sizes="100vw" className="animate-kenburns object-cover opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-charcoal/30" />
      <div className="container-x relative">
        <span className="eyebrow !text-gold" data-aos="fade-up">
          {eyebrow}
        </span>
        <h1
          className="mt-5 max-w-4xl font-serif text-4xl leading-[1.05] text-white sm:text-5xl md:text-7xl"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {title}
        </h1>
        {subtitle && (
          <p className="mt-6 max-w-2xl text-base text-white/70 md:text-lg" data-aos="fade-up" data-aos-delay="200">
            {subtitle}
          </p>
        )}
        {children && (
          <div className="mt-9" data-aos="fade-up" data-aos-delay="300">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}

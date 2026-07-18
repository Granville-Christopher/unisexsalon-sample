import Image from "next/image";
import salonConfig from "@/data/salonConfig";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Hero() {
  const { name, tagline, hero } = salonConfig;

  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden">
      <Image
        src={hero.image}
        alt={hero.imageAlt}
        fill
        priority
        sizes="100vw"
        className="animate-ken-burns object-cover object-center"
      />

      <div
        className="absolute inset-0 bg-gradient-to-b from-foreground/50 via-foreground/35 to-foreground/70"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(12,16,20,0.45)_100%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-5 pt-24 pb-20 text-center sm:px-8">
        <div className="mx-auto w-full max-w-5xl">
          <p className="animate-hero-in font-display text-[clamp(3.5rem,12vw,8.5rem)] font-bold leading-[0.9] tracking-[-0.04em] text-white">
            {name}
          </p>

          <div
            className="animate-hero-line mx-auto mt-7 h-px w-16 bg-white/70 sm:mt-8 sm:w-24"
            aria-hidden="true"
          />

          <h1 className="animate-hero-in-delay mx-auto mt-7 max-w-lg text-[1.05rem] font-light leading-relaxed tracking-wide text-white/88 sm:mt-8 sm:text-xl">
            {tagline}
          </h1>

          <div className="animate-hero-in-delay mt-10 flex justify-center sm:mt-12">
            <WhatsAppButton label={hero.ctaLabel} variant="light" />
          </div>
        </div>

        <div
          className="animate-scroll-cue absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
          aria-hidden="true"
        >
          <span className="text-[0.6rem] font-medium uppercase tracking-[0.24em] text-white/55">
            Scroll
          </span>
          <span className="h-8 w-px bg-white/40" />
        </div>
      </div>
    </section>
  );
}

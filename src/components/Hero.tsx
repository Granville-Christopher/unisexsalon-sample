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
        className="absolute inset-0 bg-gradient-to-b from-foreground/55 via-foreground/40 to-foreground/65"
        aria-hidden="true"
      />

      <div className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-4 pt-20 pb-16 text-center sm:px-6 lg:px-8">
        <div className="animate-hero-in mx-auto w-full max-w-4xl">
          <p className="font-display text-5xl font-bold leading-none tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
            {name}
          </p>
          <div
            className="animate-hero-line mx-auto mt-6 h-px w-24 bg-primary sm:w-32"
            aria-hidden="true"
          />
          <h1 className="mx-auto mt-6 max-w-md text-base font-light leading-relaxed text-white/90 sm:text-lg md:text-xl">
            {tagline}
          </h1>
          <div className="mt-10 flex justify-center">
            <WhatsAppButton
              label={hero.ctaLabel}
              className="min-w-[11rem] rounded-none bg-primary text-white hover:bg-primary-dark"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

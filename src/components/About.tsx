import salonConfig from "@/data/salonConfig";
import FadeIn from "@/components/FadeIn";

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 relative overflow-hidden px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div
        className="pointer-events-none absolute -left-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-secondary blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-end lg:gap-16">
        <FadeIn>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-primary">
            Unisex studio
          </p>
          <h2 className="font-display mt-4 text-4xl font-bold leading-none tracking-tight text-foreground sm:text-5xl md:text-6xl">
            About
          </h2>
        </FadeIn>

        <FadeIn delay={100}>
          <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {salonConfig.about}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

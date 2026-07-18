import salonConfig from "@/data/salonConfig";
import FadeIn from "@/components/FadeIn";

export default function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-20 bg-foreground px-4 py-20 text-background sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-primary">
            For everyone
          </p>
          <h2 className="font-display mt-4 text-4xl font-bold leading-none tracking-tight text-white sm:text-5xl md:text-6xl">
            Services
          </h2>
          <p className="mt-4 max-w-md text-sm text-white/60 sm:text-base">
            One menu. No gendered sections. Message us to lock a time.
          </p>
        </FadeIn>

        <ul className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2">
          {salonConfig.services.map((service, i) => {
            const index = String(i + 1).padStart(2, "0");
            return (
              <li key={service.name}>
                <FadeIn delay={i * 70}>
                  <div className="flex gap-5">
                    <span
                      className="font-display text-2xl font-bold leading-none text-primary/80 sm:text-3xl"
                      aria-hidden="true"
                    >
                      {index}
                    </span>
                    <div className="min-w-0 flex-1 border-t border-white/15 pt-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h3 className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                          {service.name}
                        </h3>
                        <p className="text-sm font-medium tracking-wide text-primary">
                          {service.price}
                        </p>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-white/55 sm:text-base">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

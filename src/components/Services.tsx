import salonConfig from "@/data/salonConfig";
import FadeIn from "@/components/FadeIn";

export default function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-24 bg-foreground px-5 py-24 text-background sm:px-8 sm:py-32 lg:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-primary">
                Menu
              </p>
              <h2 className="font-display mt-5 text-5xl font-bold leading-[0.95] tracking-[-0.03em] text-white sm:text-6xl md:text-7xl">
                Services
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-white/50 md:text-right">
              Long, short, color, and style — one clear menu for every client.
            </p>
          </div>
        </FadeIn>

        <ul className="mt-16 border-t border-white/12">
          {salonConfig.services.map((service, i) => {
            const index = String(i + 1).padStart(2, "0");
            return (
              <li key={service.name} className="border-b border-white/12">
                <FadeIn delay={i * 50}>
                  <div className="group grid gap-4 py-8 transition-colors duration-300 sm:grid-cols-[4rem_1fr_auto] sm:items-baseline sm:gap-8 sm:py-9">
                    <span
                      className="font-display text-sm font-semibold tracking-[0.12em] text-primary/90"
                      aria-hidden="true"
                    >
                      {index}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-white transition-colors duration-300 group-hover:text-white sm:text-[1.65rem]">
                        {service.name}
                      </h3>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/48 sm:text-[0.95rem]">
                        {service.description}
                      </p>
                    </div>
                    <p className="text-sm font-medium tracking-[0.06em] text-primary sm:text-right">
                      {service.price}
                    </p>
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

import salonConfig from "@/data/salonConfig";
import FadeIn from "@/components/FadeIn";

export default function HoursLocation() {
  const { hours, location } = salonConfig;

  return (
    <section
      id="hours"
      className="scroll-mt-20 bg-secondary/70 px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-primary">
            Visit
          </p>
          <h2 className="font-display mt-4 text-4xl font-bold leading-none tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Hours & Location
          </h2>
          <p className="mt-4 max-w-md text-muted">
            Open chairs for walk-ins when we can — booking ahead is best.
          </p>
        </FadeIn>

        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <FadeIn>
            <h3 className="font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              Business hours
            </h3>
            <dl className="mt-6 space-y-0">
              {hours.map((row) => (
                <div
                  key={row.day}
                  className="flex items-baseline justify-between gap-4 border-b border-foreground/10 py-3.5 text-sm sm:text-base"
                >
                  <dt className="font-medium uppercase tracking-[0.08em] text-foreground">
                    {row.day}
                  </dt>
                  <dd className="text-right text-muted">{row.hours}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-10">
              <h3 className="font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                Address
              </h3>
              <address className="mt-3 not-italic leading-relaxed text-muted">
                <p>{location.addressLine1}</p>
                <p>{location.addressLine2}</p>
              </address>
            </div>
          </FadeIn>

          <FadeIn delay={120}>
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-foreground/5 lg:aspect-auto lg:min-h-[24rem]">
              <iframe
                title={`Map showing ${salonConfig.name}`}
                src={location.mapEmbedUrl}
                className="absolute inset-0 h-full w-full border-0 grayscale-[30%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

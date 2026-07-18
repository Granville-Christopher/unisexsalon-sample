import salonConfig from "@/data/salonConfig";
import FadeIn from "@/components/FadeIn";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Contact() {
  const { email } = salonConfig.contact;

  return (
    <section
      id="contact"
      className="scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-end">
          <FadeIn>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-primary">
              Book
            </p>
            <h2 className="font-display mt-4 text-4xl font-bold leading-none tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Contact
            </h2>
            <p className="mt-4 max-w-md text-muted">
              WhatsApp is the fastest way to book any cut — we reply during open hours.
            </p>
          </FadeIn>

          <FadeIn delay={100}>
            <div className="flex flex-col gap-6 lg:items-end">
              <WhatsAppButton
                label="Book on WhatsApp"
                className="w-full rounded-none sm:w-auto"
              />
              <div className="lg:text-right">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
                  Email
                </p>
                <a
                  href={`mailto:${email}`}
                  className="mt-2 inline-block text-base text-foreground underline-offset-4 transition-colors hover:text-primary hover:underline sm:text-lg"
                >
                  {email}
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import salonConfig from "@/data/salonConfig";
import FadeIn from "@/components/FadeIn";

export default function Gallery() {
  const images = salonConfig.gallery;

  return (
    <section
      id="gallery"
      className="scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-primary">
            Work
          </p>
          <h2 className="font-display mt-4 text-4xl font-bold leading-none tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Gallery
          </h2>
          <p className="mt-4 max-w-md text-muted">
            Fades, cuts, and finish — for every client we seat.
          </p>
        </FadeIn>

        {/* Asymmetric editorial grid — first image dominates */}
        <div className="mt-12 grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-4 md:gap-3">
          {images[0] ? (
            <FadeIn className="relative col-span-2 row-span-2 aspect-[4/5] overflow-hidden md:aspect-auto md:min-h-[28rem]">
              <Image
                src={images[0].src}
                alt={images[0].alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
            </FadeIn>
          ) : null}

          {images.slice(1).map((image, i) => (
            <FadeIn
              key={image.src}
              delay={(i % 3) * 70}
              className="relative aspect-[4/5] overflow-hidden"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

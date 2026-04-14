import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="relative isolate min-h-screen overflow-hidden">
      <Image
        src="/images/hero-pic.jpg"
        alt="Bel-Air Residences aerial community view"
        fill
        priority
        className="object-cover"
      />

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,14,10,0.5)_0%,rgba(7,14,10,0.42)_30%,rgba(7,14,10,0.6)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(4,8,6,0.16)_45%,rgba(4,8,6,0.42)_100%)]" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 pb-10 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-36">
        <div className="max-w-4xl">
          <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.34em] text-white/80 backdrop-blur-md">
            Bel-Air Residences
          </span>

          <h1 className="mt-6 max-w-3xl font-display text-5xl leading-[0.92] text-white sm:text-6xl lg:text-7xl">
            Success begins with the right location and a home built for modern family living.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-white/78 sm:text-lg">
            Discover a premium residential community in Lipa City where elegant homes, accessible
            surroundings, and a refined neighborhood atmosphere come together in one address.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="#house-models"
              className="inline-flex items-center justify-center rounded-full bg-[var(--color-sand-300)] px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-forest-950)] shadow-[0_18px_40px_rgba(0,0,0,0.2)] transition hover:-translate-y-0.5 hover:bg-[var(--color-sand-200)]"
            >
              Explore Homes
            </a>
            <a
              href="#site-location"
              className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md transition hover:bg-white/18"
            >
              View Location
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

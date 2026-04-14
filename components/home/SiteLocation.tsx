import Image from "next/image";

export default function SiteLocation() {
  return (
    <section
      id="site-location"
      className="relative overflow-hidden bg-[linear-gradient(180deg,_#fcfaf6_0%,_#f4eee3_52%,_#fcfaf7_100%)] px-6 py-20 sm:px-8 lg:px-10 lg:py-32"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(215,200,168,0.18),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(92,122,95,0.08),_transparent_26%)]" />

      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:items-center lg:gap-20">
        <div className="max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[var(--color-forest-600)]">
            Site location
          </p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-[var(--color-forest-950)] sm:text-5xl">
            Right where accessibility and everyday convenience come together.
          </h2>
          <p className="mt-5 text-base leading-8 text-neutral-600">
            Bel-Air Residences enjoys a location that keeps homeowners close to city essentials
            while preserving the calm and comfort expected from a residential community.
          </p>
        </div>

        <div className="overflow-hidden rounded-[2.2rem] bg-white/92 p-3 shadow-[0_30px_70px_rgba(15,23,18,0.08)] ring-1 ring-[var(--color-forest-900)]/8 backdrop-blur-sm sm:p-5">
          <div className="relative overflow-hidden rounded-[1.7rem] bg-[var(--color-cream-200)]">
            <Image
              src="/images/site-map.png"
              alt="Bel-Air Residences site map"
              width={1200}
              height={900}
              className="h-[420px] w-full object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(248,244,235,0.04)_0%,rgba(22,50,37,0.16)_100%)]" />
            <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-[rgba(22,50,37,0.82)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white shadow-[0_12px_30px_rgba(0,0,0,0.18)] backdrop-blur-md">
              Bel-Air Residences
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

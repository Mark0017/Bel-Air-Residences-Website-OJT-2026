import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getHouseModelBySlug, houseModels } from "@/components/home/data";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return houseModels.map((model) => ({
    slug: model.slug,
  }));
}

export default async function ModelShowcasePage({ params }: PageProps) {
  const { slug } = await params;
  const model = getHouseModelBySlug(slug);

  if (!model) {
    notFound();
  }

  const statusClasses =
    model.status === "Available"
      ? "bg-[#dff2e2] text-[#1d5a2a]"
      : model.status === "Few Units"
        ? "bg-[#f5e7c8] text-[#8b5b14]"
        : "bg-[#efe7e5] text-[#8a2f23]";

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,_#fbf8f2_0%,_#f4eee2_54%,_#fbf8f2_100%)] text-[var(--color-forest-900)]">
      <section className="relative overflow-hidden px-6 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(215,200,168,0.18),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(92,122,95,0.08),_transparent_26%)]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[1.8rem] border border-[var(--color-forest-900)]/8 bg-white/88 px-5 py-4 shadow-[0_18px_45px_rgba(15,23,18,0.06)] backdrop-blur-sm sm:px-6">
            <Link
              href="/#house-models"
              className="inline-flex items-center rounded-full border border-[var(--color-forest-900)]/10 px-4 py-2 text-sm font-semibold text-[var(--color-forest-900)] transition hover:bg-[var(--color-cream-100)]"
            >
              Back to House Models
            </Link>

            <Link
              href="/#contact"
              className="inline-flex items-center rounded-full bg-[var(--color-forest-900)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--color-forest-800)]"
            >
              Inquire About {model.title}
            </Link>
          </div>

          <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
            <div className="relative overflow-hidden rounded-[2.3rem] bg-white shadow-[0_30px_80px_rgba(15,23,18,0.1)] ring-1 ring-[var(--color-forest-900)]/8">
              <div className="relative h-[360px] sm:h-[460px] lg:h-[560px]">
                <Image
                  src={model.image}
                  alt={model.title}
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_38%,rgba(10,18,14,0.35)_100%)]" />
                <div className="absolute left-5 top-5 rounded-full border border-white/25 bg-white/12 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white backdrop-blur-md">
                  Bel-Air Residences
                </div>
                <div
                  className={`absolute right-5 top-5 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] shadow-[0_12px_30px_rgba(0,0,0,0.18)] ${statusClasses}`}
                >
                  {model.status}
                </div>
              </div>
            </div>

            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[var(--color-forest-600)]">
                Model showcase
              </p>
              <h1 className="mt-3 font-display text-5xl leading-[0.96] text-[var(--color-forest-950)] sm:text-6xl">
                {model.title}
              </h1>
              <p className="mt-5 text-xl leading-8 text-[var(--color-forest-800)]">{model.intro}</p>
              <p className="mt-5 text-base leading-8 text-neutral-600">{model.overview}</p>

              <div className="mt-8 flex flex-wrap gap-2">
                {model.details.map((detail) => (
                  <span
                    key={detail}
                    className="rounded-full border border-[var(--color-forest-900)]/10 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-forest-700)]"
                  >
                    {detail}
                  </span>
                ))}
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {model.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-[1.6rem] bg-white px-5 py-5 shadow-[0_18px_45px_rgba(15,23,18,0.05)] ring-1 ring-[var(--color-forest-900)]/8"
                  >
                    <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-forest-600)]">
                      {spec.label}
                    </p>
                    <p className="mt-3 text-lg font-semibold text-[var(--color-forest-900)]">
                      {spec.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
            <div className="rounded-[2rem] bg-[var(--color-forest-900)] px-6 py-8 text-white shadow-[0_24px_60px_rgba(15,23,18,0.14)] sm:px-8">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--color-sand-300)]">
                Why choose {model.title}
              </p>
              <p className="mt-5 text-base leading-8 text-white/78">
                This model is designed to support comfortable family routines, a more refined home
                presentation, and a residential lifestyle that feels both modern and welcoming.
              </p>
            </div>

            <div className="rounded-[2rem] bg-white px-6 py-8 shadow-[0_24px_60px_rgba(15,23,18,0.06)] ring-1 ring-[var(--color-forest-900)]/8 sm:px-8">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--color-forest-600)]">
                Design highlights
              </p>
              <div className="mt-6 grid gap-5 sm:grid-cols-3">
                {model.highlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="rounded-[1.5rem] bg-[var(--color-cream-100)] px-5 py-5 ring-1 ring-[var(--color-forest-900)]/6"
                  >
                    <p className="text-sm leading-7 text-[var(--color-forest-800)]">{highlight}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Floor Plan */}
          <div className="mt-16 rounded-[2rem] bg-white px-6 py-10 shadow-[0_24px_60px_rgba(15,23,18,0.06)] ring-1 ring-[var(--color-forest-900)]/8 sm:px-10 sm:py-12">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[var(--color-forest-600)]">
              Floor Plan
            </p>
            <h2 className="mt-2 font-display text-3xl text-[var(--color-forest-950)] sm:text-4xl">
              {model.title} Layout
            </h2>

            <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
              <div className="relative overflow-hidden rounded-[1.6rem] bg-[var(--color-cream-100)] ring-1 ring-[var(--color-forest-900)]/8">
                <Image
                  src={model.floorPlan.image}
                  alt={`${model.title} floor plan`}
                  width={900}
                  height={700}
                  className="h-auto w-full object-contain"
                />
              </div>

              <div className="flex flex-col gap-8">
                {model.floorPlan.floors.map((floor) => (
                  <div key={floor.level}>
                    <div className="flex items-center gap-3">
                      <span className="rounded-full bg-[var(--color-forest-900)] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-white">
                        {floor.level}
                      </span>
                      <div className="h-px flex-1 bg-[var(--color-forest-900)]/10" />
                    </div>
                    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                      {floor.rooms.map((room) => (
                        <li
                          key={room}
                          className="flex items-center gap-3 rounded-[1rem] bg-[var(--color-cream-100)] px-4 py-3 ring-1 ring-[var(--color-forest-900)]/8"
                        >
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-forest-600)]" />
                          <span className="text-sm font-medium text-[var(--color-forest-800)]">{room}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

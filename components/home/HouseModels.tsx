import Image from "next/image";
import Link from "next/link";
import { houseModels } from "./data";

export default function HouseModels() {
  return (
    <section id="house-models" className="px-6 py-20 sm:px-8 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[var(--color-forest-600)]">
            House models
          </p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-[var(--color-forest-950)] sm:text-5xl">
            Find the home model that fits your family&apos;s lifestyle.
          </h2>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-6">
          {houseModels.map((model, index) => {
            const colClass =
              index < 3
                ? "col-span-6 lg:col-span-2"
                : index === 3
                  ? "col-span-6 lg:col-start-2 lg:col-span-2"
                  : "col-span-6 lg:col-start-4 lg:col-span-2";

            return (
              <article
                key={model.title}
                className={`group flex h-full flex-col overflow-hidden rounded-[2rem] border border-[var(--color-forest-900)]/8 bg-white shadow-[0_26px_70px_rgba(15,23,18,0.08)] ${colClass}`}
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={model.image}
                    alt={model.title}
                    width={800}
                    height={560}
                    className="h-72 w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgba(10,18,14,0.45)_100%)]" />
                  <div className="absolute bottom-4 left-4 rounded-full border border-white/25 bg-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white backdrop-blur-md">
                    Signature model
                  </div>
                  <div
                    className={`absolute right-4 top-4 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] shadow-[0_12px_30px_rgba(0,0,0,0.18)] ${
                      model.status === "Available"
                        ? "bg-[#dff2e2] text-[#1d5a2a]"
                        : model.status === "Few Units"
                          ? "bg-[#f5e7c8] text-[#8b5b14]"
                          : "bg-[#efe7e5] text-[#8a2f23]"
                    }`}
                  >
                    {model.status}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-3xl text-[var(--color-forest-950)]">
                      {model.title}
                    </h3>
                    <span className="rounded-full bg-[var(--color-cream-200)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-forest-700)]">
                      Featured
                    </span>
                  </div>

                  <p className="mt-4 min-h-[112px] text-sm leading-7 text-neutral-600">
                    {model.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {model.details.map((detail) => (
                      <span
                        key={detail}
                        className="rounded-full border border-[var(--color-forest-900)]/10 px-3 py-2 text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-forest-700)]"
                      >
                        {detail}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/models/${model.slug}`}
                    className="mt-8 inline-flex w-fit items-center rounded-full bg-[var(--color-forest-900)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-forest-800)]"
                  >
                    {model.ctaLabel}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

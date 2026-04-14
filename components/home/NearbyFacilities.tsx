"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { nearbyFacilities } from "./data";

export default function NearbyFacilities() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % nearbyFacilities.length);
    }, 3600);

    return () => window.clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setActiveIndex((current) => (current - 1 + nearbyFacilities.length) % nearbyFacilities.length);
  };

  const nextSlide = () => {
    setActiveIndex((current) => (current + 1) % nearbyFacilities.length);
  };

  return (
    <section
      id="nearby-facilities"
      className="relative overflow-hidden bg-[linear-gradient(180deg,_#ffffff_0%,_#f9f5ec_54%,_#ffffff_100%)] px-6 py-20 sm:px-8 lg:px-10 lg:py-32"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(215,200,168,0.18),_transparent_22%),radial-gradient(circle_at_bottom_left,_rgba(92,122,95,0.08),_transparent_26%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[var(--color-forest-600)]">
            Nearby facilities
          </p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-[var(--color-forest-950)] sm:text-5xl">
            Essential destinations nearby, so daily life stays smooth and well connected.
          </h2>
        </div>

        <div className="mt-12 overflow-hidden rounded-[2.2rem] bg-white shadow-[0_28px_70px_rgba(15,23,18,0.08)] ring-1 ring-[var(--color-forest-900)]/8">
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {nearbyFacilities.map((facility) => (
              <article
                key={facility.title}
                className="grid min-w-full items-center gap-0 lg:grid-cols-[0.95fr_1.05fr]"
              >
                <div className="relative h-[320px] sm:h-[390px] lg:h-[500px]">
                  <Image
                    src={facility.image}
                    alt={facility.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_30%,rgba(10,18,14,0.18)_100%)]" />
                </div>

                <div className="flex h-full flex-col justify-center px-6 py-8 sm:px-10 lg:px-14">
                  <span className="inline-flex w-fit rounded-full bg-[var(--color-cream-200)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-forest-700)]">
                    {facility.category}
                  </span>
                  <h3 className="mt-5 font-display text-4xl leading-tight text-[var(--color-forest-950)] sm:text-5xl">
                    {facility.title}
                  </h3>
                  <p className="mt-5 max-w-xl text-base leading-8 text-neutral-600 sm:text-lg">
                    {facility.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            {nearbyFacilities.map((facility, index) => (
              <button
                key={facility.title}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`h-2.5 rounded-full transition-all ${
                  activeIndex === index
                    ? "w-8 bg-[var(--color-forest-700)]"
                    : "w-2.5 bg-[var(--color-forest-900)]/20 hover:bg-[var(--color-forest-900)]/35"
                }`}
                aria-label={`View ${facility.title}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prevSlide}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-forest-900)]/10 bg-white text-[var(--color-forest-900)] transition hover:bg-[var(--color-cream-100)]"
              aria-label="Previous facility"
            >
              &lt;
            </button>
            <button
              type="button"
              onClick={nextSlide}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-forest-900)]/10 bg-white text-[var(--color-forest-900)] transition hover:bg-[var(--color-cream-100)]"
              aria-label="Next facility"
            >
              &gt;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

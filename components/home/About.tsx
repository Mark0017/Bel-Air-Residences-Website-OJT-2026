"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { aboutReasons, aboutSlides } from "./data";

export default function About() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % aboutSlides.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[linear-gradient(180deg,_#fcfaf6_0%,_#f6f2ea_52%,_#fcfaf7_100%)] px-6 py-20 sm:px-8 lg:px-10 lg:py-32"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(215,200,168,0.18),_transparent_24%),radial-gradient(circle_at_left_center,_rgba(92,122,95,0.08),_transparent_26%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-24">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--color-sand-300)]">
              What is Bel-Air Residences?
            </p>
            <div className="mt-6 space-y-6 text-[17px] leading-8 text-neutral-700">
              <p>
                Bel-Air Residences in Lipa, Batangas is a residential house-and-lot community
                designed for families who want a more relaxed, private, and well-connected place to
                live. It combines modern neighborhood planning with the convenience of a highly
                accessible location.
              </p>
              <p>
                Developed by Convergence Realty and Development Corporation, the project reflects a
                more thoughtful approach to suburban living, bringing together comfort, security,
                and long-term value in one residential address.
              </p>
              <p>
                Bel-Air Residences offers amenities such as a clubhouse, swimming pool, basketball
                court, landscaped open areas, and shared spaces that support recreation and
                community life.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center lg:justify-end">
            <div className="rounded-[2.25rem] bg-[linear-gradient(180deg,_rgba(255,255,255,0.85)_0%,_rgba(240,245,238,0.95)_100%)] px-8 py-10 shadow-[0_25px_60px_rgba(15,23,18,0.08)] ring-1 ring-[var(--color-forest-900)]/6 sm:px-10">
              <Image
                src="/images/logo.png"
                alt="Bel-Air Residences logo"
                width={360}
                height={360}
                className="mx-auto h-auto w-full max-w-[250px] object-contain sm:max-w-[310px]"
              />
            </div>
          </div>
        </div>

        <div className="mt-20 border-t border-[var(--color-forest-900)]/10 pt-20 lg:mt-24 lg:pt-24">
          <div className="grid items-start gap-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-24">
          <div>
            <div className="overflow-hidden rounded-[2rem] bg-white shadow-[0_24px_70px_rgba(15,23,18,0.08)] ring-1 ring-[var(--color-forest-900)]/8">
              <div className="relative aspect-[4/3]">
                {aboutSlides.map((slide, index) => (
                  <Image
                    key={slide.image}
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    className={`object-cover transition-opacity duration-700 ${
                      activeSlide === index ? "opacity-100" : "opacity-0"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-center gap-2">
              {aboutSlides.map((slide, index) => (
                <button
                  key={slide.image}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  className={`h-2 rounded-full transition-all ${
                    activeSlide === index
                      ? "w-7 bg-[var(--color-forest-700)]"
                      : "w-2 bg-[var(--color-forest-900)]/22 hover:bg-[var(--color-forest-900)]/35"
                  }`}
                  aria-label={`View about slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--color-sand-300)]">
              Why Bel-Air Residences?
            </p>
            <div className="mt-6 space-y-5">
              {aboutReasons.map((reason) => (
                <div key={reason.title}>
                  <h3 className="text-[22px] font-semibold text-[var(--color-forest-900)]">
                    {reason.title}
                  </h3>
                  <p className="mt-1 text-[16px] leading-8 text-neutral-600">
                    {reason.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}

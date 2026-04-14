"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { modelDropdownLinks, navigationLinks } from "./data";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isModelsOpen, setIsModelsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const closeMenu = () => {
    setIsOpen(false);
    setIsModelsOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[var(--color-forest-900)]/8 bg-white/95 shadow-sm backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex h-[80px] items-center justify-between">
          <a href="#about" className="flex items-center gap-3" onClick={closeMenu}>
            <Image
              src="/images/logo.png"
              alt="Bel-Air Residences logo"
              width={42}
              height={42}
              className="h-10 w-10 object-contain"
            />

            <div className="flex flex-col leading-[0.95]">
              <span
                className={`font-display text-[28px] transition-all duration-300 sm:text-[24px] ${
                  scrolled
                    ? "text-[var(--color-forest-900)]"
                    : "text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]"
                }`}
              >
                Bel-Air
              </span>

              <span
                className={`mt-1 text-[9px] font-semibold uppercase tracking-[0.18em] transition-all duration-300 sm:text-[8px] ${
                  scrolled
                    ? "text-[var(--color-forest-700)]"
                    : "text-white/75 drop-shadow-[0_1px_8px_rgba(0,0,0,0.28)]"
                }`}
              >
                Residences
              </span>
            </div>
          </a>

          <div className="hidden items-center gap-10 md:flex">
            {navigationLinks.slice(0, 2).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`group relative text-[17px] font-medium transition-colors duration-300 ${
                  scrolled
                    ? "text-black/75 hover:text-[var(--color-forest-800)]"
                    : "text-white/90 hover:text-white"
                }`}
              >
                {link.label}
                <span
                  className={`absolute left-0 top-full mt-1 h-[2px] w-0 rounded-full transition-all duration-300 group-hover:w-full ${
                    scrolled ? "bg-[var(--color-forest-700)]" : "bg-[var(--color-sand-300)]"
                  }`}
                />
              </a>
            ))}

            <div className="group relative">
              <button
                type="button"
                className={`group relative flex items-center gap-2 text-[17px] font-medium transition-colors duration-300 ${
                  scrolled
                    ? "text-black/75 hover:text-[var(--color-forest-800)]"
                    : "text-white/90 hover:text-white"
                }`}
              >
                House Models
                <span className="text-xs">v</span>
                <span
                  className={`absolute left-0 top-full mt-1 h-[2px] w-0 rounded-full transition-all duration-300 group-hover:w-full ${
                    scrolled ? "bg-[var(--color-forest-700)]" : "bg-[var(--color-sand-300)]"
                  }`}
                />
              </button>

              <div
                className={`invisible absolute left-1/2 top-full z-50 mt-4 w-56 -translate-x-1/2 rounded-[1.5rem] border px-3 py-3 opacity-0 shadow-[0_24px_60px_rgba(15,23,18,0.12)] transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 ${
                  scrolled
                    ? "border-[var(--color-forest-900)]/8 bg-white"
                    : "border-white/10 bg-[rgba(19,39,28,0.96)] backdrop-blur-md"
                }`}
              >
                {modelDropdownLinks.map((model) => (
                  <Link
                    key={model.href}
                    href={model.href}
                    className={`block rounded-xl px-4 py-3 text-sm font-medium transition ${
                      scrolled
                        ? "text-[var(--color-forest-800)] hover:bg-[var(--color-cream-100)]"
                        : "text-white/88 hover:bg-white/8 hover:text-white"
                    }`}
                  >
                    {model.label}
                  </Link>
                ))}
              </div>
            </div>

            {navigationLinks.slice(2).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`group relative text-[17px] font-medium transition-colors duration-300 ${
                  scrolled
                    ? "text-black/75 hover:text-[var(--color-forest-800)]"
                    : "text-white/90 hover:text-white"
                }`}
              >
                {link.label}
                <span
                  className={`absolute left-0 top-full mt-1 h-[2px] w-0 rounded-full transition-all duration-300 group-hover:w-full ${
                    scrolled ? "bg-[var(--color-forest-700)]" : "bg-[var(--color-sand-300)]"
                  }`}
                />
              </a>
            ))}

            <a
              href="#contact"
              className={`rounded-xl px-7 py-2 text-[16px] font-semibold transition-all duration-300 ${
                scrolled
                  ? "bg-[var(--color-forest-800)] text-white hover:bg-[var(--color-forest-900)]"
                  : "border border-white/40 bg-[var(--color-sand-300)] text-[var(--color-forest-950)] hover:bg-[var(--color-sand-200)]"
              }`}
            >
              Inquire Now
            </a>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((value) => !value)}
            className={`rounded-md p-2 transition-colors duration-300 md:hidden ${
              scrolled
                ? "text-[var(--color-forest-800)] hover:bg-black/5"
                : "text-white hover:bg-white/10"
            }`}
            aria-label="Toggle Menu"
          >
            {isOpen ? (
              "X"
            ) : (
              <span className="block space-y-1">
                <span className="block h-0.5 w-5 rounded-full bg-current" />
                <span className="block h-0.5 w-5 rounded-full bg-current" />
                <span className="block h-0.5 w-5 rounded-full bg-current" />
              </span>
            )}
          </button>
        </div>

        {isOpen ? (
          <div
            className={`mb-3 rounded-2xl p-4 shadow-lg backdrop-blur-md md:hidden ${
              scrolled
                ? "border border-black/10 bg-white"
                : "border border-white/10 bg-[rgba(19,39,28,0.94)]"
            }`}
          >
            <div className="flex flex-col gap-2">
              {navigationLinks.slice(0, 2).map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={`rounded-md px-4 py-3 text-sm font-medium transition ${
                    scrolled
                      ? "text-black/80 hover:bg-black/5 hover:text-[var(--color-forest-800)]"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {link.label}
                </a>
              ))}

              <div className="rounded-md">
                <button
                  type="button"
                  onClick={() => setIsModelsOpen((value) => !value)}
                  className={`flex w-full items-center justify-between rounded-md px-4 py-3 text-sm font-medium transition ${
                    scrolled
                      ? "text-black/80 hover:bg-black/5 hover:text-[var(--color-forest-800)]"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span>House Models</span>
                  <span className="text-xs">{isModelsOpen ? "^" : "v"}</span>
                </button>

                {isModelsOpen ? (
                  <div className="mt-2 grid gap-1 pl-3">
                    {modelDropdownLinks.map((model) => (
                      <Link
                        key={model.href}
                        href={model.href}
                        onClick={closeMenu}
                        className={`rounded-xl px-4 py-3 text-sm transition ${
                          scrolled
                            ? "text-black/75 hover:bg-black/5 hover:text-[var(--color-forest-800)]"
                            : "text-white/75 hover:bg-white/8 hover:text-white"
                        }`}
                      >
                        {model.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>

              {navigationLinks.slice(2).map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={`rounded-md px-4 py-3 text-sm font-medium transition ${
                    scrolled
                      ? "text-black/80 hover:bg-black/5 hover:text-[var(--color-forest-800)]"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {link.label}
                </a>
              ))}

              <a
                href="#contact"
                onClick={closeMenu}
                className={`mt-2 rounded-xl px-4 py-3 text-center text-sm font-semibold transition ${
                  scrolled
                    ? "bg-[var(--color-forest-800)] text-white hover:bg-[var(--color-forest-900)]"
                    : "bg-[var(--color-sand-300)] text-[var(--color-forest-950)] hover:bg-[var(--color-sand-200)]"
                }`}
              >
                Inquire Now
              </a>
            </div>
          </div>
        ) : null}
      </div>
    </nav>
  );
}

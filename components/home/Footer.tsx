import Image from "next/image";
import { footerLinks } from "./data";

export default function Footer() {
  return (
    <footer className="border-t border-(--color-forest-900)/8 bg-(--color-cream-200) px-6 py-10 sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.1fr_0.9fr_0.9fr]">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-forest-900)]">
              <Image
                src="/images/logo.png"
                alt="Bel-Air Residences logo"
                width={30}
                height={30}
                className="h-7 w-7 object-contain"
              />
            </div>
            <div>
              <p className="font-display text-2xl text-[var(--color-forest-950)]">
                Bel-Air Residences
              </p>
              <p className="text-xs uppercase tracking-[0.28em] text-[var(--color-forest-600)]">
                Modern real estate living
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-7 text-neutral-600">
            A polished real estate landing page built for property presentation, lead generation,
            and stronger first impressions across desktop and mobile.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--color-forest-700)]">
            Quick links
          </p>
          <div className="mt-4 grid gap-3">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-neutral-600 transition hover:text-[var(--color-forest-900)]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--color-forest-700)]">
            Contact
          </p>
          <div className="mt-4 space-y-3 text-sm text-neutral-600">
            <p>Bel-Air Residences, Lipa City, Batangas</p>
            <p>sales@belairresidences.com</p>
            <p>+63 917 123 4567</p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-(--color-forest-900)/8 pt-5 text-sm text-neutral-500">
        (c) 2026 Bel-Air Residences. All rights reserved.
      </div>
    </footer>
  );
}

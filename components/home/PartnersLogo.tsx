import Image from "next/image";
import { partnerLogos } from "./data";

export default function PartnersLogo() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl rounded-[2.25rem] border border-[var(--color-forest-900)]/8 bg-white px-6 py-8 shadow-[0_20px_50px_rgba(15,23,18,0.05)] sm:px-8 lg:px-10">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {partnerLogos.map((partner) => (
            <div
              key={partner.name}
              className="flex min-h-[132px] flex-col items-center justify-center rounded-[1.75rem] border border-[var(--color-forest-900)]/8 bg-[var(--color-cream-100)] px-5 py-6 text-center"
            >
              <Image
                src={partner.logo}
                alt={partner.name}
                width={72}
                height={72}
                className="h-14 w-14 object-contain opacity-85"
              />
              <p className="mt-4 text-sm font-semibold text-[var(--color-forest-800)]">{partner.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

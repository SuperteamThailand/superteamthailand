import Image from "next/image";

import { partners } from "@/lib/site";
import heading from "@/public/images/heading-partners.webp";

export function PartnersSection() {
  return (
    <section
      id="partners"
      aria-labelledby="partners-title"
      className="scroll-mt-10 px-5 pt-[clamp(4rem,15vw,13.5rem)]"
    >
      <h2 id="partners-title" className="flex justify-center">
        <Image
          src={heading}
          alt="Ecosystem partners"
          sizes="(min-width: 1440px) 1043px, 90vw"
          className="h-auto w-[90vw] md:w-[min(72.4vw,1043px)]"
        />
      </h2>
      <ul className="mx-auto mt-10 flex max-w-[1206px] flex-wrap justify-center gap-3 rounded-2xl bg-panel p-3 sm:gap-4 sm:p-5 md:mt-[clamp(2.5rem,7.8vw,7rem)] lg:gap-6 lg:p-[30px]">
        {partners.map((partner) => (
          <li
            key={partner.name}
            className="flex aspect-[211/100] w-[calc((100%-0.75rem)/2)] items-center justify-center rounded-lg border border-card-border bg-card p-3 sm:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-6rem)/5)]"
          >
            <Image
              src={partner.logo}
              alt={partner.name}
              sizes="160px"
              className="h-auto max-h-full w-auto max-w-[80%] object-contain"
              style={{ width: partner.logo.width / 2 }}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

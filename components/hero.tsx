import Image from "next/image";

import { TrackLink } from "@/components/track-link";
import { siteConfig } from "@/lib/site";
import { withUtm } from "@/lib/utils";
import heroBg from "@/public/images/hero-bg.webp";
import headline from "@/public/images/hero-headline.png";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative pt-16 lg:pt-[88px]">
      <div className="relative mt-6 lg:mt-[18px]">
        <div className="relative left-1/2 w-[160%] -translate-x-1/2 sm:w-[125%] lg:w-full">
          <Image
            src={heroBg}
            alt="Collage of Bangkok landmarks: a tuk-tuk, Wat Arun, the BTS Skytrain and the city skyline"
            priority
            sizes="(min-width: 1024px) 100vw, (min-width: 640px) 125vw, 160vw"
            className="h-auto w-full"
          />
        </div>
        <h1 id="hero-title" className="absolute inset-x-0 top-[14.4%] flex justify-center">
          <Image
            src={headline}
            alt="Accelerating Solana in Thailand"
            priority
            sizes="(min-width: 1760px) 1400px, (min-width: 1024px) 80vw, 92vw"
            className="h-auto w-[92%] drop-shadow-[0_4px_31px_#000] lg:w-[min(79.4%,1400px)]"
          />
        </h1>
      </div>

      <div className="mt-10 flex justify-center px-5 lg:mt-[68px]">
        <TrackLink
          href={withUtm(siteConfig.links.community, "hero_cta")}
          event="cta_click"
          eventData={{ location: "hero" }}
          className="inline-flex min-h-14 items-center justify-center rounded-[14px] border-4 border-black bg-cta px-7 text-base font-extrabold tracking-[0.04em] uppercase text-white shadow-[0_0_21.2px_0_#fff] transition-[transform,filter] duration-200 hover:scale-[1.03] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:scale-[0.98] sm:min-h-[72px] sm:rounded-[18px] sm:border-[6px] sm:px-10 sm:text-lg lg:h-[92px] lg:min-w-[329px] lg:rounded-[22px] lg:border-8 lg:text-[22px]"
        >
          Join the community
        </TrackLink>
      </div>
    </section>
  );
}

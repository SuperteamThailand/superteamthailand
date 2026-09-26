import Image from "next/image";

import { LumaEmbed } from "@/components/luma-embed";
import { siteConfig } from "@/lib/site";
import heading from "@/public/images/heading-events.webp";

export function EventsSection() {
  return (
    <section
      id="events"
      aria-labelledby="events-title"
      className="scroll-mt-10 px-5 pt-[clamp(3.5rem,11.5vw,10.4rem)]"
    >
      <h2 id="events-title" className="flex justify-center">
        <Image
          src={heading}
          alt="Join our events"
          sizes="(min-width: 1440px) 989px, 86vw"
          className="h-auto w-[86vw] md:w-[min(68.6vw,989px)]"
        />
      </h2>
      <div className="mx-auto mt-10 max-w-[1084px] md:mt-[clamp(2.5rem,10.4vw,9.4rem)]">
        <LumaEmbed src={siteConfig.lumaEmbedUrl} calendarUrl={siteConfig.lumaCalendarUrl} />
      </div>
    </section>
  );
}

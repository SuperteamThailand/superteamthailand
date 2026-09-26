import Image from "next/image";

import tornPaper from "@/public/images/band-torn-paper.webp";
import flag from "@/public/images/flag-th.png";
import wordmark from "@/public/images/superteam-wordmark.svg";

export function SuperteamBand() {
  return (
    <div aria-hidden className="relative mt-[clamp(4rem,11.9vw,10.7rem)]">
      <div className="relative left-1/2 w-[130%] -translate-x-1/2 md:w-[110.56%]">
        <Image src={tornPaper} alt="" sizes="(min-width: 768px) 111vw, 130vw" className="h-auto w-full" />
      </div>
      <div className="absolute inset-0 flex items-center justify-center gap-[1.6vw] md:gap-[1.22vw]">
        <Image src={wordmark} alt="" className="h-auto w-[66vw] -rotate-[0.34deg] md:w-[61.5vw]" />
        <Image src={flag} alt="" sizes="9vw" className="h-auto w-[9vw] md:w-[7.48vw]" />
      </div>
    </div>
  );
}

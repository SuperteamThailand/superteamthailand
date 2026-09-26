import Image, { type StaticImageData } from "next/image";
import type { CSSProperties } from "react";

import accelerateTitle from "@/public/images/pillar-accelerate-title.webp";
import acceleratePhoto from "@/public/images/pillar-accelerate-photo.webp";
import activateTitle from "@/public/images/pillar-activate-title.webp";
import activatePhoto from "@/public/images/pillar-activate-photo.webp";
import attractTitle from "@/public/images/pillar-attract-title.webp";
import attractPhoto from "@/public/images/pillar-attract-photo.webp";
import cultivateTitle from "@/public/images/pillar-cultivate-title.webp";
import cultivatePhoto from "@/public/images/pillar-cultivate-photo.webp";

type Pillar = {
  title: string;
  body: string;
  titleImage: StaticImageData;
  photo: StaticImageData;
  photoAlt: string;
  photoSide: "left" | "right";
  photoWidth: number;
  bodyMaxWidth: string;
};

const pillars: Pillar[] = [
  {
    title: "Attract",
    body: "Campaigns and onboarding that turn curiosity into contribution.",
    titleImage: attractTitle,
    photo: attractPhoto,
    photoAlt: "Builders co-working in a Thai sala beneath a Solana billboard",
    photoSide: "left",
    photoWidth: 649,
    bodyMaxWidth: "15.4em",
  },
  {
    title: "Accelerate",
    body: "Mentorship and demo nights feeding straight into Colosseum's pipeline.",
    titleImage: accelerateTitle,
    photo: acceleratePhoto,
    photoAlt: "A mentor presenting to founders at a Superteam Thailand demo night",
    photoSide: "right",
    photoWidth: 681,
    bodyMaxWidth: "17.5em",
  },
  {
    title: "Cultivate",
    body: "University partnerships and Thai language technical content.",
    titleImage: cultivateTitle,
    photo: cultivatePhoto,
    photoAlt: "Students coding on Solana at a university partnership signing",
    photoSide: "left",
    photoWidth: 720,
    bodyMaxWidth: "16.9em",
  },
  {
    title: "Activate",
    body: "Founder dinners that put local teams in front of real investors.",
    titleImage: activateTitle,
    photo: activatePhoto,
    photoAlt: "Founders and investors sharing dinner with Wat Arun in the background",
    photoSide: "right",
    photoWidth: 744,
    bodyMaxWidth: "15.8em",
  },
];

export function Pillars() {
  return (
    <section
      id="about"
      aria-label="What Superteam Thailand does"
      className="flex scroll-mt-6 flex-col gap-14 pt-14 md:gap-[clamp(3.5rem,8.3vw,7.5rem)] md:pt-[clamp(3rem,4.4vw,4rem)]"
    >
      {pillars.map((pillar) => (
        <PillarRow key={pillar.title} pillar={pillar} />
      ))}
    </section>
  );
}

function PillarRow({ pillar }: { pillar: Pillar }) {
  const photoLeft = pillar.photoSide === "left";
  const photoStyle = {
    "--photo-vw": `${(pillar.photoWidth / 1440) * 100}vw`,
    "--photo-max": `${pillar.photoWidth * 1.3}px`,
  } as CSSProperties;

  return (
    <article
      className={`flex flex-col gap-8 md:items-center md:gap-6 ${photoLeft ? "md:flex-row-reverse" : "md:flex-row"}`}
    >
      <div
        className={`flex flex-1 flex-col items-start px-5 text-left md:px-0 ${
          photoLeft ? "md:edge-pad-r md:items-end md:text-right" : "md:edge-pad-l"
        }`}
      >
        <h2>
          <Image
            src={pillar.titleImage}
            alt={pillar.title}
            sizes="(min-width: 1440px) 620px, (min-width: 768px) 45vw, 70vw"
            className="h-[clamp(3.5rem,10.14vw,9.125rem)] w-auto"
          />
        </h2>
        <p
          className="mt-3 text-[clamp(1.0625rem,2.4vw,2.15rem)] leading-[1.5] text-ink md:mt-[clamp(0.75rem,1.94vw,1.75rem)]"
          style={{ maxWidth: pillar.bodyMaxWidth }}
        >
          {pillar.body}
        </p>
      </div>

      <div
        style={photoStyle}
        className={`w-[92vw] shrink-0 md:w-[min(var(--photo-vw),var(--photo-max))] ${photoLeft ? "self-start" : "self-end"} md:self-center`}
      >
        <Image
          src={pillar.photo}
          alt={pillar.photoAlt}
          sizes="(min-width: 768px) 52vw, 92vw"
          className="h-auto w-full"
        />
      </div>
    </article>
  );
}

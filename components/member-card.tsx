import Image from "next/image";
import type { CSSProperties } from "react";

import type { Member } from "@/lib/site";
import doodle1 from "@/public/images/member-card/doodle-1.svg";
import doodle2 from "@/public/images/member-card/doodle-2.svg";
import doodle3 from "@/public/images/member-card/doodle-3.svg";
import doodle4 from "@/public/images/member-card/doodle-4.svg";
import doodle5 from "@/public/images/member-card/doodle-5.svg";
import doodlePolygon from "@/public/images/member-card/doodle-polygon.svg";
import flag from "@/public/images/member-card/flag-th.png";
import label from "@/public/images/member-card/label.svg";
import texture from "@/public/images/member-card/texture.jpg";

const CARD_WIDTH = 512;

const cq = (px: number) => `${((px / CARD_WIDTH) * 100).toFixed(3)}cqw`;

const at = (left: number, top: number, width: number, extra?: CSSProperties): CSSProperties => ({
  position: "absolute",
  left: cq(left),
  top: cq(top),
  width: cq(width),
  ...extra,
});

const doodles = [
  { src: doodle1, left: 176.16, top: 248.26, width: 10.19 },
  { src: doodle2, left: 184.8, top: 272.14, width: 12.06 },
  { src: doodle3, left: 247.67, top: 256.59, width: 20.01 },
  { src: doodle4, left: 247.43, top: 252.33, width: 26.4 },
  { src: doodle5, left: 246.81, top: 248.15, width: 30.7 },
];

export function MemberCard({ member }: { member: Member }) {
  return (
    <article
      aria-label={`${member.badge}: ${member.name}`}
      className="@container relative aspect-[512/640] w-full overflow-hidden bg-gradient-to-b from-navy from-[24.038%] to-[#ff0000]"
    >
      <Image
        src={texture}
        alt=""
        sizes="(min-width: 640px) 50vw, 100vw"
        className="h-auto max-w-none opacity-10"
        style={at(-28.92, -63.05, 915.2)}
      />

      <p
        className="font-jersey leading-none whitespace-nowrap text-white uppercase"
        style={at(11.38, -13.75, 500, { fontSize: cq(112.587) })}
      >
        {member.badge}
      </p>

      <Image
        src={member.photo}
        alt={member.name}
        sizes="(min-width: 640px) 560px, 100vw"
        className="h-auto max-w-none"
        style={at(-72.53, 60.21, 572.681)}
      />

      <div
        aria-hidden
        className="drop-shadow-[0_1.9px_0.95px_#000]"
        style={at(268.8, 87.3, 226.06, { height: cq(26.3) })}
      >
        <Image src={label} alt="" className="h-auto" style={at(0, 0.23, 195.15)} />
        <Image src={flag} alt="" sizes="26px" className="h-auto" style={at(200.8, 0, 25.27)} />
      </div>

      {doodles.map((d, i) => (
        <Image key={i} src={d.src} alt="" aria-hidden className="h-auto" style={at(d.left, d.top, d.width)} />
      ))}
      <Image
        src={doodlePolygon}
        alt=""
        aria-hidden
        className="h-auto"
        style={at(250.24, 233.47, 19.82, { transform: "rotate(73.2deg)" })}
      />

      <div
        aria-hidden
        className="bg-gradient-to-b from-transparent to-navy-deep to-[61.058%]"
        style={at(-207.64, 487.35, 895.05, { height: cq(152.65) })}
      />

      <p
        className="absolute inset-x-0 text-center font-jersey leading-none whitespace-nowrap text-white uppercase"
        style={{ top: cq(466.49), fontSize: cq(180.84) }}
      >
        {member.name}
      </p>
    </article>
  );
}

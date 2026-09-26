import Image from "next/image";

import { MemberCard } from "@/components/member-card";
import { members } from "@/lib/site";
import heading from "@/public/images/heading-members.webp";

export function MembersSection() {
  return (
    <section
      id="members"
      aria-labelledby="members-title"
      className="scroll-mt-10 px-5 pt-[clamp(4rem,13.5vw,12.2rem)]"
    >
      <h2 id="members-title" className="flex justify-center">
        <Image
          src={heading}
          alt="Meet our members"
          sizes="(min-width: 1440px) 1158px, 90vw"
          className="h-auto w-[90vw] md:w-[min(80.4vw,1158px)]"
        />
      </h2>
      <ul className="mx-auto mt-10 grid max-w-[400px] grid-cols-1 gap-8 sm:max-w-[1136px] sm:grid-cols-2 md:mt-[clamp(2.5rem,8.5vw,7.6rem)] lg:gap-[112px]">
        {members.map((member) => (
          <li key={member.id}>
            <MemberCard member={member} />
          </li>
        ))}
      </ul>
    </section>
  );
}

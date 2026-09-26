import Image from "next/image";

import map from "@/public/images/thailand-map.svg";

export function ThailandMap() {
  return (
    <div aria-hidden className="flex justify-center px-5 pt-[clamp(4rem,8.5vw,7.6rem)]">
      <Image src={map} alt="" className="h-auto w-[min(861px,80vw)]" />
    </div>
  );
}

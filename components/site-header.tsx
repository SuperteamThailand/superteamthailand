import Image from "next/image";

import { MobileNav } from "@/components/mobile-nav";
import { TrackLink } from "@/components/track-link";
import { navItems, siteConfig } from "@/lib/site";
import { withUtm } from "@/lib/utils";
import logo from "@/public/images/logo-superteam.png";

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="relative mx-auto flex h-16 max-w-page items-center justify-between px-5 lg:h-[88px] lg:pr-16 lg:pl-[47px]">
        <a href="#top" className="relative z-50 -my-3 rounded py-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
          <Image
            src={logo}
            alt={siteConfig.name}
            priority
            sizes="200px"
            className="h-[19px] w-auto lg:h-[23.4px]"
          />
        </a>

        <nav aria-label="Main" className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
          <ul className="flex items-center gap-[34px]">
            {navItems.map((item) => (
              <li key={item.href}>
                <TrackLink
                  href={withUtm(item.href, "header_nav")}
                  event="link_click"
                  eventData={{ label: item.label, location: "header" }}
                  className="text-[15px] leading-6 tracking-[0.53px] uppercase text-white/85 transition-colors hover:text-white focus-visible:text-white"
                >
                  {item.label}
                </TrackLink>
              </li>
            ))}
          </ul>
        </nav>

        <TrackLink
          href={withUtm(siteConfig.links.community, "header_cta")}
          event="cta_click"
          eventData={{ location: "header" }}
          className="hidden items-center gap-[11px] text-[15px] leading-6 tracking-[0.53px] uppercase text-white/85 transition-colors hover:text-white lg:inline-flex"
        >
          <span
            aria-hidden
            className="size-4 rounded-full bg-[linear-gradient(135deg,#665dcd_0%,#5fa4e6_44.76%,#d2ab67_100%)]"
          />
          Get in touch
        </TrackLink>

        <MobileNav items={navItems} ctaHref={siteConfig.links.community} />
      </div>
    </header>
  );
}

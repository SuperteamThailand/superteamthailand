import Image from "next/image";

import { FacebookIcon, InstagramIcon, LinkedInIcon, TelegramIcon, XIcon } from "@/components/icons";
import { SignupForm } from "@/components/signup-form";
import { TrackLink } from "@/components/track-link";
import { footerColumns, siteConfig, socialLinks, type SocialNetwork } from "@/lib/site";
import { isExternal } from "@/lib/utils";
import footerBg from "@/public/images/footer-bg-placeholder.jpg";
import wordmark from "@/public/images/footer-wordmark.png";
import logo from "@/public/images/logo-superteam.png";

const backgroundIsPlaceholder = true;

const socialIcons: Record<SocialNetwork, typeof XIcon> = {
  x: XIcon,
  telegram: TelegramIcon,
  instagram: InstagramIcon,
  linkedin: LinkedInIcon,
  facebook: FacebookIcon,
};

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="px-3 pt-[clamp(4rem,8.5vw,7.7rem)] sm:px-6 lg:px-10">
      <div id="signup" className="relative isolate mx-auto max-w-[1362px] scroll-mt-6 overflow-hidden rounded-2xl">
        <Image
          src={footerBg}
          alt=""
          fill
          sizes="100vw"
          className={`-z-20 object-cover ${backgroundIsPlaceholder ? "scale-110 blur-xl" : ""}`}
        />
        <div aria-hidden className="bg-halftone absolute inset-0 -z-10 bg-black/55" />

        <div className="flex flex-col px-6 pt-12 pb-8 sm:px-10 lg:min-h-[746px] lg:px-20 lg:pt-[70px] lg:pb-9">
          <div className="max-w-[320px]">
            <Image src={logo} alt={siteConfig.name} sizes="260px" className="h-[26px] w-auto lg:h-[30px]" />
            <p className="mt-5 text-base leading-[1.45] text-white">{siteConfig.tagline}</p>
            <p className="mt-7 text-base text-white">Follow us on</p>
            <ul className="mt-2 -ml-2.5 flex gap-2">
              {socialLinks.map(({ network, label, href }) => {
                const Icon = socialIcons[network];
                return (
                  <li key={network}>
                    <TrackLink
                      href={href}
                      event="social_click"
                      eventData={{ network }}
                      aria-label={`Superteam Thailand on ${label}`}
                      className="grid size-11 place-items-center rounded-lg text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <Icon className="size-[22px]" />
                    </TrackLink>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-14 flex flex-col items-center text-center lg:mt-[60px]">
            <h2 className="font-display text-[clamp(1.375rem,2vw,1.78rem)] leading-tight text-white">
              Sign up for our community updates
            </h2>
            <div className="mt-6 flex w-full justify-center">
              <SignupForm />
            </div>
          </div>

          <nav aria-label="Footer" className="mt-10 flex flex-col gap-10 sm:flex-row sm:justify-between lg:mt-12">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h3 className="font-display text-xs tracking-[0.12em] text-white/60 uppercase">{column.title}</h3>
                <ul
                  className="mt-4 grid grid-flow-col justify-start gap-x-6 gap-y-1 whitespace-nowrap sm:gap-x-14 lg:gap-x-[70px]"
                  style={{ gridTemplateRows: `repeat(${Math.ceil(column.links.length / 2)}, auto)` }}
                >
                  {column.links.map((link) => {
                    const external = isExternal(link.href);
                    return (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          target={external ? "_blank" : undefined}
                          rel={external ? "noopener noreferrer" : undefined}
                          className="inline-block py-1.5 text-sm text-white/90 transition-colors hover:text-white"
                        >
                          {link.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>

          <div className="mt-10 flex flex-col gap-3 text-[13px] text-white/90 sm:flex-row sm:items-center sm:justify-between lg:mt-auto lg:pt-12">
            <p>
              © {year} {siteConfig.name}. All rights reserved.
            </p>
            <p className="text-white/60">
              Part of the global{" "}
              <a
                href="https://superteam.fun"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/85 underline-offset-4 hover:underline"
              >
                Superteam
              </a>{" "}
              network · Powered by{" "}
              <a
                href="https://solana.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/85 underline-offset-4 hover:underline"
              >
                Solana
              </a>
            </p>
          </div>
        </div>
      </div>

      <Image
        src={wordmark}
        alt=""
        aria-hidden
        sizes="(min-width: 1440px) 1362px, 100vw"
        className="mx-auto mt-8 h-auto w-full max-w-[1362px] lg:mt-10"
      />
    </footer>
  );
}

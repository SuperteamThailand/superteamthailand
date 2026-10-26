import type { StaticImageData } from "next/image";

import emeka from "@/public/images/member-card/emeka.webp";
import airfoil from "@/public/images/partners/airfoil.png";
import birdeye from "@/public/images/partners/birdeye.png";
import elfa from "@/public/images/partners/elfa.png";
import getblock from "@/public/images/partners/getblock.png";
import impossible from "@/public/images/partners/impossible.png";
import jupiter from "@/public/images/partners/jupiter.png";
import kast from "@/public/images/partners/kast.png";
import kyzzen from "@/public/images/partners/kyzzen.png";
import magicblock from "@/public/images/partners/magicblock.png";
import meteora from "@/public/images/partners/meteora.png";
import monkedao from "@/public/images/partners/monkedao.png";
import nansen from "@/public/images/partners/nansen.png";
import nomadz from "@/public/images/partners/nomadz.png";
import partnerPlaceholder from "@/public/images/partners/partner-placeholder.png";
import pudgyPenguins from "@/public/images/partners/pudgy-penguins.png";
import sanctum from "@/public/images/partners/sanctum.png";
import scalingxLabs from "@/public/images/partners/scalingx-labs.png";
import sns from "@/public/images/partners/sns.png";
import solanaFoundation from "@/public/images/partners/solana-foundation.png";
import solanaSpaces from "@/public/images/partners/solana-spaces.png";
import superscrypt from "@/public/images/partners/superscrypt.png";

function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const url = explicit || (vercel ? `https://${vercel}` : "http://localhost:3000");
  return (/^https?:\/\//.test(url) ? url : `https://${url}`).replace(/\/+$/, "");
}

export const siteConfig = {
  name: "Superteam Thailand",
  shortName: "Superteam TH",
  title: "Superteam Thailand | Accelerating Solana in Thailand",
  description:
    "Superteam Thailand is the home for Solana builders, founders and creatives in Thailand. Campaigns, mentorship, university partnerships and founder dinners that grow the local ecosystem.",
  tagline: "Let's build the next generation of the internet together on Solana.",
  url: resolveSiteUrl(),
  lumaEmbedUrl: "https://luma.com/embed/calendar/cal-NxFMLrqEhuz2jjS/events",
  lumaCalendarUrl: "https://luma.com/superteamth",
  links: {
    community: "https://linktr.ee/Superteam_TH",
    telegram: "https://tr.ee/Vk6zlM8jls",
    x: "https://x.com/SuperteamTH",
    instagram: "https://www.instagram.com/superteam_th",
    linkedin: "https://linkedin.com/company/SuperteamTH",
    facebook: "https://www.facebook.com/SuperteamTH/",
  },
  twitterHandle: "@SuperteamTH",
} as const;

export type NavItem = { label: string; href: string };

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Events", href: siteConfig.lumaCalendarUrl },
  // Hidden for MVP until content is ready
  // { label: "Members", href: "#members" },
  // { label: "Partners", href: "#partners" },
];

export const socialLinks = [
  { network: "x", label: "X", href: siteConfig.links.x },
  { network: "telegram", label: "Telegram", href: siteConfig.links.telegram },
  { network: "instagram", label: "Instagram", href: siteConfig.links.instagram },
  { network: "linkedin", label: "LinkedIn", href: siteConfig.links.linkedin },
  { network: "facebook", label: "Facebook", href: siteConfig.links.facebook },
] as const;

export type SocialNetwork = (typeof socialLinks)[number]["network"];

export const footerColumns: { title: string; links: NavItem[] }[] = [
  { title: "Navigation", links: navItems },
  {
    title: "Resources",
    links: [
      { label: "Superteam Talent", href: "https://talent.superteam.fun/" },
      { label: "Superteam Earn", href: "https://superteam.fun/earn/s/superteamth" },
    ],
  },
];

export type Member = { id: string; name: string; badge: string; photo: StaticImageData };

export const members: Member[] = [
  { id: "emeka-1", name: "Emeka", badge: "New member", photo: emeka },
  { id: "emeka-2", name: "Emeka", badge: "New member", photo: emeka },
];

export type Partner = { name: string; logo: StaticImageData };

export const partners: Partner[] = [
  { name: "Solana Foundation", logo: solanaFoundation },
  { name: "Superscrypt", logo: superscrypt },
  { name: "MonkeDAO", logo: monkedao },
  { name: "Kyzzen", logo: kyzzen },
  { name: "GetBlock", logo: getblock },
  { name: "Meteora", logo: meteora },
  { name: "Impossible", logo: impossible },
  { name: "ELFA", logo: elfa },
  { name: "Sanctum", logo: sanctum },
  { name: "Ecosystem partner", logo: partnerPlaceholder },
  { name: "MagicBlock", logo: magicblock },
  { name: "Solana Spaces", logo: solanaSpaces },
  { name: "Jupiter", logo: jupiter },
  { name: "SNS", logo: sns },
  { name: "KAST", logo: kast },
  { name: "Nomadz", logo: nomadz },
  { name: "Airfoil", logo: airfoil },
  { name: "Nansen", logo: nansen },
  { name: "ScalingX Labs", logo: scalingxLabs },
  { name: "Pudgy Penguins", logo: pudgyPenguins },
  { name: "Birdeye", logo: birdeye },
];

export const isExternal = (href: string) => /^https?:\/\//.test(href);

// Tags outbound links so Luma, Linktree and Earn can attribute visits to this site.
export function withUtm(href: string, content: string) {
  if (!isExternal(href)) return href;
  const url = new URL(href);
  url.searchParams.set("utm_source", "superteamth_site");
  url.searchParams.set("utm_medium", "website");
  url.searchParams.set("utm_content", content);
  return url.toString();
}

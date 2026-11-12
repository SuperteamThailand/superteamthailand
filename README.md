This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Measurement

**North-star metric:** new people per month who attend their first Superteam Thailand event or submit their first Superteam Earn bounty.

Attendance and bounties happen on Luma and Earn, so the site measures the steps leading there and tags every outbound link for attribution.

### Events (Vercel → Analytics → Events, requires Vercel Pro)

| Event | Properties | Fired by |
|---|---|---|
| `cta_click` | `location`: `header`, `hero`, `mobile_menu` | "Get in touch" / "Join the community" buttons (Linktree) |
| `link_click` | `label` (`Events`, `About`, `Superteam Earn`, `Superteam Talent`), `location`: `header`, `mobile_menu`, `footer`, `events_section` | Nav, footer and Luma links |
| `social_click` | `network` | Footer social icons |
| `newsletter_submit` | — | Successful footer signup |

### UTM tags

Outbound links get `utm_source=superteamth_site`, `utm_medium=website` and `utm_content=<location>` (e.g. `hero_cta`, `footer`) via `withUtm()` in `lib/utils.ts`. Filter Luma guests and Earn traffic by `utm_source=superteamth_site` to count people the site brought in. Linktree doesn't forward UTMs to its destinations, so use Linktree's own click stats for that hop.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

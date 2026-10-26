import { EventsSection } from "@/components/events-section";
import { Hero } from "@/components/hero";
// import { MembersSection } from "@/components/members-section";
// import { PartnersSection } from "@/components/partners-section";
import { Pillars } from "@/components/pillars";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SuperteamBand } from "@/components/superteam-band";
// import { ThailandMap } from "@/components/thailand-map";

export default function Home() {
  return (
    <div id="top" className="bg-page-gradient relative overflow-x-clip">
      <SiteHeader />
      <main>
        <Hero />
        <Pillars />
        <SuperteamBand />
        <EventsSection />
        {/* Hidden for MVP until content is ready */}
        {/* <MembersSection /> */}
        {/* <PartnersSection /> */}
        {/* <ThailandMap /> */}
      </main>
      <SiteFooter />
    </div>
  );
}

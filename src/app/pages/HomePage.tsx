import { Hero } from "../components/Hero";
import { BrowseByTrade } from "../components/BrowseByTrade";
import { TopRatedPros } from "../components/TopRatedPros";
import { HowItWorks } from "../components/HowItWorks";
import { PostJobSpotlight } from "../components/PostJobSpotlight";
import { Reviews } from "../components/Reviews";
import { BecomeProBanner } from "../components/BecomeProBanner";

export function HomePage() {
  return (
    <main>
      <Hero />
      <div style={{ background: "#faf8f4" }}>
        <BrowseByTrade />
        <TopRatedPros />
      </div>
      <HowItWorks />
      <PostJobSpotlight />
      <div style={{ background: "#faf8f4" }}>
        <Reviews />
        <BecomeProBanner />
      </div>
    </main>
  );
}

import HeroSection from "../components/HeroSection/HeroSection";
import Hero from "../components/Home/Hero/Hero";
import FeaturedCollections from "../components/Home/FeaturedCollections/FeaturedCollections";
import ProductShowcase from "../components/Home/ProductShowcase/ProductShowcase";
import EditorialSection from "../components/Home/EditorialSection/EditorialSection";
import StoryBanner from "../components/StoryBanner/StoryBanner";
import BrandStory from "../components/BrandStory/BrandStory";
import WatchShowcase from "../components/WatchShowcase/WatchShowcase";
import Cta from "../components/Home/CTA/Cta";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <Hero />
      <FeaturedCollections />
      <StoryBanner />
      <BrandStory />
      <WatchShowcase />
      <ProductShowcase />
      <EditorialSection />
      <Cta />
    </div>
  );
}
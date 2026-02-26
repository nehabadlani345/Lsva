"use client";

import HeroSection from "../components/HeroSection";
import PhilosophyFloating from "../components/PhilosophyMorphSection";
import FeaturedProjectsSlider from "../components/FeaturedProjectsSlider";
import VisionSection from "../components/VisionSection";
import NewsletterSection from "../components/NewsletterSection";

interface Props {
  projects: any[];
  newsletters: any[];
}

export default function HomeClient({ projects, newsletters }: Props) {
  return (
    <main className="pt-14">
      <HeroSection />
      <PhilosophyFloating />
      <FeaturedProjectsSlider projects={projects} />
      <VisionSection />
      <NewsletterSection newsletters={newsletters} />
    </main>
  );
}
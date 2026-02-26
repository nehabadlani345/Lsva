import StoryHero from "./StoryHero";
import StorySection from "./StorySection";
import StickyGallery from "./StickyGallery";

export default function AboutPage() {
  return (
    <div className="w-full bg-[#F5F1E8] text-[#722f37] min-h-screen">
      <StoryHero />

      <StorySection
        image="https://images.unsplash.com/photo-1615529182904-14819c35db37?q=80&w=2000&auto=format&fit=crop"
        title="A Philosophy of Timelessness"
        text="We believe that true luxury is not about excess, but about the absence of specific details. It is the feeling of calm that washes over you when you enter a space that has been designed with intention."
      />

      <StickyGallery />

      <StorySection
        reversed
        image="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop"
        title="Sustainable Innovation"
        text="Our commitment to the environment is woven into the fabric of our design process. We utilize sustainable materials and energy-efficient systems to create homes that are as kind to the planet as they are to their inhabitants."
      />
    </div>
  );
}
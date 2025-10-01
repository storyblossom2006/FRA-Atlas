import { Header } from "@/components/layout/header";
import { HeroSection } from "@/components/sections/hero";
import { StatsSection } from "@/components/sections/stats";
import { ProblemSolutionSection } from "@/components/sections/problem-solution";
import { HowItWorksSection } from "@/components/sections/how-it-works";
import { FeaturesSection } from "@/components/sections/features";
import { GISPreviewSection } from "@/components/sections/gis-preview";
import { ImpactSection } from "@/components/sections/impact";
import { Footer } from "@/components/sections/footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <StatsSection />
        <ProblemSolutionSection />
        <HowItWorksSection />
        <FeaturesSection />
        <GISPreviewSection />
        <ImpactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;

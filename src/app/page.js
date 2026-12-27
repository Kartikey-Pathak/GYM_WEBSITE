import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ManifestoAndVideoSection from "@/components/ManifestoAndVideoSection";
import FloorZonesSection from "@/components/FloorZonesSection";
import ProgramsSection from "@/components/ProgramsSection";
import SplitPlannerSection from "@/components/SplitPlannerSection";
import CoachesAndReviewsSection from "@/components/CoachesAndReviewsSection";
import FaqAndCtaSection from "@/components/FaqAndCtaSection";
import TrialModal from "@/components/TrialModal";

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <ScrollProgressBar />
      <CustomCursor />
      <Navbar />
      <main className="relative overflow-x-hidden">
        <HeroSection />
        <ManifestoAndVideoSection />
        <FloorZonesSection />
        <ProgramsSection />
        <SplitPlannerSection />
        <CoachesAndReviewsSection />
        <FaqAndCtaSection />
      </main>
      <TrialModal />
    </SmoothScrollProvider>
  );
}

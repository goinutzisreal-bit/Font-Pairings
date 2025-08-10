import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import ControlsSection from "@/components/controls-section";
import TypographyPreview from "@/components/typography-preview";
import FontSuggestions from "@/components/font-suggestions";
import FeaturesSection from "@/components/features-section";
import Footer from "@/components/footer";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { FontPairing } from "@shared/schema";

export default function Home() {
  const [headingText, setHeadingText] = useState("The quick brown fox");
  const [subheadingText, setSubheadingText] = useState("jumps over the lazy dog");
  const [bodyText, setBodyText] = useState("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.");
  const [currentPairing, setCurrentPairing] = useState<FontPairing | null>(null);

  const { data: allPairings } = useQuery<FontPairing[]>({
    queryKey: ["/api/font-pairings"],
  });

  const { data: randomPairing, refetch: generateNewPairing } = useQuery<FontPairing>({
    queryKey: ["/api/font-pairings/random"],
    enabled: false,
  });

  // Set initial pairing when data loads
  if (!currentPairing && allPairings && allPairings.length > 0) {
    setCurrentPairing(allPairings[0]);
  }

  // Update current pairing when new random pairing is generated
  if (randomPairing && randomPairing !== currentPairing) {
    setCurrentPairing(randomPairing);
  }

  const handleGenerate = () => {
    generateNewPairing();
  };

  const handlePairingSelect = (pairing: FontPairing) => {
    setCurrentPairing(pairing);
  };

  return (
    <div className="min-h-screen bg-dark-primary text-white">
      <Header />
      <main className="max-w-6xl mx-auto px-6 py-12">
        <HeroSection />
        <ControlsSection 
          headingText={headingText}
          subheadingText={subheadingText}
          bodyText={bodyText}
          onHeadingChange={setHeadingText}
          onSubheadingChange={setSubheadingText}
          onBodyChange={setBodyText}
          onGenerate={handleGenerate}
        />
        {currentPairing && (
          <TypographyPreview 
            pairing={currentPairing}
            headingText={headingText}
            subheadingText={subheadingText}
            bodyText={bodyText}
          />
        )}
        <FontSuggestions 
          pairings={allPairings || []}
          onPairingSelect={handlePairingSelect}
        />
        <FeaturesSection />
      </main>
      <Footer />
    </div>
  );
}

import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import ControlsSection from "@/components/controls-section";
import TypographyPreview from "@/components/typography-preview";
import FontSuggestions from "@/components/font-suggestions";
import SavedPairingsTab from "@/components/saved-pairings-tab";
import FeaturesSection from "@/components/features-section";
import Footer from "@/components/footer";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSavedPairings } from "@/hooks/use-saved-pairings";
import type { FontPairing, SavedPairing } from "@shared/schema";

export default function Home() {
  const [headingText, setHeadingText] = useState("The quick brown fox");
  const [subheadingText, setSubheadingText] = useState("jumps over the lazy dog");
  const [bodyText, setBodyText] = useState("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.");
  const [currentPairing, setCurrentPairing] = useState<FontPairing | null>(null);
  const [activeTab, setActiveTab] = useState<'explore' | 'saved'>('explore');
  
  const { savedPairings, savePairing, removePairing, clearAllPairings } = useSavedPairings();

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
    setActiveTab('explore');
  };

  const handleSavedPairingSelect = (savedPairing: SavedPairing) => {
    setCurrentPairing(savedPairing.pairing);
    setHeadingText(savedPairing.customText.heading);
    setSubheadingText(savedPairing.customText.subheading);
    setBodyText(savedPairing.customText.body);
    setActiveTab('explore');
  };

  const handleSavePairing = () => {
    if (currentPairing) {
      savePairing(currentPairing, {
        heading: headingText,
        subheading: subheadingText,
        body: bodyText
      });
    }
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
        {currentPairing && activeTab === 'explore' && (
          <TypographyPreview 
            pairing={currentPairing}
            headingText={headingText}
            subheadingText={subheadingText}
            bodyText={bodyText}
            onSavePairing={handleSavePairing}
          />
        )}
        
        {/* Navigation Tabs */}
        <div className="flex justify-center mb-12">
          <div className="flex bg-dark-secondary rounded-lg p-1">
            <button
              onClick={() => setActiveTab('explore')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'explore'
                  ? 'bg-indigo-600 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Explore Pairings
            </button>
            <button
              onClick={() => setActiveTab('saved')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'saved'
                  ? 'bg-indigo-600 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Recently Saved ({savedPairings.length})
            </button>
          </div>
        </div>

        {activeTab === 'explore' ? (
          <FontSuggestions 
            pairings={allPairings || []}
            onPairingSelect={handlePairingSelect}
          />
        ) : (
          <SavedPairingsTab
            savedPairings={savedPairings}
            onSelectPairing={handleSavedPairingSelect}
            onRemovePairing={removePairing}
            onClearAll={clearAllPairings}
          />
        )}
        
        <FeaturesSection />
      </main>
      <Footer />
    </div>
  );
}

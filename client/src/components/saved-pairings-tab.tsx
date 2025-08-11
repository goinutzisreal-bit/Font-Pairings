import type { SavedPairing } from "@shared/schema";
import { Trash2, Clock } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface SavedPairingsTabProps {
  savedPairings: SavedPairing[];
  onSelectPairing: (savedPairing: SavedPairing) => void;
  onRemovePairing: (id: string) => void;
  onClearAll: () => void;
}

// Dynamic font loading utility
const loadGoogleFont = (fontName: string) => {
  if (!fontName) return;
  
  const fontId = `font-${fontName.replace(/\s+/g, '-').toLowerCase()}`;
  
  // Check if font is already loaded
  if (document.getElementById(fontId)) {
    return;
  }

  try {
    // Create font link element
    const link = document.createElement('link');
    link.id = fontId;
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(fontName)}:wght@300;400;500;600;700&display=swap`;
    
    document.head.appendChild(link);
  } catch (error) {
    console.warn(`Failed to load font: ${fontName}`, error);
  }
};

const getFontStyle = (fontName: string) => {
  if (!fontName) {
    return { fontFamily: 'inherit' };
  }
  
  // Load the font dynamically
  loadGoogleFont(fontName);
  
  // Determine fallback based on font name or category
  const fallback = fontName.toLowerCase().includes('serif') && !fontName.toLowerCase().includes('sans') ? 'serif' : 'sans-serif';
  
  return {
    fontFamily: `'${fontName}', ${fallback}`
  };
};

export default function SavedPairingsTab({
  savedPairings,
  onSelectPairing,
  onRemovePairing,
  onClearAll
}: SavedPairingsTabProps) {
  if (savedPairings.length === 0) {
    return (
      <section className="mb-16">
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-dark-secondary rounded-full flex items-center justify-center mx-auto mb-4">
            <Clock className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold mb-2">No Saved Pairings Yet</h3>
          <p className="text-gray-400">
            Save your favorite font combinations to access them later
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="mb-16">
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-2xl font-bold">Recently Saved Pairs ({savedPairings.length})</h3>
        <button
          onClick={onClearAll}
          className="text-sm text-gray-400 hover:text-white transition-colors"
        >
          Clear All
        </button>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {savedPairings.map((savedPairing) => (
          <div 
            key={savedPairing.id}
            className="bg-dark-secondary rounded-xl p-6 border border-dark-tertiary hover:border-indigo-500 transition-all group relative"
          >
            <button
              onClick={() => onRemovePairing(savedPairing.id)}
              className="absolute top-4 right-4 p-1 text-gray-500 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            
            <div 
              onClick={() => onSelectPairing(savedPairing)}
              className="cursor-pointer mb-4"
            >
              <h4 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors mb-2" style={getFontStyle(savedPairing.pairing.heading.name)}>
                {savedPairing.customText.heading || savedPairing.pairing.name}
              </h4>
              <p className="text-sm text-gray-300 mb-2" style={getFontStyle(savedPairing.pairing.subheading.name)}>
                {savedPairing.customText.subheading}
              </p>
              <p className="text-xs text-gray-400" style={getFontStyle(savedPairing.pairing.body.name)}>
                {savedPairing.customText.body.substring(0, 80)}...
              </p>
            </div>
            
            <div className="flex justify-between items-center text-xs text-gray-500 pt-3 border-t border-dark-tertiary">
              <span>{savedPairing.pairing.heading.name} + {savedPairing.pairing.body.name}</span>
              <span>{formatDistanceToNow(new Date(savedPairing.savedAt), { addSuffix: true })}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
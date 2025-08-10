import type { SavedPairing } from "@shared/schema";
import { Trash2, Clock } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface SavedPairingsTabProps {
  savedPairings: SavedPairing[];
  onSelectPairing: (savedPairing: SavedPairing) => void;
  onRemovePairing: (id: string) => void;
  onClearAll: () => void;
}

const getFontClass = (fontName: string) => {
  const fontMap: Record<string, string> = {
    "Inter": "font-inter",
    "Playfair Display": "font-playfair",
    "Source Sans Pro": "font-source",
    "Lora": "font-lora",
    "Montserrat": "font-montserrat",
    "Open Sans": "font-opensans",
    "Roboto": "font-roboto",
    "Merriweather": "font-merriweather",
    "Oswald": "font-oswald",
    "Poppins": "font-poppins",
  };
  return fontMap[fontName] || "font-sans";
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
              <h4 className={`${getFontClass(savedPairing.pairing.heading.name)} text-xl font-bold text-white group-hover:text-indigo-400 transition-colors mb-2`}>
                {savedPairing.customText.heading || savedPairing.pairing.name}
              </h4>
              <p className={`${getFontClass(savedPairing.pairing.subheading.name)} text-sm text-gray-300 mb-2`}>
                {savedPairing.customText.subheading}
              </p>
              <p className={`${getFontClass(savedPairing.pairing.body.name)} text-xs text-gray-400`}>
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
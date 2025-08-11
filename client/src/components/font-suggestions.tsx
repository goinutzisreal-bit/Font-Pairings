import type { FontPairing } from "@shared/schema";

interface FontSuggestionsProps {
  pairings: FontPairing[];
  onPairingSelect: (pairing: FontPairing) => void;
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

export default function FontSuggestions({ pairings, onPairingSelect }: FontSuggestionsProps) {
  return (
    <section className="mb-16">
      <h3 className="text-2xl font-bold mb-8 text-center">Popular Font Combinations</h3>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pairings.map((pairing) => (
          <div 
            key={pairing.id}
            onClick={() => onPairingSelect(pairing)}
            className="bg-dark-secondary rounded-xl p-6 border border-dark-tertiary hover:border-indigo-500 transition-all cursor-pointer group"
          >
            <div className="mb-4">
              <h4 className="text-2xl font-bold text-white group-hover:text-indigo-400 transition-colors" style={getFontStyle(pairing.heading.name)}>
                {pairing.name}
              </h4>
              <p className="text-base text-gray-300 mt-2" style={getFontStyle(pairing.body.name)}>
                {pairing.description}
              </p>
            </div>
            <div className="flex justify-between text-xs text-gray-500">
              <span>{pairing.heading.name} + {pairing.body.name}</span>
              <span>{pairing.heading.category} + {pairing.body.category}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

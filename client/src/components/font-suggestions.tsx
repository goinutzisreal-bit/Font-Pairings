import type { FontPairing } from "@shared/schema";

interface FontSuggestionsProps {
  pairings: FontPairing[];
  onPairingSelect: (pairing: FontPairing) => void;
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
              <h4 className={`${getFontClass(pairing.heading.name)} text-2xl font-bold text-white group-hover:text-indigo-400 transition-colors`}>
                {pairing.name}
              </h4>
              <p className={`${getFontClass(pairing.body.name)} text-base text-gray-300 mt-2`}>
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

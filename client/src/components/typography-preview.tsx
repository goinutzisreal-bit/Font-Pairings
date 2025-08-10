import type { FontPairing } from "@shared/schema";

interface TypographyPreviewProps {
  pairing: FontPairing;
  customText: string;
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

export default function TypographyPreview({ pairing, customText }: TypographyPreviewProps) {
  const headingText = customText.split(' ').slice(0, 5).join(' ');
  const subheadingText = customText.length > 30 ? 
    customText.substring(30) + ' with elegant grace' : 
    'over the lazy dog with elegant grace';
  const bodyText = customText.length > 50 ? 
    customText : 
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.';

  return (
    <section className="mb-16">
      <div className="bg-dark-secondary rounded-2xl p-8 md:p-12 border border-dark-tertiary">
        
        {/* Header Typography */}
        <div className="mb-8 pb-6 border-b border-dark-tertiary">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wide mb-2 sm:mb-0">
              Header Font
            </h3>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">
                {pairing.heading.name}
              </span>
              <span className="px-2 py-1 bg-dark-quaternary text-xs rounded-full text-gray-400">
                {pairing.heading.category}
              </span>
            </div>
          </div>
          <h1 className={`${getFontClass(pairing.heading.name)} text-4xl md:text-6xl font-bold text-white leading-tight`}>
            {headingText}
          </h1>
        </div>

        {/* Subheading Typography */}
        <div className="mb-8 pb-6 border-b border-dark-tertiary">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wide mb-2 sm:mb-0">
              Subheading Font
            </h3>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">
                {pairing.subheading.name}
              </span>
              <span className="px-2 py-1 bg-dark-quaternary text-xs rounded-full text-gray-400">
                {pairing.subheading.category}
              </span>
            </div>
          </div>
          <h2 className={`${getFontClass(pairing.subheading.name)} text-2xl md:text-3xl font-semibold text-gray-200 leading-relaxed`}>
            {subheadingText}
          </h2>
        </div>

        {/* Body Typography */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wide mb-2 sm:mb-0">
              Body Font
            </h3>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">
                {pairing.body.name}
              </span>
              <span className="px-2 py-1 bg-dark-quaternary text-xs rounded-full text-gray-400">
                {pairing.body.category}
              </span>
            </div>
          </div>
          <p className={`${getFontClass(pairing.body.name)} text-lg text-gray-300 leading-relaxed max-w-4xl`}>
            {bodyText}
          </p>
        </div>

        {/* Font Actions */}
        <div className="flex flex-wrap gap-3 pt-6 border-t border-dark-tertiary">
          <button className="px-4 py-2 bg-dark-quaternary hover:bg-gray-600 rounded-lg text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500">
            Copy CSS
          </button>
          <button className="px-4 py-2 bg-dark-quaternary hover:bg-gray-600 rounded-lg text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500">
            Download Fonts
          </button>
          <button className="px-4 py-2 bg-dark-quaternary hover:bg-gray-600 rounded-lg text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500">
            Save Pairing
          </button>
        </div>
      </div>
    </section>
  );
}

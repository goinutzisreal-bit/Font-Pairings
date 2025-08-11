import type { FontPairing } from "@shared/schema";
import { generateCSS, copyToClipboard, downloadFonts, downloadCSS, downloadSingleFont } from "@/utils/font-utils";
import { useToast } from "@/hooks/use-toast";
import { Copy, Download, Heart, FileText } from "lucide-react";

interface TypographyPreviewProps {
  pairing: FontPairing;
  headingText: string;
  subheadingText: string;
  bodyText: string;
  onSavePairing: () => void;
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

export default function TypographyPreview({ pairing, headingText, subheadingText, bodyText, onSavePairing }: TypographyPreviewProps) {
  const { toast } = useToast();

  const handleCopyCSS = async () => {
    try {
      const css = generateCSS(pairing);
      await copyToClipboard(css);
      toast({
        title: "CSS Copied!",
        description: "Font pairing CSS has been copied to your clipboard.",
      });
    } catch (error) {
      toast({
        title: "Copy Failed",
        description: "Unable to copy CSS. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleDownloadFonts = () => {
    downloadFonts(pairing);
    toast({
      title: "Fonts Opening",
      description: "Google Fonts pages are opening in new tabs.",
    });
  };

  const handleDownloadCSS = () => {
    downloadCSS(pairing);
    toast({
      title: "CSS Downloaded",
      description: "Font pairing CSS file has been downloaded.",
    });
  };

  const handleSavePairing = () => {
    onSavePairing();
    toast({
      title: "Pairing Saved!",
      description: "This font pairing has been saved to your collection.",
    });
  };

  const handleDownloadSingleFont = (fontName: string, fontType: string) => {
    downloadSingleFont(fontName);
    toast({
      title: `${fontType} Font Opening`,
      description: `Google Fonts page for ${fontName} is opening.`,
    });
  };

  return (
    <section className="mb-16">
      <div className="bg-dark-secondary rounded-2xl p-8 md:p-12 border border-dark-tertiary">
        
        {/* Header Typography */}
        <div className="mb-8 pb-6 border-b border-dark-tertiary">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wide mb-2 sm:mb-0">
              Header Font
            </h3>
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">
                  {pairing.heading.name}
                </span>
                <span className="px-2 py-1 bg-dark-quaternary text-xs rounded-full text-gray-400">
                  {pairing.heading.category}
                </span>
              </div>
              <button 
                onClick={() => handleDownloadSingleFont(pairing.heading.name, 'Header')}
                className="flex items-center gap-1 px-2 py-1 bg-dark-quaternary hover:bg-gray-600 rounded text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <Download className="w-3 h-3" />
                Download
              </button>
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight" style={getFontStyle(pairing.heading.name)}>
            {headingText}
          </h1>
        </div>

        {/* Subheading Typography */}
        <div className="mb-8 pb-6 border-b border-dark-tertiary">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wide mb-2 sm:mb-0">
              Subheading Font
            </h3>
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">
                  {pairing.subheading.name}
                </span>
                <span className="px-2 py-1 bg-dark-quaternary text-xs rounded-full text-gray-400">
                  {pairing.subheading.category}
                </span>
              </div>
              <button 
                onClick={() => handleDownloadSingleFont(pairing.subheading.name, 'Subheading')}
                className="flex items-center gap-1 px-2 py-1 bg-dark-quaternary hover:bg-gray-600 rounded text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <Download className="w-3 h-3" />
                Download
              </button>
            </div>
          </div>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-200 leading-relaxed" style={getFontStyle(pairing.subheading.name)}>
            {subheadingText}
          </h2>
        </div>

        {/* Body Typography */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wide mb-2 sm:mb-0">
              Body Font
            </h3>
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">
                  {pairing.body.name}
                </span>
                <span className="px-2 py-1 bg-dark-quaternary text-xs rounded-full text-gray-400">
                  {pairing.body.category}
                </span>
              </div>
              <button 
                onClick={() => handleDownloadSingleFont(pairing.body.name, 'Body')}
                className="flex items-center gap-1 px-2 py-1 bg-dark-quaternary hover:bg-gray-600 rounded text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <Download className="w-3 h-3" />
                Download
              </button>
            </div>
          </div>
          <p className="text-lg text-gray-300 leading-relaxed max-w-4xl" style={getFontStyle(pairing.body.name)}>
            {bodyText}
          </p>
        </div>

        {/* Font Actions */}
        <div className="flex flex-wrap gap-3 pt-6 border-t border-dark-tertiary">
          <button 
            onClick={handleCopyCSS}
            className="flex items-center gap-2 px-4 py-2 bg-dark-quaternary hover:bg-gray-600 rounded-lg text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <Copy className="w-4 h-4" />
            Copy CSS
          </button>
          <button 
            onClick={handleDownloadFonts}
            className="flex items-center gap-2 px-4 py-2 bg-dark-quaternary hover:bg-gray-600 rounded-lg text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <Download className="w-4 h-4" />
            Download Fonts
          </button>
          <button 
            onClick={handleDownloadCSS}
            className="flex items-center gap-2 px-4 py-2 bg-dark-quaternary hover:bg-gray-600 rounded-lg text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <FileText className="w-4 h-4" />
            Download CSS
          </button>
          <button 
            onClick={handleSavePairing}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 rounded-lg text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <Heart className="w-4 h-4" />
            Save Pairing
          </button>
        </div>
      </div>
    </section>
  );
}

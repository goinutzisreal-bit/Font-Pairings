interface ControlsSectionProps {
  customText: string;
  onTextChange: (text: string) => void;
  onGenerate: () => void;
}

export default function ControlsSection({ customText, onTextChange, onGenerate }: ControlsSectionProps) {
  return (
    <section className="mb-12">
      <div className="flex flex-col lg:flex-row items-center gap-6 max-w-4xl mx-auto">
        <div className="flex-1 w-full">
          <label htmlFor="customText" className="block text-sm font-medium text-gray-300 mb-2">
            Custom preview text
          </label>
          <input 
            type="text" 
            id="customText" 
            value={customText}
            onChange={(e) => onTextChange(e.target.value)}
            className="w-full px-4 py-3 bg-dark-secondary border border-dark-quaternary rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            placeholder="The quick brown fox jumps over the lazy dog"
          />
        </div>
        
        <div className="lg:mt-7">
          <button 
            onClick={onGenerate}
            className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 rounded-lg font-semibold transition-all transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-dark-primary"
          >
            Generate
          </button>
        </div>
      </div>
    </section>
  );
}

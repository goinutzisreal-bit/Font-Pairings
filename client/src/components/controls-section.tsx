interface ControlsSectionProps {
  headingText: string;
  subheadingText: string;
  bodyText: string;
  onHeadingChange: (text: string) => void;
  onSubheadingChange: (text: string) => void;
  onBodyChange: (text: string) => void;
  onGenerate: () => void;
}

export default function ControlsSection({ 
  headingText, 
  subheadingText, 
  bodyText, 
  onHeadingChange, 
  onSubheadingChange, 
  onBodyChange, 
  onGenerate 
}: ControlsSectionProps) {
  return (
    <section className="mb-12">
      <div className="max-w-5xl mx-auto">
        <h3 className="text-xl font-semibold mb-6 text-center">Customize Your Preview Text</h3>
        
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* Heading Text Input */}
          <div className="flex flex-col">
            <label htmlFor="headingText" className="block text-sm font-medium text-gray-300 mb-3">
              Heading Text
            </label>
            <input 
              type="text" 
              id="headingText" 
              value={headingText}
              onChange={(e) => onHeadingChange(e.target.value)}
              className="w-full px-4 py-3 bg-dark-secondary border border-dark-quaternary rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              placeholder="Main heading text"
            />
          </div>

          {/* Subheading Text Input */}
          <div className="flex flex-col">
            <label htmlFor="subheadingText" className="block text-sm font-medium text-gray-300 mb-3">
              Subheading Text
            </label>
            <input 
              type="text" 
              id="subheadingText" 
              value={subheadingText}
              onChange={(e) => onSubheadingChange(e.target.value)}
              className="w-full px-4 py-3 bg-dark-secondary border border-dark-quaternary rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              placeholder="Subheading text"
            />
          </div>

          {/* Body Text Input */}
          <div className="flex flex-col">
            <label htmlFor="bodyText" className="block text-sm font-medium text-gray-300 mb-3">
              Body Text
            </label>
            <textarea 
              id="bodyText" 
              value={bodyText}
              onChange={(e) => onBodyChange(e.target.value)}
              rows={3}
              className="w-full px-4 py-3 bg-dark-secondary border border-dark-quaternary rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
              placeholder="Body paragraph text..."
            />
          </div>
        </div>
        
        <div className="text-center">
          <button 
            onClick={onGenerate}
            className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 rounded-lg font-semibold transition-all transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-dark-primary"
          >
            Generate New Pairing
          </button>
        </div>
      </div>
    </section>
  );
}

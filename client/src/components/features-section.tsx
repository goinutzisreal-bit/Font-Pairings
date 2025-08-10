import { Zap, Heart, FileText } from "lucide-react";

export default function FeaturesSection() {
  return (
    <section className="mb-16">
      <div className="text-center mb-12">
        <h3 className="text-3xl font-bold mb-4">Why Choose FontPairer?</h3>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Professional typography combinations backed by design principles and AI-powered suggestions.
        </p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Zap className="w-8 h-8 text-white" />
          </div>
          <h4 className="text-xl font-semibold mb-3">AI-Powered</h4>
          <p className="text-gray-400">
            Machine learning algorithms analyze thousands of successful font combinations to suggest perfect pairings.
          </p>
        </div>
        
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Heart className="w-8 h-8 text-white" />
          </div>
          <h4 className="text-xl font-semibold mb-3">Real-time Preview</h4>
          <p className="text-gray-400">
            See exactly how your font combinations will look with custom text in a realistic layout preview.
          </p>
        </div>
        
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <FileText className="w-8 h-8 text-white" />
          </div>
          <h4 className="text-xl font-semibold mb-3">Export Ready</h4>
          <p className="text-gray-400">
            Get CSS code, download links, and implementation guides for seamless integration into your projects.
          </p>
        </div>
      </div>
    </section>
  );
}

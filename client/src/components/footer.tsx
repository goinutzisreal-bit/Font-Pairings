export default function Footer() {
  return (
    <footer className="border-t border-dark-tertiary mt-20">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">FP</span>
              </div>
              <span className="text-xl font-bold">FontPairer</span>
            </div>
            <p className="text-gray-400 max-w-md leading-relaxed">
              Making beautiful typography accessible to everyone. Create stunning font combinations for your next design project.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Typography Guide</h4>
            <div className="text-gray-400 space-y-3">
              <p className="text-sm leading-relaxed">
                Our AI analyzes thousands of successful typography combinations to suggest perfect font pairings. 
                The algorithm considers contrast, readability, visual harmony, and design principles to create 
                balanced hierarchies.
              </p>
              <p className="text-sm leading-relaxed">
                Each pairing is evaluated for complementary characteristics like serif/sans-serif balance, 
                weight distribution, and character spacing to ensure professional results every time.
              </p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-dark-tertiary mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            © 2024 FontPairer. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-dark-tertiary mt-20">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">FP</span>
              </div>
              <span className="text-xl font-bold">FontPairer</span>
            </div>
            <p className="text-gray-400 max-w-md leading-relaxed">
              Making beautiful typography accessible to everyone. Create stunning font combinations for your next design project.
            </p>
            <div className="mt-6">
              <h4 className="font-semibold mb-3">Keep in touch</h4>
              <p className="text-sm text-gray-500">
                News related to FontPairer and typography trends, a few times a year.
              </p>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Font Generator</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Popular Pairings</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Typography Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API Access</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Design Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Font Library</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Tutorials</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
            </ul>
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

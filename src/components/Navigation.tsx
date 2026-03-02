import { Layers, Archive, Home } from 'lucide-react';

interface NavigationProps {
  activeSection: 'home' | 'portfolio' | 'archive';
  setActiveSection: (section: 'home' | 'portfolio' | 'archive') => void;
}

export function Navigation({ activeSection, setActiveSection }: NavigationProps) {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <Layers className="w-8 h-8 text-blue-600" />
            <span className="font-bold text-xl">Design Repository</span>
          </div>
          
          <div className="flex space-x-4">
            <button
              onClick={() => setActiveSection('home')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                activeSection === 'home'
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Home className="w-5 h-5" />
              <span>Home</span>
            </button>
            
            <button
              onClick={() => setActiveSection('portfolio')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                activeSection === 'portfolio'
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Layers className="w-5 h-5" />
              <span>Portfolio Showcase</span>
            </button>
            
            <button
              onClick={() => setActiveSection('archive')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                activeSection === 'archive'
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Archive className="w-5 h-5" />
              <span>Digital Archive</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

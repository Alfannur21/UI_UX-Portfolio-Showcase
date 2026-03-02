import { Layers, Archive, TrendingUp } from 'lucide-react';

interface HeroProps {
  setActiveSection: (section: 'home' | 'portfolio' | 'archive') => void;
}

export function Hero({ setActiveSection }: HeroProps) {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 min-h-[calc(100vh-4rem)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl mb-6 text-gray-900">
            UI/UX Design Repository
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive platform for showcasing exceptional design portfolios and managing academic design resources with seamless collaboration.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <button
            onClick={() => setActiveSection('portfolio')}
            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all group text-left"
          >
            <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-xl mb-6 group-hover:bg-blue-600 transition-colors">
              <Layers className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-2xl mb-3 text-gray-900">Portfolio Showcase</h3>
            <p className="text-gray-600 mb-4">
              Explore the best design portfolios ranked by views and likes. Discover outstanding UI/UX work from talented designers.
            </p>
            <div className="flex items-center text-blue-600 group-hover:translate-x-2 transition-transform">
              <TrendingUp className="w-5 h-5 mr-2" />
              <span>View Top Portfolios →</span>
            </div>
          </button>

          <button
            onClick={() => setActiveSection('archive')}
            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all group text-left"
          >
            <div className="flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-xl mb-6 group-hover:bg-indigo-600 transition-colors">
              <Archive className="w-8 h-8 text-indigo-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-2xl mb-3 text-gray-900">Digital Archive</h3>
            <p className="text-gray-600 mb-4">
              Access academic design materials and resources. Internal members can request specific design assets from owners.
            </p>
            <div className="flex items-center text-indigo-600 group-hover:translate-x-2 transition-transform">
              <Archive className="w-5 h-5 mr-2" />
              <span>Browse Archive →</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

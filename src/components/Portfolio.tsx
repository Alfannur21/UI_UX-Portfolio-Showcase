import { useState } from 'react';
import { Heart, Eye, TrendingUp, User } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ProjectDetail } from './ProjectDetail';

interface PortfolioItem {
  id: number;
  title: string;
  designer: string;
  category: string;
  image: string;
  views: number;
  likes: number;
  description: string;
}

const mockPortfolios: PortfolioItem[] = [
  {
    id: 1,
    title: "Modern E-Commerce Dashboard",
    designer: "Sarah Chen",
    category: "UI Design",
    image: "https://images.unsplash.com/photo-1684569546963-792efe6b2a10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB1aSUyMGRlc2lnbnxlbnwxfHx8fDE3Njc4ODIzNTd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    views: 4250,
    likes: 328,
    description: "A comprehensive dashboard design for modern e-commerce platforms"
  },
  {
    id: 2,
    title: "Mobile Banking App Interface",
    designer: "Alex Rodriguez",
    category: "Mobile UI",
    image: "https://images.unsplash.com/photo-1605108222700-0d605d9ebafe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzY3ODY2NTIyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    views: 3820,
    likes: 295,
    description: "Intuitive and secure mobile banking experience design"
  },
  {
    id: 3,
    title: "SaaS Web Platform Redesign",
    designer: "Emma Wilson",
    category: "Web Design",
    image: "https://images.unsplash.com/photo-1750056393300-102f7c4b8bc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXNpZ24lMjBtb2NrdXB8ZW58MXx8fHwxNzY3ODU5MDEyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    views: 3650,
    likes: 281,
    description: "Complete redesign of a B2B SaaS platform with focus on usability"
  },
  {
    id: 4,
    title: "UX Wireframe Collection",
    designer: "Michael Park",
    category: "UX Design",
    image: "https://images.unsplash.com/photo-1680016661694-1cd3faf31c3a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1eCUyMHdpcmVmcmFtZXxlbnwxfHx8fDE3Njc4OTA5NDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    views: 2940,
    likes: 215,
    description: "Professional wireframe toolkit for rapid prototyping"
  },
  {
    id: 5,
    title: "Design System Framework",
    designer: "Lisa Anderson",
    category: "Design System",
    image: "https://images.unsplash.com/photo-1716703435551-4326ab111ae2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzY3OTM3NTk3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    views: 2580,
    likes: 198,
    description: "Comprehensive design system with reusable components"
  },
  {
    id: 6,
    title: "Brand Identity Guidelines",
    designer: "David Kim",
    category: "Graphic Design",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFwaGljJTIwZGVzaWdufGVufDF8fHx8MTc2Nzg5MDgxM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    views: 2150,
    likes: 172,
    description: "Complete brand identity and visual guidelines package"
  }
];

export function Portfolio() {
  const [portfolios, setPortfolios] = useState(mockPortfolios);
  const [sortBy, setSortBy] = useState<'views' | 'likes'>('views');
  const [likedItems, setLikedItems] = useState<Set<number>>(new Set());
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);

  const handleLike = (id: number) => {
    setPortfolios(prev => prev.map(item => 
      item.id === id 
        ? { ...item, likes: likedItems.has(id) ? item.likes - 1 : item.likes + 1 }
        : item
    ));
    
    setLikedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const handleProjectClick = (portfolio: PortfolioItem) => {
    // Increment views
    setPortfolios(prev => prev.map(item => 
      item.id === portfolio.id 
        ? { ...item, views: item.views + 1 }
        : item
    ));
    setSelectedProject(portfolio);
  };

  const handleCloseDetail = () => {
    setSelectedProject(null);
  };

  const sortedPortfolios = [...portfolios].sort((a, b) => 
    sortBy === 'views' ? b.views - a.views : b.likes - a.likes
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-3xl mb-2 text-gray-900">Portfolio Showcase</h2>
            <p className="text-gray-600">Discover the best design work from our community</p>
          </div>
          
          <div className="flex items-center space-x-2 bg-white rounded-lg shadow-sm p-1">
            <button
              onClick={() => setSortBy('views')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
                sortBy === 'views' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Eye className="w-4 h-4" />
              <span>Most Viewed</span>
            </button>
            
            <button
              onClick={() => setSortBy('likes')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
                sortBy === 'likes' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              <span>Most Liked</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedPortfolios.map((portfolio) => (
          <div key={portfolio.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow">
            <div 
              className="relative aspect-video bg-gray-100 overflow-hidden group cursor-pointer"
              onClick={() => handleProjectClick(portfolio)}
            >
              <ImageWithFallback
                src={portfolio.image}
                alt={portfolio.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-3 right-3">
                <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
                  {portfolio.category}
                </span>
              </div>
              {/* Hover overlay to indicate clickable */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg">
                  <span className="text-sm font-medium">View Details</span>
                </div>
              </div>
            </div>
            
            <div className="p-5">
              <h3 className="text-xl mb-2 text-gray-900">{portfolio.title}</h3>
              
              <div className="flex items-center space-x-2 mb-3 text-gray-600">
                <User className="w-4 h-4" />
                <span className="text-sm">{portfolio.designer}</span>
              </div>
              
              <p className="text-gray-600 text-sm mb-4">{portfolio.description}</p>
              
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center space-x-4 text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Eye className="w-4 h-4" />
                    <span className="text-sm">{portfolio.views.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex items-center space-x-1">
                    <Heart className="w-4 h-4" />
                    <span className="text-sm">{portfolio.likes}</span>
                  </div>
                </div>
                
                <button
                  onClick={() => handleLike(portfolio.id)}
                  className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-all ${
                    likedItems.has(portfolio.id)
                      ? 'bg-red-50 text-red-600'
                      : 'bg-gray-50 text-gray-600 hover:bg-red-50 hover:text-red-600'
                  }`}
                >
                  <Heart 
                    className={`w-4 h-4 ${likedItems.has(portfolio.id) ? 'fill-current' : ''}`}
                  />
                  <span className="text-sm">
                    {likedItems.has(portfolio.id) ? 'Liked' : 'Like'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <ProjectDetail
          project={selectedProject}
          onClose={handleCloseDetail}
          onLike={handleLike}
          isLiked={likedItems.has(selectedProject.id)}
        />
      )}
    </div>
  );
}
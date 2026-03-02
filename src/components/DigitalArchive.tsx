import { useState } from 'react';
import { FileText, Download, Search, Filter, Calendar, User } from 'lucide-react';
import { RequestModal } from './RequestModal';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ArchiveItem {
  id: number;
  title: string;
  type: string;
  owner: string;
  uploadDate: string;
  fileSize: string;
  thumbnail: string;
  description: string;
  category: string;
}

const mockArchiveItems: ArchiveItem[] = [
  {
    id: 1,
    title: "Design Thinking Workshop Materials",
    type: "PDF",
    owner: "Dr. Jennifer Smith",
    uploadDate: "2025-12-15",
    fileSize: "12.5 MB",
    thumbnail: "https://images.unsplash.com/photo-1587716283570-f71969a1f854?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N1bWVudCUyMGFyY2hpdmV8ZW58MXx8fHwxNzY3OTQyMTMwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Complete workshop materials including exercises and case studies",
    category: "Workshop"
  },
  {
    id: 2,
    title: "UI Component Library v2.0",
    type: "Figma",
    owner: "Design Team Lead",
    uploadDate: "2025-11-28",
    fileSize: "45.2 MB",
    thumbnail: "https://images.unsplash.com/photo-1749424095233-f068cdb397eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjBmaWxlc3xlbnwxfHx8fDE3Njc5NDIxMjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Updated component library with new design tokens and patterns",
    category: "Design System"
  },
  {
    id: 3,
    title: "User Research Study 2025",
    type: "PDF",
    owner: "Prof. Michael Chen",
    uploadDate: "2026-01-05",
    fileSize: "8.7 MB",
    thumbnail: "https://images.unsplash.com/photo-1537202108838-e7072bad1927?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbGlicmFyeXxlbnwxfHx8fDE3Njc4Njg3NjF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Comprehensive user research findings and insights from Q4 2025",
    category: "Research"
  },
  {
    id: 4,
    title: "Accessibility Guidelines Documentation",
    type: "PDF",
    owner: "Dr. Sarah Williams",
    uploadDate: "2025-10-20",
    fileSize: "5.3 MB",
    thumbnail: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2FkZW1pYyUyMHJlc2VhcmNofGVufDF8fHx8MTc2NzkyNTg2NXww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "WCAG compliance guidelines and best practices for inclusive design",
    category: "Documentation"
  },
  {
    id: 5,
    title: "Mobile App Design Patterns",
    type: "Sketch",
    owner: "Alex Martinez",
    uploadDate: "2025-12-01",
    fileSize: "32.1 MB",
    thumbnail: "https://images.unsplash.com/photo-1605108222700-0d605d9ebafe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzY3ODY2NTIyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Collection of proven mobile interface patterns and interactions",
    category: "Design Pattern"
  },
  {
    id: 6,
    title: "Branding & Visual Identity Guide",
    type: "PDF",
    owner: "Creative Director",
    uploadDate: "2025-11-10",
    fileSize: "28.9 MB",
    thumbnail: "https://images.unsplash.com/photo-1626785774573-4b799315345d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFwaGljJTIwZGVzaWdufGVufDF8fHx8MTc2Nzg5MDgxM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Comprehensive brand guidelines including logo usage and color systems",
    category: "Branding"
  }
];

export function DigitalArchive() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedItem, setSelectedItem] = useState<ArchiveItem | null>(null);
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);

  const categories = ['All', 'Workshop', 'Design System', 'Research', 'Documentation', 'Design Pattern', 'Branding'];

  const filteredItems = mockArchiveItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleRequestMaterial = (item: ArchiveItem) => {
    setSelectedItem(item);
    setIsRequestModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h2 className="text-3xl mb-2 text-gray-900">Digital Archive</h2>
        <p className="text-gray-600">Access academic design materials and resources</p>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search materials..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Archive Items Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div key={item.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow">
            <div className="relative aspect-video bg-gradient-to-br from-blue-50 to-indigo-50 overflow-hidden">
              <ImageWithFallback
                src={item.thumbnail}
                alt={item.title}
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute top-3 left-3">
                <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium">
                  {item.type}
                </span>
              </div>
              <div className="absolute top-3 right-3">
                <span className="bg-indigo-600 text-white px-3 py-1 rounded-full text-sm">
                  {item.category}
                </span>
              </div>
            </div>
            
            <div className="p-5">
              <h3 className="text-xl mb-2 text-gray-900">{item.title}</h3>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center space-x-2 text-gray-600 text-sm">
                  <User className="w-4 h-4" />
                  <span>{item.owner}</span>
                </div>
                
                <div className="flex items-center justify-between text-gray-600 text-sm">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(item.uploadDate).toLocaleDateString()}</span>
                  </div>
                  <span className="text-gray-500">{item.fileSize}</span>
                </div>
              </div>
              
              <p className="text-gray-600 text-sm mb-4">{item.description}</p>
              
              <div className="flex space-x-2 pt-4 border-t border-gray-100">
                <button
                  onClick={() => handleRequestMaterial(item)}
                  className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  <span>Request</span>
                </button>
                
                <button className="flex items-center justify-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">No materials found matching your criteria</p>
        </div>
      )}

      {/* Request Modal */}
      {selectedItem && (
        <RequestModal
          isOpen={isRequestModalOpen}
          onClose={() => {
            setIsRequestModalOpen(false);
            setSelectedItem(null);
          }}
          item={selectedItem}
        />
      )}
    </div>
  );
}

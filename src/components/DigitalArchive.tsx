import { useState } from 'react';
import { FileText, Download, Search, Filter, Calendar, User } from 'lucide-react';
import { RequestModal } from './RequestModal';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArchiveItem } from '../types';
import archiveData from '../data/archive.json';

export function DigitalArchive() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedItem, setSelectedItem] = useState<ArchiveItem | null>(null);
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);

  const archiveItems = archiveData as ArchiveItem[];
  const categories = ['All', 'Workshop', 'Design System', 'Research', 'Documentation', 'Design Pattern', 'Branding'];

  const filteredItems = archiveItems.filter(item => {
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


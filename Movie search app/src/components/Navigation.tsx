import React from 'react';
import { Search, Heart, Film } from 'lucide-react';

interface NavigationProps {
  activeTab: 'search' | 'favorites';
  onTabChange: (tab: 'search' | 'favorites') => void;
  favoritesCount: number;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  onTabChange,
  favoritesCount
}) => {
  return (
    <nav className="bg-white/90 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <Film className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              MovieFinder
            </h1>
          </div>
          
          <div className="flex space-x-1">
            <button
              onClick={() => onTabChange('search')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                activeTab === 'search'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
              }`}
            >
              <Search className="w-5 h-5" />
              Search
            </button>
            
            <button
              onClick={() => onTabChange('favorites')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all relative ${
                activeTab === 'favorites'
                  ? 'bg-red-100 text-red-700'
                  : 'text-gray-600 hover:text-red-600 hover:bg-red-50'
              }`}
            >
              <Heart className="w-5 h-5" />
              Favorites
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {favoritesCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
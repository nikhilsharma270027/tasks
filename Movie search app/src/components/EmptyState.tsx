import React from 'react';

interface EmptyStateProps {
  type: 'search' | 'favorites';
  onGetStarted?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ type, onGetStarted }) => {
  if (type === 'search') {
    return (
      <div className="text-center py-16">
        <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full flex items-center justify-center">
          <span className="text-5xl">🔍</span>
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Discover Amazing Movies</h2>
        <p className="text-xl text-gray-600 mb-8 max-w-md mx-auto">
          Search for your favorite movies and build your personal collection
        </p>
        <div className="text-gray-500">
          <p>Try searching for: "Inception", "The Dark Knight", or "Interstellar"</p>
        </div>
      </div>
    );
  }

  return (
    <div className="text-center py-16">
      <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-r from-red-100 to-pink-100 rounded-full flex items-center justify-center">
        <span className="text-5xl">❤️</span>
      </div>
      <h2 className="text-3xl font-bold text-gray-800 mb-4">No Favorites Yet</h2>
      <p className="text-xl text-gray-600 mb-8 max-w-md mx-auto">
        Start adding movies to your favorites to see them here
      </p>
      {onGetStarted && (
        <button
          onClick={onGetStarted}
          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-300"
        >
          Start Searching
        </button>
      )}
    </div>
  );
};
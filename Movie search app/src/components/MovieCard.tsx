import React from 'react';
import { Heart, Star, Calendar, Clock } from 'lucide-react';
import { Movie } from '../types/movie';

interface MovieCardProps {
  movie: Movie;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onClick: () => void;
}

export const MovieCard: React.FC<MovieCardProps> = ({
  movie,
  isFavorite,
  onToggleFavorite,
  onClick
}) => {
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite();
  };

  return (
    <div
      onClick={onClick}
      className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden transform hover:-translate-y-2"
    >
      <div className="relative">
        <img
          src={movie.Poster !== 'N/A' ? movie.Poster : 'https://images.unsplash.com/photo-1489599849671-9bb5c72c9bb2?w=300&h=400&fit=crop'}
          alt={movie.Title}
          className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <button
          onClick={handleFavoriteClick}
          className={`absolute top-4 right-4 p-2 rounded-full backdrop-blur-sm transition-all duration-300 ${
            isFavorite
              ? 'bg-red-500 text-white'
              : 'bg-white/80 text-gray-600 hover:bg-red-500 hover:text-white'
          }`}
        >
          <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
        
        {movie.imdbRating && (
          <div className="absolute bottom-4 left-4 flex items-center gap-1 bg-black/80 text-white px-3 py-1 rounded-full text-sm">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            {movie.imdbRating}
          </div>
        )}
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {movie.Title}
        </h3>
        
        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            {movie.Year}
          </div>
          {movie.Runtime && (
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {movie.Runtime}
            </div>
          )}
        </div>
        
        {movie.Genre && (
          <div className="flex flex-wrap gap-2 mb-3">
            {movie.Genre.split(', ').slice(0, 2).map((genre) => (
              <span
                key={genre}
                className="px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 text-xs rounded-full font-medium"
              >
                {genre}
              </span>
            ))}
          </div>
        )}
        
        {movie.Plot && (
          <p className="text-gray-700 text-sm line-clamp-3 leading-relaxed">
            {movie.Plot}
          </p>
        )}
      </div>
    </div>
  );
};
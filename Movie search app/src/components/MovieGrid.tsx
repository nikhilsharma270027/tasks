import React from 'react';
import { MovieCard } from './MovieCard';
import { Movie } from '../types/movie';

interface MovieGridProps {
  movies: Movie[];
  favorites: Movie[];
  onToggleFavorite: (movie: Movie) => void;
  onMovieClick: (movie: Movie) => void;
  loading?: boolean;
}

export const MovieGrid: React.FC<MovieGridProps> = ({
  movies,
  favorites,
  onToggleFavorite,
  onMovieClick,
  loading
}) => {
  const isFavorite = (movie: Movie) => {
    return favorites.some(fav => fav.imdbID === movie.imdbID);
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="animate-pulse">
            <div className="bg-gray-300 rounded-xl h-80 mb-4"></div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-300 rounded w-3/4"></div>
              <div className="h-4 bg-gray-300 rounded w-1/2"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (movies.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full flex items-center justify-center">
          <span className="text-3xl">🎬</span>
        </div>
        <h3 className="text-xl font-semibold text-gray-800 mb-2">No movies found</h3>
        <p className="text-gray-600">Try searching for a different movie title</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {movies.map((movie) => (
        <MovieCard
          key={movie.imdbID}
          movie={movie}
          isFavorite={isFavorite(movie)}
          onToggleFavorite={() => onToggleFavorite(movie)}
          onClick={() => onMovieClick(movie)}
        />
      ))}
    </div>
  );
};
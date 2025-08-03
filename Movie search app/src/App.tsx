import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { SearchBar } from './components/SearchBar';
import { MovieGrid } from './components/MovieGrid';
import { MovieModal } from './components/MovieModal';
import { EmptyState } from './components/EmptyState';
import { useFavorites } from './hooks/useFavorites';
import { OMDBApi } from './services/omdbApi';
import { Movie } from './types/movie';

function App() {
  const [activeTab, setActiveTab] = useState<'search' | 'favorites'>('search');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [error, setError] = useState<string | null>(null);

  const { favorites, addToFavorites, removeFromFavorites, isFavorite } = useFavorites();

  const handleSearch = async (query: string) => {
    setLoading(true);
    setError(null);
    setHasSearched(true);
    
    try {
      const data = await OMDBApi.searchMovies(query);
      if (data.Response === 'True') {
        setMovies(data.Search || []);
      } else {
        setMovies([]);
        setError(data.Error || 'No movies found');
      }
    } catch (error) {
      setError('Failed to search movies. Please try again.');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleFavorite = (movie: Movie) => {
    if (isFavorite(movie.imdbID)) {
      removeFromFavorites(movie.imdbID);
    } else {
      addToFavorites(movie);
    }
  };

  const handleMovieClick = (movie: Movie) => {
    setSelectedMovie(movie);
  };

  const handleCloseModal = () => {
    setSelectedMovie(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Navigation
        activeTab={activeTab}
        onTabChange={setActiveTab}
        favoritesCount={favorites.length}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'search' ? (
          <>
            <div className="mb-12">
              <SearchBar onSearch={handleSearch} loading={loading} />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8">
                <p className="text-red-700">{error}</p>
              </div>
            )}

            {!hasSearched ? (
              <EmptyState type="search" />
            ) : (
              <MovieGrid
                movies={movies}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                onMovieClick={handleMovieClick}
                loading={loading}
              />
            )}
          </>
        ) : (
          <>
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">My Favorites</h2>
              <p className="text-gray-600">
                {favorites.length === 0
                  ? 'No favorite movies yet'
                  : `${favorites.length} movie${favorites.length === 1 ? '' : 's'} in your collection`}
              </p>
            </div>

            {favorites.length === 0 ? (
              <EmptyState
                type="favorites"
                onGetStarted={() => setActiveTab('search')}
              />
            ) : (
              <MovieGrid
                movies={favorites}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                onMovieClick={handleMovieClick}
              />
            )}
          </>
        )}
      </main>

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          isOpen={true}
          onClose={handleCloseModal}
          isFavorite={isFavorite(selectedMovie.imdbID)}
          onToggleFavorite={() => handleToggleFavorite(selectedMovie)}
        />
      )}
    </div>
  );
}

export default App;
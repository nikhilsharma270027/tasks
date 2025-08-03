import React, { useEffect, useState } from 'react';
import { X, Star, Calendar, Clock, User, Award, Globe, Heart } from 'lucide-react';
import { Movie, MovieDetails } from '../types/movie';
import { OMDBApi } from '../services/omdbApi';

interface MovieModalProps {
  movie: Movie;
  isOpen: boolean;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export const MovieModal: React.FC<MovieModalProps> = ({
  movie,
  isOpen,
  onClose,
  isFavorite,
  onToggleFavorite
}) => {
  const [movieDetails, setMovieDetails] = useState<MovieDetails | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && movie) {
      setLoading(true);
      OMDBApi.getMovieDetails(movie.imdbID)
        .then(data => {
          if (data.Response === 'True') {
            setMovieDetails(data);
          }
        })
        .catch(error => {
          console.error('Error fetching movie details:', error);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [isOpen, movie]);

  if (!isOpen) return null;

  const details = movieDetails || movie;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white rounded-t-2xl p-6 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900 truncate">{details.Title}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {loading ? (
          <div className="p-8 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading movie details...</p>
          </div>
        ) : (
          <div className="p-6">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <img
                  src={details.Poster !== 'N/A' ? details.Poster : 'https://images.unsplash.com/photo-1489599849671-9bb5c72c9bb2?w=400&h=600&fit=crop'}
                  alt={details.Title}
                  className="w-full max-w-sm mx-auto rounded-xl shadow-lg"
                />
              </div>

              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <button
                    onClick={onToggleFavorite}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                      isFavorite
                        ? 'bg-red-500 text-white hover:bg-red-600'
                        : 'bg-gray-100 text-gray-700 hover:bg-red-500 hover:text-white'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
                    {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
                  </button>
                </div>

                {details.imdbRating && (
                  <div className="flex items-center gap-2">
                    <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                    <span className="text-xl font-bold">{details.imdbRating}/10</span>
                    <span className="text-gray-600">IMDb Rating</span>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-gray-500" />
                    <span><strong>Year:</strong> {details.Year}</span>
                  </div>
                  {details.Runtime && (
                    <div className="flex items-center gap-2">
                      <Clock className="w-5 h-5 text-gray-500" />
                      <span><strong>Runtime:</strong> {details.Runtime}</span>
                    </div>
                  )}
                  {details.Released && (
                    <div className="flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-gray-500" />
                      <span><strong>Released:</strong> {details.Released}</span>
                    </div>
                  )}
                  {details.Country && (
                    <div className="flex items-center gap-2">
                      <Globe className="w-5 h-5 text-gray-500" />
                      <span><strong>Country:</strong> {details.Country}</span>
                    </div>
                  )}
                </div>

                {details.Genre && (
                  <div>
                    <h4 className="font-semibold mb-2">Genres</h4>
                    <div className="flex flex-wrap gap-2">
                      {details.Genre.split(', ').map((genre) => (
                        <span
                          key={genre}
                          className="px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 text-sm rounded-full font-medium"
                        >
                          {genre}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {details.Plot && (
                  <div>
                    <h4 className="font-semibold mb-2">Plot</h4>
                    <p className="text-gray-700 leading-relaxed">{details.Plot}</p>
                  </div>
                )}

                {details.Director && (
                  <div>
                    <h4 className="font-semibold mb-1">Director</h4>
                    <p className="text-gray-700">{details.Director}</p>
                  </div>
                )}

                {details.Actors && (
                  <div>
                    <h4 className="font-semibold mb-1">Cast</h4>
                    <p className="text-gray-700">{details.Actors}</p>
                  </div>
                )}

                {details.Awards && details.Awards !== 'N/A' && (
                  <div className="flex items-start gap-2">
                    <Award className="w-5 h-5 text-yellow-500 mt-0.5" />
                    <div>
                      <h4 className="font-semibold mb-1">Awards</h4>
                      <p className="text-gray-700">{details.Awards}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
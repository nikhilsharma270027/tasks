const API_KEY = '22225a18'; // Free OMDB API key for demo purposes
const BASE_URL = 'https://www.omdbapi.com/';

export class OMDBApi {
  static async searchMovies(query: string, page: number = 1): Promise<any> {
    try {
      const response = await fetch(
        `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}&page=${page}&type=movie`
      );
      const data = await response.json();
      return data;
    } catch (error) {
      throw new Error('Failed to search movies');
    }
  }

  static async getMovieDetails(imdbID: string): Promise<any> {
    try {
      const response = await fetch(
        `${BASE_URL}?apikey=${API_KEY}&i=${imdbID}&plot=full`
      );
      const data = await response.json();
      return data;
    } catch (error) {
      throw new Error('Failed to get movie details');
    }
  }
}
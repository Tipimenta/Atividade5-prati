import axios from 'axios';

const API_KEY = process.env.REACT_APP_OMDB_API_KEY;

const API_URL = `https://www.omdbapi.com/?apikey=${API_KEY}`;

export const searchMovies = async (searchTerm, page = 1) => {
  try {
    const response = await axios.get(`${API_URL}&s=${searchTerm}&page=${page}`);
    if (response.data.Response === "True") {
      return {
        movies: response.data.Search,
        totalResults: parseInt(response.data.totalResults, 10),
      };
    } else {
      return { movies: [], totalResults: 0, error: response.data.Error };
    }
  } catch (error) {
    return { movies: [], totalResults: 0, error: 'Erro ao conectar com a API.' };
  }
};

export const getMovieDetails = async (movieId) => {
  try {
    const response = await axios.get(`${API_URL}&i=${movieId}`);
    if (response.data.Response === "True") {
      return response.data;
    } else {
      return { error: response.data.Error };
    }
  } catch (error) {
    return { error: 'Erro ao buscar detalhes do filme.' };
  }
};
import React, { useState, useEffect, useCallback } from "react";
import { searchMovies } from "../services/api";
import MovieCard from "../components/MovieCard";
import Modal from "../components/Modal";
import MovieDetails from "../components/MovieDetails";
import styles from "./Search.module.css";

const Search = () => {
 const [query, setQuery] = useState("");
 const [movies, setMovies] = useState([]);
 const [loading, setLoading] = useState(false);
 const [error, setError] = useState("");
 const [page, setPage] = useState(1);
 const [totalPages, setTotalPages] = useState(0);
 const [currentSearch, setCurrentSearch] = useState("");
 const [selectedMovieId, setSelectedMovieId] = useState(null);
 const [isInitialLoad, setIsInitialLoad] = useState(true);

 const handleSearch = useCallback(async (searchTerm, newPage = 1) => {
  if (!searchTerm) {
   setError("Por favor, digite algo para buscar.");
   return;
  }
  setLoading(true);
  setError("");
  setPage(newPage);
  const result = await searchMovies(searchTerm, newPage);
  setLoading(false);
  if (result.movies && result.movies.length > 0) {
   setMovies(result.movies);
   setTotalPages(Math.ceil(result.totalResults / 10));
   setCurrentSearch(searchTerm);
  } else {
   setMovies([]);
   setError(result.error || "Nenhum filme encontrado.");
  }
 }, []);

 useEffect(() => {
  const randomTerms = [
   "marvel",
   "star wars",
   "love",
   "future",
   "king",
   "space",
   "crime",
   "magic",
   "disney",
   "war",
   "car",
   "matrix",
   "life",
  ];
  const randomTerm =
   randomTerms[Math.floor(Math.random() * randomTerms.length)];
  const randomPage = Math.ceil(Math.random() * 10);
  handleSearch(randomTerm, randomPage);
 }, [handleSearch]);

 const handleSubmit = (e) => {
  e.preventDefault();
  setIsInitialLoad(false);
  handleSearch(query, 1);
 };

 const handlePageChange = (newPage) => {
  if (newPage > 0 && newPage <= totalPages) {
   handleSearch(currentSearch, newPage);
   window.scrollTo(0, 0);
  }
 };

 const handleOpenModal = (movieId) => {
  setSelectedMovieId(movieId);
 };
 const handleCloseModal = () => {
  setSelectedMovieId(null);
 };

 const moviesWithPosters = movies.filter(
  (movie) => movie && movie.Poster && movie.Poster !== "N/A"
 );

 return (
  <div className={`container ${styles.searchPage}`}>
   <form onSubmit={handleSubmit} className={styles.searchForm}>
    <input
     type="text"
     value={query}
     onChange={(e) => setQuery(e.target.value)}
     placeholder="Busque por um filme específico..."
    />
    <button type="submit" disabled={loading}>
     Buscar
    </button>
   </form>

   {loading && <div className="loading">Carregando...</div>}
   {error && !loading && <div className="error">{error}</div>}

   {movies.length > 0 && !loading && (
    <h2 className={styles.searchResultsTitle}>
     {isInitialLoad
      ? "Sugestões para você"
      : `Resultados para: "${currentSearch}"`}
    </h2>
   )}

   {moviesWithPosters.length > 0 && totalPages > 1 && (
    <div className={styles.pagination}>
     <button
      onClick={() => handlePageChange(page - 1)}
      disabled={page <= 1 || loading}
     >
      Anterior
     </button>
     <span>
      Página {page} de {totalPages}
     </span>
     <button
      onClick={() => handlePageChange(page + 1)}
      disabled={page >= totalPages || loading}
     >
      Próxima
     </button>
    </div>
   )}

   <div className={styles.moviesGrid}>
    {moviesWithPosters.map((movie) => (
     <MovieCard
      key={movie.imdbID}
      movie={movie}
      onCardClick={handleOpenModal}
     />
    ))}
   </div>

   <Modal isOpen={!!selectedMovieId} onClose={handleCloseModal}>
    {selectedMovieId && <MovieDetails movieId={selectedMovieId} />}
   </Modal>
  </div>
 );
};

export default Search;

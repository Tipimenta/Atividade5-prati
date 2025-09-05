import React, { useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import MovieCard from "../components/MovieCard";
import Modal from "../components/Modal";
import MovieDetails from "../components/MovieDetails";
import styles from "./Favorites.module.css";

const Favorites = () => {
 const [favorites] = useLocalStorage("favorites", []);
 const [selectedMovieId, setSelectedMovieId] = useState(null);

 const handleOpenModal = (movieId) => {
  setSelectedMovieId(movieId);
 };

 const handleCloseModal = () => {
  setSelectedMovieId(null);
 };

 const favoritesWithPosters = favorites.filter(
  (movie) => movie && movie.Poster && movie.Poster !== "N/A"
 );

 return (
  <div className={`container ${styles.favoritesPage}`}>
   <h2>Meus Filmes Favoritos</h2>

   {favoritesWithPosters.length === 0 ? (
    <p className={styles.emptyMessage}>
     Você ainda não adicionou nenhum filme aos favoritos.
    </p>
   ) : (
    <div className={styles.moviesGrid}>
     {favoritesWithPosters.map((movie) => (
      <MovieCard
       key={movie.imdbID}
       movie={movie}
       onCardClick={handleOpenModal}
      />
     ))}
    </div>
   )}

   <Modal isOpen={!!selectedMovieId} onClose={handleCloseModal}>
    {selectedMovieId && <MovieDetails movieId={selectedMovieId} />}
   </Modal>
  </div>
 );
};

export default Favorites;

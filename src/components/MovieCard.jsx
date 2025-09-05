import React from "react";
import styles from "./MovieCard.module.css";

const DEFAULT_PLACEHOLDER_IMAGE =
 "https://via.placeholder.com/200x300.png?text=Sem+Imagem";

const MovieCard = ({ movie, onCardClick }) => {

 const poster =
  movie.Poster === "N/A" ? DEFAULT_PLACEHOLDER_IMAGE : movie.Poster;


 const handleImageError = (e) => {
  e.target.onerror = null; 
  e.target.src = DEFAULT_PLACEHOLDER_IMAGE; 
 };

 return (
  <div className={styles.movieCard} onClick={() => onCardClick(movie.imdbID)}>
   <img
    src={poster}
    alt={`Pôster de ${movie.Title}`}
    onError={handleImageError}
   />
   <div className={styles.movieInfo}>
    <h3 className={styles.movieTitle}>{movie.Title}</h3>
    <p className={styles.movieYear}>{movie.Year}</p>
   </div>
  </div>
 );
};

export default MovieCard;

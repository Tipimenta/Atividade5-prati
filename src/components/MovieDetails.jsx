import React, { useState, useEffect, useMemo } from "react";
import { getMovieDetails } from "../services/api";
import { useLocalStorage } from "../hooks/useLocalStorage";
import styles from "./MovieDetails.module.css";

const MovieDetails = ({ movieId }) => {
 const [movie, setMovie] = useState(null);
 const [loading, setLoading] = useState(true);
 const [error, setError] = useState("");
 const [favorites, setFavorites] = useLocalStorage("favorites", []);

 useEffect(() => {
  setMovie(null);
  setLoading(true);
  setError("");

  const fetchDetails = async () => {
   const result = await getMovieDetails(movieId);
   if (result.error) {
    setError(result.error);
   } else {
    setMovie(result);
   }
   setLoading(false);
  };

  if (movieId) {
   fetchDetails();
  }
 }, [movieId]);

 const isFavorite = useMemo(
  () => favorites.some((fav) => fav.imdbID === movieId),
  [favorites, movieId]
 );

 const handleToggleFavorite = () => {
  if (isFavorite) {
   setFavorites(favorites.filter((fav) => fav.imdbID !== movieId));
  } else {
   const { Title, Year, imdbID, Poster } = movie;
   setFavorites([...favorites, { Title, Year, imdbID, Poster }]);
  }
 };

 if (loading) return <div className="loading">Carregando detalhes...</div>;
 if (error) return <div className="error">{error}</div>;
 if (!movie) return null;

 return (
  <div className={styles.detailsContent}>
   <img
    className={styles.detailsImage}
    src={movie.Poster}
    alt={`Pôster de ${movie.Title}`}
   />
   <div className={styles.detailsInfo}>
    <h1 className={styles.detailsTitle}>
     {movie.Title} ({movie.Year})
    </h1>
    <p className={styles.plot}>{movie.Plot}</p>
    <p>
     <strong>Diretor:</strong> {movie.Director}
    </p>
    <p>
     <strong>Elenco:</strong> {movie.Actors}
    </p>
    <p>
     <strong>Gênero:</strong> {movie.Genre}
    </p>
    <p>
     <strong>Avaliação IMDb:</strong> {movie.imdbRating} ⭐
    </p>
    <button onClick={handleToggleFavorite}>
     {isFavorite ? "Remover dos Favoritos" : "Adicionar aos Favoritos"}
    </button>
   </div>
  </div>
 );
};

export default MovieDetails;

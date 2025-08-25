// src/App.jsx
import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import './App.css';
import MovieList from "./component/MovieList";
import MovieListHeading from "./component/MovieListHeading";
import SearchBox from "./component/SearchBox";
import RemoveFavourites from "./component/RemoveFavourites";
import AddFvourites from "./component/AddFvourites"; // Fixed spelling

const App = () => {
  const [movies, setMovies] = useState([]);
  const [favourites, setFavourites] = useState([]);
  const [searchValue, setSearchValue] = useState('');

  const getMovieRequest = async () => {
    if (!searchValue) {
      setMovies([]); // Clear results when search is empty
      return;
    }

    const url = `https://www.omdbapi.com/?s=${searchValue}&apikey=ef99353b`;
    const response = await fetch(url);
    const responseJson = await response.json();

    if (responseJson.Search) {
      setMovies(responseJson.Search);
    } else {
      setMovies([]); // Clear if no results
    }
  };

  useEffect(() => {
    getMovieRequest();
    // Only trigger when searchValue changes
  }, [searchValue]);

  useEffect(() => {
    const movieFavourites = JSON.parse(
      localStorage.getItem('react-movie-app-favorites') || "[]"
    );
    setFavourites(movieFavourites);
  }, []);

  const saveToLocalStorage = (items) => {
    localStorage.setItem(
      'react-movie-app-favorites',
      JSON.stringify(items)
    );
  };

  const addFavouriteMovie = (movie) => {
    // Prevent duplicates
    if (!favourites.some(fav => fav.imdbID === movie.imdbID)) {
      const newList = [...favourites, movie];
      setFavourites(newList);
      saveToLocalStorage(newList);
    }
  };

  const removeFavouriteMovie = (movie) => {
    const newList = favourites.filter(
      (fav) => fav.imdbID !== movie.imdbID
    );
    setFavourites(newList);
    saveToLocalStorage(newList);
  };

  return (
    <div className="container-fluid movie-app">
      <div className="row d-flex align-items-center mt-4 mb-4">
        <MovieListHeading heading="Movies" />
        <SearchBox searchValue={searchValue} setSearchValue={setSearchValue} />
      </div>

      <div className="row">
        <MovieList
          movies={movies}
          handleFavouritesClick={addFavouriteMovie}
          FavouriteComponent={AddFvourites}
        />
      </div>

      <div className="row d-flex align-items-center mt-4 mb-4">
        <MovieListHeading heading="Favourites" />
      </div>

      <div className="row">
        <MovieList
          movies={favourites}
          handleFavouritesClick={removeFavouriteMovie}
          FavouriteComponent={RemoveFavourites}
        />
      </div>
    </div>
  );
};

export default App;

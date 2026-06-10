import { useEffect, useState, useContext } from "react";
import MovieCard from "./MovieCard";
import {updateLocalStorageWatchList, getWatchListFromLocalStorage} from '../utility/moviesUtility';
import MovieContext from "../context/MovieContext";
import { useSelector } from "react-redux";


export default function Movies() {
  const [watchList, setWatchList] = useState(getWatchListFromLocalStorage());
  // const {movieList} = useContext(MovieContext);
  const { movieList } = useSelector((store)=> store.movieState);


  const handleAddToWatchList = (movieToAdd) => {
    const updatedWatchList = [...watchList];
    updatedWatchList.push(movieToAdd);
    updateLocalStorageWatchList(updatedWatchList);
    setWatchList(updatedWatchList);
  };

  const handleRemoveFromWatchList = (movieToRemove) => {
    const updatedWatchList = watchList.filter((movie) => {
      return movie.id != movieToRemove.id;
    });
    updateLocalStorageWatchList(updatedWatchList);
    setWatchList(updatedWatchList);

  };

  const checkInWatchList = (id) => {
    for (let i = 0; i < watchList?.length; i++) {
      if (watchList[i].id == id) {
        return true;
      }
    }
    return false;
  };

  return (
    <section className="p-4">
      <h3 className="font-extrabold text-center p-4 text-3xl ">
        Trending Movies
      </h3>
      <div className="flex gap-8 flex-wrap justify-evenly">
        {movieList.map((movie) => {
          return (
            <MovieCard
              key={movie.id}
              movie={movie}
              handleAddToWatchList={handleAddToWatchList}
              handleRemoveFromWatchList={handleRemoveFromWatchList}
              isFav={checkInWatchList(movie.id)}
            />
          );
        })}
      </div>
    </section>
  );
}

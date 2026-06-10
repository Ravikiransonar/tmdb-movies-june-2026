import { useState } from "react";
import {
  getWatchListFromLocalStorage,
  basePath,
} from "../utility/moviesUtility";
import { ALL_GENRE, getGenreFromId, filterBasedOnGenre, filterBasedOnSearch } from "../utility/watchListUtility";

export default function WatchList() {
  const [watchList, setWatchList] = useState(getWatchListFromLocalStorage);
  const [selectedGenre, setSelectedGenre] = useState(ALL_GENRE);
  const [search, setSearch] = useState('');

  const genre_list = watchList.map((movie) => {
    return getGenreFromId(movie.genre_ids[0]);
  });

  const handleGenreSelect = (genre) => {
    setSelectedGenre(genre);
  };

  const uniqueGenre_list = new Set(genre_list);

  const handleSortAcc = ()=> {
    const watchListCopy = [...watchList];
    watchListCopy.sort((movie1, movie2)=> {
        return movie1.vote_average - movie2.vote_average
    })
    setWatchList(watchListCopy);
  }

  const handleSortDes = ()=> {
    const watchListCopy = [...watchList];
    watchListCopy.sort((movie1, movie2)=> {
        return movie2.vote_average - movie1.vote_average
    })
    setWatchList(watchListCopy);
  }

  return (
    <>
      <div className="flex flex-wrap gap-3 justify-center ">
        {[ALL_GENRE, ...uniqueGenre_list].map((genre) => {
          const isActive = genre === selectedGenre;
          const bgColor = isActive ? "bg-blue-400" : "bg-gray-400/50";
          return (
            <div
              className={`${bgColor} flex h-[3rem] w-[8rem] justify-center items-center rounded-lg text-white font-bold hover:cursor-pointer`}
              onClick={() => handleGenreSelect(genre)}
            >
              {genre}
            </div>
          );
        })}
      </div>

      <div className="flex justify-center my-10">
        <input
          placeholder="Search Movie"
          type="text"
          value={search}
          className="h-12 w-[18rem] px-4 bg-gray-200 outline-none"
          onChange={(e)=>setSearch(e.target.value)}

        />
      </div>

      <div className="border border-gray-200 rounded-lg m-5 shadow-md">
        <table className="w-full text-left bg-white text-sm text-gray-500">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-6 py-4">Name</th>
              <th>
                <div className="flex justify-center items-center">
                  <i className="fa-solid fa-arrow-up mx-1 hover:cursor-pointer" onClick={handleSortAcc}></i>
                  Ratings
                  <i className="fa-solid fa-arrow-down mx-1 hover:cursor-pointer" onClick={handleSortDes}></i>
                </div>
              </th>
              <th>Popularity</th>
              <th>Genre</th>
            </tr>
          </thead>
          <tbody>
            {filterBasedOnSearch(filterBasedOnGenre(watchList, selectedGenre), search).map((movie) => {
                return (
                  <tr>
                    <td className="flex items-center gap-4 px-6 py-4">
                      <img
                        className="h-24 w-40"
                        src={`${basePath}${movie.poster_path}`}
                      />
                      <p>{movie.title}</p>
                    </td>
                    <td className="pl-6 py-4">{movie.vote_average}</td>
                    <td className="pl-6 py-4">{movie.popularity}</td>
                    <td className="pl-2 py-4">
                      {getGenreFromId(movie.genre_ids[0])}
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </>
  );
}

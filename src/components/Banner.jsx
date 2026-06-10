import { urlToPosterPath } from "../utility/moviesutility";
import { useContext } from "react";
import MovieContext from "../context/MovieContext";

export default function Banner() {
  const {movieList} = useContext(MovieContext);
  const url = movieList[0].poster_path;
  const title = movieList[0].title;
  console.log(movieList);
  const posterPath = urlToPosterPath(url);

  return (
    <>
      <main className="relative">
        <img
          className="h-[70vh] w-screen object-fit"
          src={posterPath}
          alt="banner-image"
        />
        <p className="absolute bottom-2 w-full text-center  text-yellow-500 text-2xl">
          {title}
        </p>
      </main>
    </>
  );
}

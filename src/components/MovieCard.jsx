import { urlToPosterPath } from "../utility/moviesUtility";

export default function MovieCard({movie, handleAddToWatchList, handleRemoveFromWatchList, isFav}) {
  const {title, poster_path} = movie;
  const posterPath = urlToPosterPath(poster_path);


  return (
    <>
      <div className="relative h-80 w-60 rounded-2xl hover:scale-105 transition duration-300 cursor-pointer">
        {!isFav && (
          <div className="absolute text-2xl right-0 bg-gray-900/60 rounded-lg h-8 w-8 m-4 flex items-center justify-center" onClick={()=>handleAddToWatchList(movie)}>😍</div>
        )}

        {isFav && (
          <div className="absolute text-2xl right-0 bg-gray-900/60 rounded-lg h-8 w-8 m-4 flex items-center justify-center" onClick={()=>handleRemoveFromWatchList(movie)}>❌</div>
        )}
         
         
        <img
          className="h-full w-full rounded-2xl"
          src={posterPath}
          alt="banner-image"
        />
        <p className="absolute bottom-2 w-full font-bold text-center  text-yellow-500 text-2xl">
          {title}
        </p>
      </div>
    </>
  );
}

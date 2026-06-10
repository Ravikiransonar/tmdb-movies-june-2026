import { useState, useEffect } from "react";
import { useContext } from "react";
import axios from "axios";
import Banner from "../components/Banner";
import Movies from "../components/Movies";
import Pagination from "../components/Pagination";
import PaginationContext from "../context/PaginationContext";
import MovieContext from "../context/MovieContext";
import { useSelector, useDispatch } from "react-redux";
import moviesMiddleWare from "../redux/middleware/moviesMiddleWare";


export default function Home() {
  // const [movieList, setMovieList] = useState([]);
  // const { pageNo }  = useContext(PaginationContext);
  const dispatch = useDispatch();
  const { pageNo } = useSelector((store)=> store.paginationState);
  const { movieList, loading, error } = useSelector((store)=> store.movieState);

  

  // useEffect(() => {
  //   const fetchData = async () => {
  //     const res = await axios.get(
  //       `https://api.themoviedb.org/3/trending/movie/day?api_key=3aec63790d50f3b9fc2efb4c15a8cf99&language=en-US&page=${pageNo}`,
  //     );
  //     const updatedMovieList = res.data.results;
  //     setMovieList(updatedMovieList);
  //   };
  //   fetchData();
  // }, [pageNo]);

  useEffect(()=> {
    dispatch(moviesMiddleWare(pageNo));
  }, [pageNo])

  if(loading){
    return <h2 className="text-center text-2xl">Loading Movies ...</h2>
  }

  if(error){
    return <h2>OOPs... something went wrong</h2>
  }

  return (
    <>
      {movieList.length > 0 && (
        <div>
          <MovieContext.Provider value={{movieList}}>
            <Banner />
            <Movies />
          </MovieContext.Provider>
          <Pagination />
        </div>
      )}
    </>
  );
}

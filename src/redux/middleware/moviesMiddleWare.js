import moviesSlice from "../moviesSlice"
import axios from "axios";

const actions = moviesSlice.actions;

export default function moviesMiddleWare(pageNo) {
    return async function (dispatch) {
        try {
            dispatch(actions.moviesLoading());
            const res = await axios.get(
        `https://api.themoviedb.org/3/trending/movie/day?api_key=3aec63790d50f3b9fc2efb4c15a8cf99&language=en-US&page=${pageNo}`,
      );
            dispatch(actions.moviesData(res.data.results));
            
        }catch(error) {
            dispatch(actions.moviesError());
        }
    }
}
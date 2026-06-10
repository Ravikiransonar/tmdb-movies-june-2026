import { createSlice } from "@reduxjs/toolkit";

const moviesSlice = createSlice({
  name: "movieSlice",
  initialState: {
    movieList: [],
    error: false,
    loading: true,
  },
  reducers: {
    moviesLoading: (state) => {
      state.movieList = [];
      state.error = false;
      state.loading = true;
    },
    moviesError: (state) => {
      state.movieList = [];
      state.error = true;
      state.loading = false;
    },
    moviesData: (state, movieObj) => {
      state.movieList = movieObj.payload;
      state.error = false;
      state.loading = false;
    },
  },
});

export default moviesSlice;

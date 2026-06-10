import { configureStore } from "@reduxjs/toolkit";
import paginationSlice from "./paginationSlice";
import moviesSlice from "./moviesSlice";

const store = configureStore({
    reducer: {
        paginationState : paginationSlice.reducer,
        movieState: moviesSlice.reducer
    }
});

export default store;
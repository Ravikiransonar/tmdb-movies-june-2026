import { useState } from "react";
import Home from "./pages/Home";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import WatchList from "./pages/WatchList";
import Navbar from "./components/Navbar";
import PaginationContext from "./context/PaginationContext";
import { Provider } from "react-redux";
import store from "./redux/store";

export default function App() {
  const [pageNo, setPageNo] = useState(1);
  return (
    <BrowserRouter>
      <Provider store = {store}>
        <Navbar />
        <Routes>
          <Route
            path="/"
            element={
              <PaginationContext.Provider value={{ pageNo, setPageNo }}>
                <Home />
              </PaginationContext.Provider>
            }
          />
          <Route path="/watchlist" element={<WatchList />} />
        </Routes>
      </Provider>
    </BrowserRouter>
  );
}

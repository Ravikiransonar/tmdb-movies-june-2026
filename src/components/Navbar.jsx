import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex gap-4 items-center p-4">
      <img
        className="size-12 rounded-4xl"
        src="https://tmdb-movies-scaler.netlify.app/assets/Logo-CvOug6Os.png"
        alt="tmdb-logo"
      />
      <div className="font-extrabold flex gap-4 text-2xl  text-blue-500">
        <Link to="/">Movies</Link>
        <Link to="/watchlist">Watchlist</Link>
      </div>
    </nav>
  );
}

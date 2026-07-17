import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import MovieDetail from "./pages/MovieDetail.jsx";
import Booking from "./pages/Booking.jsx";
import MyTickets from "./pages/MyTickets.jsx";
import NotFound from "./pages/NotFound.jsx";
import "./styles/global.css";

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:movieId" element={<MovieDetail />} />
          <Route path="/book/:showId" element={<Booking />} />
          <Route path="/my-tickets" element={<MyTickets />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="app-footer">
        <div className="container app-footer__inner">
          <span>CineHouse &middot; Late shows, better seats.</span>
        </div>
      </footer>
    </div>
  );
}

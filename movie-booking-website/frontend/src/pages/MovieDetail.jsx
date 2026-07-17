import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api/client.js";
import "./MovieDetail.css";

export default function MovieDetail() {
  const { movieId } = useParams();
  const navigate = useNavigate();
  const [shows, setShows] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .getShowDetails()
      .then(setShows)
      .catch((e) => setError(e.message));
  }, []);

  const movieShows = useMemo(() => {
    if (!shows) return [];
    return shows.filter((s) => String(s.movieId) === movieId);
  }, [shows, movieId]);

  const movie = movieShows[0];

  const byTheatre = useMemo(() => {
    const map = new Map();
    for (const s of movieShows) {
      const key = `${s.theatreName} — ${s.city}`;
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(s);
    }
    return map;
  }, [movieShows]);

  if (error) {
    return (
      <div className="container detail-page">
        <div className="state-banner state-banner--error">
          Couldn't load showtimes — {error}.
        </div>
      </div>
    );
  }

  if (!shows) {
    return (
      <div className="container detail-page">
        <div className="skeleton" style={{ height: 160 }} />
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="container detail-page">
        <p className="empty-note">This film isn't currently scheduled.</p>
      </div>
    );
  }

  return (
    <div className="container detail-page">
      <span className="eyebrow">{movie.genre}</span>
      <h1 className="detail-title">{movie.title}</h1>
      <p className="detail-meta">
        {movie.language} &middot; {movie.durationMinutes} min
      </p>

      <div className="showtime-groups">
        {Array.from(byTheatre.entries()).map(([theatre, list]) => (
          <div className="showtime-group" key={theatre}>
            <h3 className="showtime-group__title">{theatre}</h3>
            <div className="showtime-list">
              {list.map((s) => {
                const soldOut = s.availableSeats === 0;
                return (
                  <button
                    key={s.showId}
                    className={"showtime" + (soldOut ? " showtime--soldout" : "")}
                    disabled={soldOut}
                    onClick={() => navigate(`/book/${s.showId}`)}
                  >
                    <span className="showtime__time">{formatTime(s.showTime)}</span>
                    <span className="showtime__price">₹{s.ticketPrice.toFixed(0)}</span>
                    <span className="showtime__seats">
                      {soldOut ? "Sold out" : `${s.availableSeats} left`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function formatTime(showTime) {
  // Expecting "YYYY-MM-DD HH:mm"; fall back to raw string if unparsable
  const parts = showTime.split(" ");
  return parts.length === 2 ? parts[1] : showTime;
}

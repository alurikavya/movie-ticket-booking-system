import { useEffect, useMemo, useState } from "react";
import { api } from "../api/client.js";
import TicketCard from "../components/TicketCard.jsx";
import "./Home.css";

export default function Home() {
  const [shows, setShows] = useState(null);
  const [error, setError] = useState("");
  const [city, setCity] = useState("All cities");

  useEffect(() => {
    api
      .getShowDetails()
      .then(setShows)
      .catch((e) => setError(e.message));
  }, []);

  const cities = useMemo(() => {
    if (!shows) return [];
    return ["All cities", ...new Set(shows.map((s) => s.city))];
  }, [shows]);

  const movies = useMemo(() => {
    if (!shows) return [];
    const filtered = city === "All cities" ? shows : shows.filter((s) => s.city === city);
    const byMovie = new Map();
    for (const s of filtered) {
      if (!byMovie.has(s.movieId)) {
        byMovie.set(s.movieId, { ...s, showCount: 0 });
      }
      byMovie.get(s.movieId).showCount += 1;
    }
    return Array.from(byMovie.values());
  }, [shows, city]);

  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <span className="eyebrow">Tonight's lineup</span>
          <h1 className="hero__title">
            The lights go down
            <br />
            at <span>eight fifteen.</span>
          </h1>
          <p className="hero__subtitle">
            Pick a film, pick a seat, skip the box-office line. Real seat
            availability, updated the moment someone else books.
          </p>

          {cities.length > 1 && (
            <div className="hero__filter" role="group" aria-label="Filter by city">
              {cities.map((c) => (
                <button
                  key={c}
                  className={"chip" + (c === city ? " chip--active" : "")}
                  onClick={() => setCity(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="container movie-grid-section">
        {error && (
          <div className="state-banner state-banner--error">
            Couldn't reach the box office API — {error}. Is the Spring Boot
            server running on port 8080?
          </div>
        )}

        {!shows && !error && (
          <div className="movie-grid">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="skeleton" style={{ height: 168 }} />
            ))}
          </div>
        )}

        {shows && movies.length === 0 && (
          <p className="empty-note">No shows scheduled for {city} right now.</p>
        )}

        {movies.length > 0 && (
          <div className="movie-grid">
            {movies.map((m) => (
              <TicketCard key={m.movieId} movie={m} showCount={m.showCount} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

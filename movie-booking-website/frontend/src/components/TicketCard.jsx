import { Link } from "react-router-dom";
import "./TicketCard.css";

// Deterministic gradient per movie so posters feel distinct without
// needing real artwork (also sidesteps using licensed poster images)
const PALETTES = [
  ["#7a1f2b", "#2a1220"],
  ["#1a2038", "#0a0d17"],
  ["#3a2a12", "#12162a"],
  ["#2b1a3a", "#0a0d17"],
  ["#123a2f", "#0a0d17"],
];

function paletteFor(id) {
  return PALETTES[id % PALETTES.length];
}

function initials(title) {
  return title
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export default function TicketCard({ movie, showCount }) {
  const [c1, c2] = paletteFor(movie.movieId);

  return (
    <Link to={`/movie/${movie.movieId}`} className="ticket-card">
      <div
        className="ticket-card__poster"
        style={{ background: `linear-gradient(155deg, ${c1}, ${c2})` }}
      >
        <span className="ticket-card__initials">{initials(movie.title)}</span>
        <span className="ticket-card__genre eyebrow">{movie.genre}</span>
      </div>

      <div className="ticket-card__perf" aria-hidden="true" />

      <div className="ticket-card__stub">
        <span className="ticket-card__admit">ADMIT ONE</span>
        <h3 className="ticket-card__title">{movie.title}</h3>
        <p className="ticket-card__meta">
          {movie.language} &middot; {movie.durationMinutes} min
        </p>
        <p className="ticket-card__shows">
          {showCount} show{showCount !== 1 ? "s" : ""} today
        </p>
      </div>
    </Link>
  );
}

import { useEffect, useState } from "react";
import { api } from "../api/client.js";
import "./MyTickets.css";

export default function MyTickets() {
  const [userName, setUserName] = useState(() => localStorage.getItem("cinehouse-name") || "");
  const [bookings, setBookings] = useState(null);
  const [error, setError] = useState("");
  const [cancellingId, setCancellingId] = useState(null);

  function loadBookings(name) {
    if (!name.trim()) return;
    setError("");
    api
      .getBookingsByUser(name.trim())
      .then(setBookings)
      .catch((e) => setError(e.message));
  }

  useEffect(() => {
    if (userName) loadBookings(userName);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function handleCancel(id) {
    setCancellingId(id);
    try {
      await api.cancelBooking(id);
      loadBookings(userName);
    } catch (e) {
      setError(e.message);
    } finally {
      setCancellingId(null);
    }
  }

  return (
    <div className="container tickets-page">
      <span className="eyebrow">Your bookings</span>
      <h1 className="tickets-title">My tickets</h1>

      <div className="tickets-search">
        <div className="field">
          <label htmlFor="lookup">Name used at checkout</label>
          <input
            id="lookup"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && loadBookings(userName)}
            placeholder="e.g. Priya Sharma"
          />
        </div>
        <button className="btn btn--primary" onClick={() => loadBookings(userName)}>
          Find bookings
        </button>
      </div>

      {error && <div className="state-banner state-banner--error">{error}</div>}

      {bookings && bookings.length === 0 && (
        <p className="empty-note">No bookings found for that name yet.</p>
      )}

      {bookings && bookings.length > 0 && (
        <div className="tickets-list">
          {bookings.map((b) => (
            <div className="ticket-row" key={b.id}>
              <div className="ticket-row__perf" aria-hidden="true" />
              <div className="ticket-row__info">
                <span className="ticket-row__show">Show #{b.showId}</span>
                <span className="ticket-row__meta">
                  {b.numberOfSeats} seat{b.numberOfSeats !== 1 ? "s" : ""} &middot; ₹
                  {b.totalAmount.toFixed(0)}
                </span>
              </div>
              <span className={"status status--" + b.status.toLowerCase()}>{b.status}</span>
              {b.status === "CONFIRMED" && (
                <button
                  className="btn btn--danger"
                  onClick={() => handleCancel(b.id)}
                  disabled={cancellingId === b.id}
                >
                  {cancellingId === b.id ? "Cancelling…" : "Cancel"}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

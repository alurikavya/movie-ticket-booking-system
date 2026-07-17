import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api/client.js";
import SeatMap from "../components/SeatMap.jsx";
import "./Booking.css";

export default function Booking() {
  const { showId } = useParams();
  const navigate = useNavigate();

  const [show, setShow] = useState(null);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(0);
  const [userName, setUserName] = useState(() => localStorage.getItem("cinehouse-name") || "");
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState(null);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    api
      .getShow(showId)
      .then(setShow)
      .catch((e) => setError(e.message));
  }, [showId]);

  async function handleConfirm() {
    setFormError("");
    if (!userName.trim()) {
      setFormError("Enter your name so we know whose seats these are.");
      return;
    }
    if (selected < 1) {
      setFormError("Pick at least one seat.");
      return;
    }

    setSubmitting(true);
    try {
      const booking = await api.createBooking(userName.trim(), Number(showId), selected);
      localStorage.setItem("cinehouse-name", userName.trim());
      setConfirmation(booking);
    } catch (e) {
      setFormError(e.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (error) {
    return (
      <div className="container booking-page">
        <div className="state-banner state-banner--error">
          Couldn't load this show — {error}.
        </div>
      </div>
    );
  }

  if (!show) {
    return (
      <div className="container booking-page">
        <div className="skeleton" style={{ height: 320 }} />
      </div>
    );
  }

  if (confirmation) {
    return (
      <div className="container booking-page">
        <div className="confirm-stub">
          <span className="eyebrow">Booking confirmed</span>
          <h1 className="confirm-stub__title">You're in, {confirmation.userName}.</h1>
          <div className="confirm-stub__row">
            <div>
              <span className="confirm-stub__label">Seats</span>
              <span className="confirm-stub__value">{confirmation.numberOfSeats}</span>
            </div>
            <div>
              <span className="confirm-stub__label">Total paid</span>
              <span className="confirm-stub__value">₹{confirmation.totalAmount.toFixed(0)}</span>
            </div>
            <div>
              <span className="confirm-stub__label">Booking ID</span>
              <span className="confirm-stub__value">#{confirmation.id}</span>
            </div>
          </div>
          <div className="confirm-stub__actions">
            <button className="btn btn--primary" onClick={() => navigate("/my-tickets")}>
              View my tickets
            </button>
            <button className="btn btn--ghost" onClick={() => navigate("/")}>
              Back to lineup
            </button>
          </div>
        </div>
      </div>
    );
  }

  const total = selected * show.ticketPrice;

  return (
    <div className="container booking-page">
      <span className="eyebrow">Show #{show.id}</span>
      <h1 className="booking-title">Choose your seats</h1>
      <p className="booking-sub">
        {show.availableSeats} of {show.totalSeats} seats available &middot; ₹
        {show.ticketPrice.toFixed(0)} each
      </p>

      <SeatMap
        totalSeats={show.totalSeats}
        availableSeats={show.availableSeats}
        selected={selected}
        onChange={setSelected}
      />

      <div className="booking-summary">
        <div className="field">
          <label htmlFor="userName">Your name</label>
          <input
            id="userName"
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            placeholder="e.g. Priya Sharma"
          />
        </div>

        <div className="booking-summary__total">
          <span>{selected} seat{selected !== 1 ? "s" : ""} selected</span>
          <strong>₹{total.toFixed(0)}</strong>
        </div>

        {formError && <div className="state-banner state-banner--error">{formError}</div>}

        <button className="btn btn--primary" onClick={handleConfirm} disabled={submitting}>
          {submitting ? "Booking…" : "Confirm booking"}
        </button>
      </div>
    </div>
  );
}

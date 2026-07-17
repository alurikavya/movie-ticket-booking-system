import "./SeatMap.css";

const SEATS_PER_ROW = 12;

// The backend tracks seats as a simple count, not individual seat IDs.
// This picker still gives a real auditorium feel: rows are lettered,
// and the count of clicked seats is what gets submitted.
function buildRows(totalSeats) {
  const rows = [];
  const rowCount = Math.ceil(totalSeats / SEATS_PER_ROW);
  let remaining = totalSeats;
  for (let r = 0; r < rowCount; r++) {
    const count = Math.min(SEATS_PER_ROW, remaining);
    rows.push({ label: String.fromCharCode(65 + r), count });
    remaining -= count;
  }
  return rows;
}

export default function SeatMap({ totalSeats, availableSeats, selected, onChange }) {
  const rows = buildRows(totalSeats);
  const takenCount = totalSeats - availableSeats;

  let seatIndex = 0;

  return (
    <div className="seat-map">
      <div className="seat-map__screen">
        <div className="seat-map__screen-curve" />
        <span className="eyebrow">Screen this way</span>
      </div>

      <div className="seat-map__rows">
        {rows.map((row) => (
          <div className="seat-map__row" key={row.label}>
            <span className="seat-map__row-label">{row.label}</span>
            <div className="seat-map__seats">
              {Array.from({ length: row.count }).map((_, i) => {
                const globalIndex = seatIndex++;
                const isTaken = globalIndex < takenCount;
                // Position of this seat among the *available* seats only
                const availableIndex = globalIndex - takenCount;
                const isSelected = !isTaken && availableIndex < selected;

                return (
                  <button
                    type="button"
                    key={i}
                    disabled={isTaken}
                    aria-pressed={isSelected}
                    aria-label={`Seat ${row.label}${i + 1}${isTaken ? " (taken)" : isSelected ? " (selected)" : " (available)"}`}
                    className={
                      "seat" +
                      (isTaken ? " seat--taken" : "") +
                      (isSelected ? " seat--selected" : "")
                    }
                    onClick={() => {
                      if (isTaken) return;
                      // Clicking a selected seat trims selection back to it;
                      // clicking an unselected seat extends selection to it.
                      onChange(isSelected ? availableIndex : availableIndex + 1);
                    }}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="seat-map__legend">
        <span><i className="seat seat--legend" /> Available</span>
        <span><i className="seat seat--legend seat--selected" /> Selected</span>
        <span><i className="seat seat--legend seat--taken" /> Taken</span>
      </div>
    </div>
  );
}

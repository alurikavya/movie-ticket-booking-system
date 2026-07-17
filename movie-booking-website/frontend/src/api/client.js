const BASE_URL = "http://localhost:8080/api";

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const body = await res.json();
      message = body.message || JSON.stringify(body.errors) || message;
    } catch {
      // response had no JSON body
    }
    throw new Error(message);
  }

  if (res.status === 204) return null;
  return res.json();
}

export const api = {
  getShowDetails: () => request("/shows/details"),
  getShow: (id) => request(`/shows/${id}`),
  getTheatres: () => request("/theatres"),

  createBooking: (userName, showId, numberOfSeats) =>
    request("/bookings", {
      method: "POST",
      body: JSON.stringify({ userName, showId, numberOfSeats }),
    }),

  cancelBooking: (id) =>
    request(`/bookings/${id}/cancel`, { method: "PUT" }),

  getBookingsByUser: (userName) =>
    request(`/bookings?userName=${encodeURIComponent(userName)}`),
};

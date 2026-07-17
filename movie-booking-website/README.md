# CineHouse — Movie Ticket Booking Website

Full-stack movie ticket booking app.

- **Backend:** Spring Boot 3 + H2 in-memory database (zero setup, preloaded sample data)
- **Frontend:** React 18 + Vite, custom design system (no UI kit, no template look)

```
movie-booking-website/
├── backend/     Spring Boot API (Java)
└── frontend/    React + Vite app
```

You run these as **two separate processes**, in two terminals.

---

## 1. Run the backend

```bash
cd backend
mvn spring-boot:run
```

Wait for the log to show sample data was loaded. The API is now live at
`http://localhost:8080`.

- Swagger UI: http://localhost:8080/swagger-ui.html
- H2 console: http://localhost:8080/h2-console (JDBC URL `jdbc:h2:mem:moviedb`, user `sa`, no password)

## 2. Run the frontend

Open a **second terminal**:

```bash
cd frontend
npm install
npm run dev
```

Open the URL it prints — normally **http://localhost:5173**

That's it. The frontend is already configured (via CORS on the backend,
and a hardcoded API base URL in `src/api/client.js`) to talk to the
backend on port 8080.

---

## What you get

- **Now Showing** — browsable grid of films as torn-ticket-stub cards, filterable by city
- **Showtimes** — pick a theatre and time for a film
- **Seat picker** — auditorium-style seat map with live availability
- **Booking confirmation** — styled as an actual ticket stub with your booking ID
- **My Tickets** — look up bookings by name, cancel anytime (seats are released back)

## Design notes

The visual identity is a "late-night cinema" theme, not a generic
AI-template look:

- **Color:** deep curtain-navy background, warm marquee-bulb amber accent,
  a velvet-red secondary for "sold out" / cancelled states
- **Type:** condensed poster-style display face (Big Shoulders Display) +
  a clean body face (Manrope) + monospace for data like prices, showtimes,
  and seat labels (JetBrains Mono) — like ticket-printer type
- **Signature element:** movie cards are literal ticket stubs with a
  perforated tear-line (built in pure CSS, no images), and the seat picker
  looks like a real auditorium with a glowing screen curve

## Troubleshooting

**Frontend shows "Couldn't reach the box office API"**
→ The backend isn't running, or isn't on port 8080. Check the first terminal.

**CORS error in the browser console**
→ Make sure the frontend is running on port 5173 (the default). If you
change the Vite port, update `allowedOrigins` in
`backend/src/main/java/com/example/movieticket/config/CorsConfig.java`.

**`mvn` or `npm` not recognized**
→ They aren't installed / not on PATH. Run `java -version`, `mvn -version`,
`node -version`, `npm -version` to check — install whichever is missing.

# Movie Ticket Booking System (Spring Boot + H2)

A ready-to-run backend for booking movie tickets. No external database
needed — it uses an in-memory H2 database that starts automatically with
the app and is preloaded with sample data.

## Requirements
- Java 17+
- Maven (or just use the included Maven Wrapper `./mvnw` if present)

Check your setup:
```bash
java -version
mvn -version
```

## How to run

From the project root (where `pom.xml` is):

```bash
mvn spring-boot:run
```

The app starts on **http://localhost:8080**

You should see a console message confirming sample data was loaded.

## Explore the API

- **Swagger UI** (interactive API docs, test endpoints from the browser):
  http://localhost:8080/swagger-ui.html

- **H2 Console** (view the database tables directly):
  http://localhost:8080/h2-console
  - JDBC URL: `jdbc:h2:mem:moviedb`
  - Username: `sa`
  - Password: *(leave blank)*

## Preloaded sample data
- 4 movies (Inception, 3 Idiots, Interstellar, RRR)
- 3 theatres (Hyderabad x2, Bengaluru x1)
- 4 shows linking movies to theatres with prices and seat counts

## API Endpoints

### Movies
| Method | Endpoint | Description |
|---|---|---|
| POST | /api/movies | Add a movie |
| GET | /api/movies | List all movies |
| GET | /api/movies/{id} | Get movie by id |
| PUT | /api/movies/{id} | Update movie |
| DELETE | /api/movies/{id} | Delete movie |

### Theatres
| Method | Endpoint | Description |
|---|---|---|
| POST | /api/theatres | Add a theatre |
| GET | /api/theatres | List all theatres (optional `?city=Hyderabad`) |
| GET | /api/theatres/{id} | Get theatre by id |
| PUT | /api/theatres/{id} | Update theatre |
| DELETE | /api/theatres/{id} | Delete theatre |

### Shows
| Method | Endpoint | Description |
|---|---|---|
| POST | /api/shows | Add a show |
| GET | /api/shows | List all shows (optional `?movieId=` or `?theatreId=`) |
| GET | /api/shows/{id} | Get show by id |
| PUT | /api/shows/{id} | Update show |
| DELETE | /api/shows/{id} | Delete show |

### Bookings
| Method | Endpoint | Description |
|---|---|---|
| POST | /api/bookings | Book tickets for a show |
| PUT | /api/bookings/{id}/cancel | Cancel a booking (restores seats) |
| GET | /api/bookings | List all bookings (optional `?userName=`) |
| GET | /api/bookings/{id} | Get booking by id |

## Example curl commands

**List all shows:**
```bash
curl http://localhost:8080/api/shows
```

**Book 2 tickets for show id 1:**
```bash
curl -X POST http://localhost:8080/api/bookings \
  -H "Content-Type: application/json" \
  -d '{"userName": "Rahul", "showId": 1, "numberOfSeats": 2}'
```

**Cancel booking id 1:**
```bash
curl -X PUT http://localhost:8080/api/bookings/1/cancel
```

**Add a new movie:**
```bash
curl -X POST http://localhost:8080/api/movies \
  -H "Content-Type: application/json" \
  -d '{"title": "Dune", "genre": "Sci-Fi", "language": "English", "durationMinutes": 155, "releaseDate": "2021-10-22"}'
```

## How overbooking is prevented
Booking a seat is wrapped in a database transaction that takes a
**pessimistic write lock** on the show row (`findByIdForUpdate`). If two
people try to book the last seat at the same time, the second request
waits for the first to finish, then sees the updated seat count — so
seats can never be oversold.

## Next steps you could add later
- Spring Security + JWT login (USER/ADMIN roles)
- Switch H2 → MySQL/PostgreSQL for persistent storage
- DTOs to separate API responses from entities
- Payment gateway integration (Razorpay/Stripe test mode)

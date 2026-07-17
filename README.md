# 🎬 Movie Ticket Booking System

A Full Stack Movie Ticket Booking System developed using **React.js** for the frontend and **Spring Boot** for the backend. This application allows users to browse movies, view movie details, select seats, and book tickets through a simple and user-friendly interface.

---

## 📌 Features

- User Registration
- User Login
- View Available Movies
- Movie Details
- Seat Selection
- Ticket Booking
- Booking Confirmation
- Responsive User Interface
- REST API Integration

---

## 🛠️ Technologies Used

### Frontend
- React.js
- HTML5
- CSS3
- JavaScript
- Bootstrap
- Axios
- React Router DOM

### Backend
- Spring Boot
- Java
- Maven
- REST APIs

### Database
- MySQL (Can be integrated)
- Temporary In-Memory Data (Current Version)

---

## 📂 Project Structure

```
Movie-Ticket-Booking-System
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── backend
│   ├── src
│   │   ├── controller
│   │   ├── model
│   │   ├── service
│   │   └── BackendApplication.java
│   ├── resources
│   │   └── application.properties
│   └── pom.xml
│
└── README.md
```

---

## ⚙️ Installation

### Clone the Repository

```bash
git clone https://github.com/your-username/Movie-Ticket-Booking-System.git
```

---

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

### Backend Setup

```bash
cd backend
./mvnw spring-boot:run
```

or

```bash
mvn spring-boot:run
```

Backend runs on:

```
http://localhost:8080
```

---

## 📌 REST APIs

### Movie APIs

| Method | Endpoint | Description |
|----------|----------------|----------------|
| GET | /movies | Get all movies |
| POST | /movies | Add a movie |
| PUT | /movies/{id} | Update movie |
| DELETE | /movies/{id} | Delete movie |

### Booking APIs

| Method | Endpoint | Description |
|----------|----------------|----------------|
| GET | /bookings | Get bookings |
| POST | /bookings | Book a ticket |

---

## 📸 Screens

- Home Page
- Login Page
- Register Page
- Movies Page
- Seat Selection Page
- Booking Page
- Confirmation Page

---

## 🎯 Future Enhancements

- MySQL Database Integration
- JWT Authentication
- Online Payment Gateway
- Admin Dashboard
- Email Notifications
- QR Code Ticket Generation
- Booking History
- Movie Search
- Theatre Management

---

## 👨‍💻 Developed By

**Kavya Aluri**

B.Tech Information Technology

---

## 📄 License

This project is developed for educational and learning purposes.

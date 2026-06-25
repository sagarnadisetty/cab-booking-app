# Cab Booking Application 🚖

A complete full-stack MERN (MongoDB, Express.js, React.js, Node.js) application that allows users to register, log in, request a cab, view estimated fares, and track their personal ride history in real-time. 

---

 🚀 Features

* **User Authentication:** Secure user signup and login utilizing JWT (JSON Web Tokens) and password hashing with `bcryptjs`.
* **Instant Ride Booking:** Users can input pickup and drop-off locations to instantly request a ride.
* **Dynamic Fare Estimation:** Simulates real-time fare calculations based on destinations.
* **Ride History Tracking:** Users can view a complete list of their past trips, including travel paths, statuses, and final costs.
* **Responsive Dashboard:** A clean, minimal user interface designed for both mobile and desktop screens.

---

🛠️ Tech Stack

* **Frontend:** React.js, Vite, Axios, HTML5, CSS3
* **Backend:** Node.js, Express.js
* **Database:** Cloud Database (MongoDB Atlas / Supabase Cluster)
* **Authentication:** JSON Web Tokens (JWT) & Bcrypt

---

## 📦 Project Structure

```text
cab-booking-app/
├── backend/
│   ├── config/          # Database connection file
│   ├── models/          # Mongoose database schemas (User.js, Ride.js)
│   ├── .env             # Private configuration variables
│   └── server.js        # Main entry point for Express API server
└── frontend/
    ├── src/
    │   ├── App.jsx      # Main application logic and UI views
    │   ├── index.css    # Clean global styling sheet
    │   └── main.jsx     # Vite setup file
    └── package.json

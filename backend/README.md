 Expense Tracker Backend

Backend API for a personal Expense Tracker application built using Node.js, Express, MongoDB, and JWT authentication.

 🚀 Features (Phase 1 & 2)

- Express server setup
- MongoDB connection using Mongoose
- User authentication (Register & Login)
- Password hashing
- JWT-based authentication
- Modular folder structure (controllers, routes, models, middleware)

 🛠 Tech Stack

- Node.js
- Express.js
- MongoDB + Mongoose
- JWT (JSON Web Tokens)
- bcryptjs
- dotenv
- cors

📁 Project Structure

backend/
├── config/
│ ├── db.js
│ └── jwt.js
├── controllers/
│ └── auth.controller.js
├── middleware/
│ └── auth.middleware.js
├── models/
│ └── User.js
├── routes/
│ └── auth.routes.js
├── server.js
├── package.json
├── .gitignore



 ▶️ Run Locally


npm install
npm run dev
Server will start at:http://localhost:5000

📌 API Endpoints
Auth Routes
POST /api/auth/register
POST /api/auth/login

🧱 Current Status
✔ Phase 1 – Backend Setup
✔ Phase 2 – User Authentication
⏳ Phase 3 – Expense & Transaction APIs (coming next)

👩‍💻 Author
Manpreet Kaur

# HRMS Project Scaffold

This is a minimal scaffold for a Human Resource Management System (HRMS) with:

- Backend: Node.js + Express + Sequelize (Postgres)
- Frontend: React (minimal, axios)
- Authentication (JWT + bcrypt)
- Employees and Teams models, with employee-team join table
- Logging model for audit trail

**How to run (development)**

1. Backend
- cd backend
- copy `.env.example` to `.env` and update DB credentials and JWT_SECRET
- npm install
- npm run dev

2. Frontend
- cd frontend
- npm install
- npm start

Note: This scaffold does not run migrations. Sequelize `sync()` is used for simple local development.

Files included:
- backend/src/* : express server, models, controllers, routes
- frontend/src/* : minimal React app with Login/Register/Employees


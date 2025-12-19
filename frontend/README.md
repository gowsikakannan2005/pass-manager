# Secure Notes Management Application

A full-stack MERN application for managing personal notes with JWT authentication.

## Features
- User registration and login with JWT authentication
- Password hashing with bcrypt
- Create, read, update, and delete notes
- User-specific notes (privacy ensured)
- Clean and responsive UI

## Tech Stack
- **Frontend**: React.js (Vite), React Router, Context API, Axios
- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Authentication**: JWT, bcrypt

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB installed and running

### Backend Setup
1. Navigate to backend folder:
   ```
   cd backend
   ```

2. Install dependencies (already done):
   ```
   npm install
   ```

3. Update `.env` file with your MongoDB URI and JWT secret

4. Start the server:
   ```
   npm run dev
   ```
   Server runs on http://localhost:5000

### Frontend Setup
1. Navigate to frontend folder:
   ```
   cd frontend
   ```

2. Install dependencies (already done):
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm run dev
   ```
   Frontend runs on http://localhost:5173

## API Endpoints

### Auth Routes
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user

### Note Routes (Protected)
- GET `/api/notes` - Get all user notes
- POST `/api/notes` - Create new note
- PUT `/api/notes/:id` - Update note
- DELETE `/api/notes/:id` - Delete note

## Project Structure

```
mern_project/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── .env
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── context/
    │   └── App.jsx
    └── package.json
```

## Usage
1. Register a new account
2. Login with your credentials
3. Add, edit, or delete notes
4. Logout when done

## Future Enhancements
- Pin important notes
- Color-coded notes
- Search functionality
- Rich text editor
- Cloud deployment

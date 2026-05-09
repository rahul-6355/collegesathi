# College Discovery Platform MVP

A full-stack web application to discover, compare, and predict college admissions.

## Tech Stack
- **Frontend**: React (Vite), JavaScript, Tailwind CSS, Zustand, React Router
- **Backend**: Node.js, Express, JavaScript, Mongoose
- **Database**: MongoDB

## Setup Instructions

### 1. Database Setup
Ensure you have a MongoDB database running locally (`mongodb://localhost:27017`) or use a cloud provider like MongoDB Atlas.
In the `backend` folder, rename `.env.example` to `.env` and set your `MONGO_URI`.
```env
MONGO_URI="mongodb://localhost:27017/college_db"
```

### 2. Backend Setup
Open a terminal and navigate to the `backend` folder:
```bash
cd backend
npm install

# Seed the MongoDB database with 30 mock colleges
npm run db:seed

# Start the backend server in dev mode (runs on http://localhost:5000)
npm run dev
```

### 3. Frontend Setup
Open another terminal and navigate to the `frontend` folder:
```bash
cd frontend
npm install

# Create .env file (already defaults to http://localhost:5000/api)
echo VITE_API_URL=http://localhost:5000/api > .env

# Start the Vite React dev server
npm run dev
```

## Features
- **College Listing & Search**: Browse 30 top Indian colleges, search by name, filter by state, fees, and course.
- **College Profile**: View details, placement statistics, courses, and student reviews.
- **Compare**: Compare up to 3 colleges side-by-side using the sticky Compare Bar.
- **JEE Rank Predictor**: Check which colleges you are eligible for based on previous year cutoffs.

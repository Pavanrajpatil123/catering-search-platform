# Catering Search Platform

A production-ready full-stack web application for discovering and filtering caterers by name, location, rating, cuisine, and pricing.

## Tech Stack

- Backend: Node.js, Express
- Frontend: Next.js (React)
- Database: JSON file (lightweight datastore with persistent file writes)
- HTTP Client: Axios
- Styling: Modern responsive CSS

## Project Structure

```text
catering-search-platform/
├── backend/
│   ├── config/
│   │   └── env.js
│   ├── controllers/
│   │   └── catererController.js
│   ├── data/
│   │   └── caterers.json
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── models/
│   │   └── catererModel.js
│   ├── routes/
│   │   └── catererRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── lib/
│   │   └── api.js
│   ├── pages/
│   │   ├── _app.js
│   │   ├── caterers.js
│   │   └── index.js
│   ├── styles/
│   │   └── globals.css
│   ├── .env.local.example
│   └── package.json
└── README.md
```

## Features

### Backend

- MVC architecture with dedicated `controllers`, `routes`, `models`, and `config`
- REST APIs for listing, reading, and creating caterers
- Robust request validation:
  - `name` and `location` required
  - `pricePerPlate` must be numeric
  - `rating` must be between `1` and `5`
- Error handling middleware for unknown routes and server errors
- CORS enabled for frontend integration
- Environment-based configuration using `dotenv`
- Seeded with 7 realistic dummy caterer records

### Frontend

- Next.js pages-based app with route at `/caterers`
- API integration through Axios using env-configured base URL
- Responsive grid of caterer cards showing:
  - Name
  - Location
  - Price per plate
  - Cuisines
  - Rating
- Real-time name search
- Min/Max price filtering
- UX states:
  - Loading state
  - Empty state
  - Error state

## Setup Guide

### 1. Clone and open the project

```bash
git clone <your-repo-url>
cd catering-search-platform
```

### 2. Setup backend

```bash
cd backend
npm install
```

Create `.env` in `backend/` using this template:

```env
PORT=5000
FRONTEND_URL=http://localhost:3000
```

Start backend server:

```bash
npm run dev
```

Backend runs at: `http://localhost:5000`

### 3. Setup frontend

Open a second terminal:

```bash
cd frontend
npm install
```

Create `.env.local` in `frontend/` using this template:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Start frontend server:

```bash
npm run dev
```

Frontend runs at: `http://localhost:3000`

## API Endpoints

Base URL: `http://localhost:5000/api`

- `GET /caterers` - Retrieve all caterers
- `GET /caterers/:id` - Retrieve single caterer by ID
- `POST /caterers` - Create a new caterer

### Sample POST Request

```bash
curl --request POST \
  --url http://localhost:5000/api/caterers \
  --header 'Content-Type: application/json' \
  --data '{
    "name": "Elite Gourmet Catering",
    "location": "Noida",
    "pricePerPlate": 880,
    "cuisines": ["North Indian", "Continental", "Desserts"],
    "rating": 4.6
  }'
```

## Deployment Instructions

### Backend (Render / Railway / VPS)

1. Deploy `backend/` as a Node service.
2. Set environment variables:
   - `PORT` (provided by host)
   - `FRONTEND_URL` (your deployed frontend URL)
3. Use start command: `npm start`

### Frontend (Vercel)

1. Deploy `frontend/` as a Next.js app.
2. Set `NEXT_PUBLIC_API_URL` to your deployed backend API URL, e.g.
   - `https://your-backend-domain.com/api`
3. Build command: `npm run build`
4. Start command: `npm start`

## Screenshots

Add screenshots here after deployment:

- Home page
- Caterers listing page
- Search and filter results

## Notes

- This implementation uses a JSON file datastore for quick setup and evaluation readiness.
- For production scale, replace the model layer with MongoDB + Mongoose while keeping the same controller/route contracts.

# ServiceHub - Internship Assignment

ServiceHub is a full-stack job and service request management app built for an internship assignment. It lets users browse requests, search and filter them, view details, create new requests, update status, edit entries, and delete requests.

## Features

- Browse all service requests in a clean dashboard
- Search by title, description, category, and location
- Filter by category and status
- View request details in a dedicated page
- Create, edit, update, and delete requests
- Seed the database with fresh dummy data

## Tech Stack

- Frontend: Next.js, React, TypeScript, Tailwind CSS
- Backend: Node.js, Express, TypeScript, MongoDB, Mongoose
- API client: Axios

## Project Structure

```text
backend/
  src/
    config/
    controllers/
    middleware/
    models/
    routes/
    seedJobs.ts
frontend/
  app/
  components/
  services/
```

## Prerequisites

- Node.js 18 or later
- MongoDB running locally or a MongoDB Atlas connection string

## Environment Setup

Create a `.env` file inside the `backend` folder with your MongoDB connection string:

```env
MONGO_URI=mongodb://localhost:27017/myapp
PORT=5000
```

If you use MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string.

## Installation

Install dependencies for both apps:

```bash
cd backend
npm install

cd ../frontend
npm install
```

## Run the Project

Start the backend:

```bash
cd backend
npm run dev
```

Start the frontend:

```bash
cd frontend
npm run dev
```

Open the app in your browser at:

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:5000/api/jobs`

## Seed the Database

To clear the `jobs` collection and insert fresh dummy data, run:

```bash
cd backend
npm run seed:jobs
```

This will remove all existing job records and insert a new set of sample requests with different categories, locations, and statuses.

## API Endpoints

- `GET /api/jobs` - get all jobs
- `GET /api/jobs/:id` - get a single job
- `POST /api/jobs` - create a job
- `PUT /api/jobs/:id` - update a job
- `DELETE /api/jobs/:id` - delete a job

## Notes

- The frontend uses `http://localhost:5000/api` as the API base URL.
- If you change the backend port, update `frontend/services/api.ts` accordingly.
- The dashboard data shown in the UI comes from the MongoDB `jobs` collection.

## Summary

This project demonstrates a practical CRUD workflow with filtering, responsive UI, form handling, and MongoDB persistence for a service request management system.
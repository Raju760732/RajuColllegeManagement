RajuCollegeManagement — Fully Deployable Demo Package
=====================================================

This package contains a demo-ready backend (SQLite) with 5 seeded students and a React frontend.
It is configured so you can run everything locally immediately, and also includes clear steps to deploy to Render (backend + Postgres) and Vercel (frontend).

Chosen public site name: **RajuCollegeManagement** (suggested frontend URL: https://rajucollegemanagement.vercel.app)

----------
Run locally (demo):
  1. Backend:
     cd backend
     npm install
     cp .env.example .env
     npm run seed
     npm run dev
  2. Frontend:
     cd frontend
     npm install
     cp .env.example .env
     npm start
  3. Open http://localhost:3000 and go to Students

Deploy to cloud (one-click-like steps):
  - Push this repository to GitHub (create a new repo and push main)
  - On Render: Create New Web Service -> connect repo -> root: backend -> build: npm install -> start: npm run start
    * Create a Render Postgres DB and copy the DATABASE_URL into the Web Service's env var DATABASE_URL
    * Set JWT_SECRET env var
  - On Vercel: Import Project -> root: frontend -> set env var REACT_APP_API_URL to your Render backend URL
  - Deploy and test.

Notes:
  - The demo backend uses SQLite so you can try it without creating a cloud DB.
  - For production, use Postgres on Render or Supabase and update DATABASE_URL accordingly.

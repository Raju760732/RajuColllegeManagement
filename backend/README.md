RajuCollegeManagement — Backend (demo)
=====================================

This backend runs with SQLite for an immediate demo. It has a seed script that creates 5 demo students.

Quick start (from backend folder):
  1. npm install
  2. cp .env.example .env
  3. npm run seed    # creates database.sqlite and demo records
  4. npm run dev     # or npm start

API Endpoints:
  GET /api/health
  GET /api/students

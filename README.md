# Internship API

Node.js + Express + SQLite se bana Internship Listing API.

## Features
- Frontend Form (index.html) se internship add karo
- GET /api/internships - Saari internships dekho
- POST /api/internships - Nayi internship add karo
- Server-side Validation - Title min 3 chars, Company/Location required
- Security - Secure Headers (X-Frame-Options, nosniff, XSS-Protection)
- Rate Limiting - 100 requests / 15 min per IP
- Body Limit - 10kb, SQL Injection safe (Parameterized Queries)

## Run Locally
npm install
npm start
Open http://localhost:3000

## API Example
POST /api/internships
{"title":"Web Dev Intern","company":"TechNova","location":"Remote","stipend":"10000","duration":"3 Months"}

## Live
Deploy on Render - Build: npm install, Start: npm start

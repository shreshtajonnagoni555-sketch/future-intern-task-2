# Project Setup Instructions

## Quick Start

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Update .env with your MongoDB URI
npm run dev
```

### 2. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
npm start
```

### 3. Access the Application
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## Project Features

✅ **Authentication**: JWT-based admin login  
✅ **Lead Management**: Create, read, update, delete leads  
✅ **Status Tracking**: Track leads through New → Contacted → Converted  
✅ **Notes Management**: Add and manage notes for each lead  
✅ **Follow-Up Tracking**: Schedule and track follow-ups  
✅ **Dashboard**: Real-time statistics and upcoming follow-ups  
✅ **Search & Filter**: Find leads by name, email, or source  
✅ **Pagination**: 10 leads per page  

## Tech Stack

- **Frontend**: React.js, React Router, Axios, Bootstrap
- **Backend**: Node.js, Express.js, MongoDB, JWT
- **Database**: MongoDB with Mongoose

## Database Schemas

### Lead
- name, email, phone, source
- status (New, Contacted, Converted)
- notes array, followUpDate
- timestamps

### Admin
- username, email, password (hashed)
- timestamps

## API Endpoints

### Auth
- POST /api/auth/register
- POST /api/auth/login

### Leads
- GET /api/leads (with pagination, filter, search)
- GET /api/leads/stats
- GET /api/leads/:id
- POST /api/leads
- PUT /api/leads/:id
- DELETE /api/leads/:id

### Notes
- POST /api/leads/:id/notes
- DELETE /api/leads/:id/notes/:noteId

## Pages

- Login Page (/login)
- Dashboard (/dashboard)
- Leads Management (/leads)
- Lead Details (modal)

See README.md and INSTALLATION_GUIDE.md for complete documentation.

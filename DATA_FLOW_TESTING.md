# Data Flow Testing Guide

## Complete Data Flow Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND (React)                         │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ Components (LoginPage, Dashboard, LeadsPage)         │   │
│  │    ↓                                                 │   │
│  │ API Service (services/api.js)                        │   │
│  │    ↓                                                 │   │
│  │ Axios Interceptor (adds JWT token)                   │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                          ↓
                  HTTP REQUEST
              (Frontend :3000 → Backend :5000)
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                    BACKEND (Express)                        │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ API Routes (authRoutes, leadRoutes)                  │   │
│  │    ↓                                                 │   │
│  │ Auth Middleware (JWT verification)                   │   │
│  │    ↓                                                 │   │
│  │ Controllers (authController, leadController)         │   │
│  │    ↓                                                 │   │
│  │ Models (Admin.js, Lead.js with schemas)              │   │
│  │    ↓                                                 │   │
│  │ MongoDB Query                                        │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                          ↓
                  MONGOOSE CONNECTION
              (Backend :5000 → MongoDB :27017)
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                  DATABASE (MongoDB)                         │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ Database: client-leads                               │   │
│  │  ├── Collections:                                    │   │
│  │  │   ├── admins (username, email, password)          │   │
│  │  │   └── leads (name, email, status, notes, etc)     │   │
│  │  │       └── notes array (nested documents)          │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

---

## Environment Setup

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/client-leads
JWT_SECRET=mysecretkey
PORT=5000
NODE_ENV=development
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

---

## Testing Checklist

### 1. Backend Setup ✅
```bash
cd backend
npm install
npm run dev
```
Expected: "Server running on port 5000" + "MongoDB Connected: localhost"

### 2. Frontend Setup ✅
```bash
cd frontend
npm install
npm start
```
Expected: App opens at http://localhost:3000

### 3. Registration Flow
- Go to `/login`
- Click "Register" or submit registration form
- Use: Email: `test@example.com`, Password: `test123`
- Backend checks: User doesn't exist → Hashes password → Saves to MongoDB
- Response: JWT token returned → Stored in localStorage
- Frontend: Redirects to dashboard

### 4. Login Flow  
- Use registered credentials
- Backend: Finds admin by email → Compares password with bcrypt
- Response: JWT token returned
- Frontend: Stores token → Updates auth context → Redirects to dashboard

### 5. Add Lead Flow
- Go to `/leads`
- Click "+ Add Lead"
- Fill form: Name, Email, Phone, Source
- Submit
- **Frontend → Backend**: POST request with JWT token
- **Backend**: Verify token → Create lead → Save to MongoDB
- **Frontend**: Receives lead data → Updates table
- **Database**: New lead document created

### 6. Get Leads Flow
- Dashboard loads → Calls `/api/leads/stats`
- **Frontend**: Axios intercepts → Adds JWT token
- **Backend**: Verify token → Count documents → Query database
- **Database**: Aggregation pipeline counts each status
- **Response**: Stats returned to frontend → Updates cards

### 7. Update Lead Status Flow
- Click status dropdown → Select "Contacted"
- **Frontend**: PUT request with JWT token
- **Backend**: Verify token → Find lead by ID → Update status → Save
- **Database**: Document updated with new status
- **Response**: Updated lead returned → Frontend re-fetches list

### 8. Add Note to Lead Flow
- Click on lead name → Details modal opens
- Type note → Click "Add Note"
- **Frontend**: POST request with JWT token
- **Backend**: Verify token → Find lead → Push note to notes array → Save
- **Database**: Document updated with nested note object
- **Response**: Updated lead with all notes → Frontend displays fresh notes

### 9. JWT Token Validation
- Token expires in 7 days (set in authController.js)
- After expiration, frontend receives 401 → Clears localStorage → Redirects to login
- **All protected routes** require valid JWT:
  - GET /api/leads
  - GET /api/leads/stats
  - POST /api/leads
  - PUT /api/leads/:id
  - DELETE /api/leads/:id
  - POST /api/leads/:id/notes
  - DELETE /api/leads/:id/notes/:noteId

---

## Common Issues & Solutions

### ❌ Frontend can't connect to backend
**Error**: CORS error or network error
**Solution**:
1. Verify backend is running: `http://localhost:5000/api/health`
2. Check frontend .env: `REACT_APP_API_URL=http://localhost:5000/api`
3. Restart frontend: `npm start`

### ❌ MongoDB connection failed
**Error**: `MongoError: connect ECONNREFUSED`
**Solution**:
1. Start MongoDB: `mongod` or check if running
2. Verify MONGODB_URI in backend .env
3. Check MongoDB is listening on port 27017

### ❌ Login returns "Invalid credentials"
**Error**: Password doesn't match
**Solution**:
1. Verify email exists in database
2. Check password is correct
3. Try registering a new account first

### ❌ Token expired error
**Error**: `401 Token is not valid`
**Solution**:
1. Clear localStorage: F12 → Application → Local Storage → Clear
2. Re-login to get new token

### ❌ Duplicate email error
**Error**: `Email already exists`
**Solution**:
1. Lead/Admin email must be unique
2. Check if email already exists: `db.leads.find({email: "test@example.com"})`
3. Use different email

---

## Full Request/Response Examples

### Example 1: User Registration

**Frontend → Backend**
```http
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "username": "admin",
  "email": "admin@example.com",
  "password": "password123"
}
```

**Backend → MongoDB**
```javascript
// 1. Check if admin exists
Admin.findOne({ $or: [{email}, {username}] })
// Returns: null (doesn't exist)

// 2. Create admin with hashed password
Admin.create({
  username: "admin",
  email: "admin@example.com",
  password: "hashed_password" // bcrypt hashed
})
// Saves to: db.admins collection
```

**Backend → Frontend**
```json
{
  "success": true,
  "message": "Admin registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "admin": {
    "id": "507f1f77bcf86cd799439011",
    "username": "admin",
    "email": "admin@example.com"
  }
}
```

**Frontend** 
```javascript
// localStorage.setItem('token', 'eyJ...')
// localStorage.setItem('admin', JSON.stringify(admin))
// AuthContext.login(admin, token)
// Navigate to /dashboard
```

---

### Example 2: Create Lead

**Frontend → Backend**
```http
POST http://localhost:5000/api/leads
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "source": "Website"
}
```

**Backend Processing**
```javascript
// 1. JWT Middleware - Verify token
jwt.verify(token, process.env.JWT_SECRET)
// Sets: req.admin = {id: "..."}

// 2. Validate input
if (!name || !email || !phone || !source) throw error

// 3. Create lead in MongoDB
Lead.create({
  name: "John Doe",
  email: "john@example.com",
  phone: "1234567890",
  source: "Website",
  status: "New", // default
  notes: [], // empty array
  followUpDate: null,
  createdAt: "2024-06-13T10:30:00Z",
  updatedAt: "2024-06-13T10:30:00Z"
})
```

**Backend → MongoDB**
```javascript
db.leads.insertOne({
  name: "John Doe",
  email: "john@example.com",
  phone: "1234567890",
  source: "Website",
  status: "New",
  notes: [],
  followUpDate: null,
  createdAt: ISODate("2024-06-13T10:30:00Z"),
  updatedAt: ISODate("2024-06-13T10:30:00Z")
})
// Returns: _id: ObjectId("507f1f77bcf86cd799439011")
```

**Backend → Frontend**
```json
{
  "success": true,
  "message": "Lead created successfully",
  "lead": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "source": "Website",
    "status": "New",
    "notes": [],
    "followUpDate": null,
    "createdAt": "2024-06-13T10:30:00Z",
    "updatedAt": "2024-06-13T10:30:00Z"
  }
}
```

**Frontend**
```javascript
// Update state: setLeads([...leads, newLead])
// Close modal
// Refetch leads with new pagination
```

---

### Example 3: Add Note to Lead

**Frontend → Backend**
```http
POST http://localhost:5000/api/leads/507f1f77bcf86cd799439011/notes
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

{
  "text": "Customer interested in premium plan"
}
```

**Backend → MongoDB**
```javascript
// 1. Find lead by ID
Lead.findById("507f1f77bcf86cd799439011")
// Returns: lead document with existing notes

// 2. Push new note to array
lead.notes.push({
  text: "Customer interested in premium plan",
  _id: ObjectId("507f1f77bcf86cd799439012"),
  createdAt: ISODate("2024-06-13T11:00:00Z")
})

// 3. Save updated document
lead.save()
```

**MongoDB State After**
```javascript
db.leads.findById("507f1f77bcf86cd799439011")
// Document now has:
{
  ...existing fields...
  notes: [
    {
      _id: ObjectId("507f1f77bcf86cd799439012"),
      text: "Customer interested in premium plan",
      createdAt: ISODate("2024-06-13T11:00:00Z")
    }
  ],
  updatedAt: ISODate("2024-06-13T11:00:00Z")
}
```

**Backend → Frontend**
```json
{
  "success": true,
  "message": "Note added successfully",
  "lead": { /* full lead with updated notes */ }
}
```

**Frontend**
```javascript
// setNotes(response.data.lead.notes)
// Display fresh notes with proper timestamps
```

---

## Debugging Commands

### Check Backend Connection
```bash
curl http://localhost:5000/api/health
```

### Check Database
```bash
mongosh
use client-leads
db.admins.find()
db.leads.find()
db.leads.countDocuments()
```

### Clear Database (for testing)
```bash
db.leads.deleteMany({})
db.admins.deleteMany({})
```

### Check Logs
- **Backend**: Check terminal running `npm run dev`
- **Frontend**: Open DevTools (F12) → Console tab
- **Errors**: Check Network tab in DevTools

---

## Success Indicators

✅ **Backend Ready**
- "Server running on port 5000"
- "MongoDB Connected: localhost"
- `/api/health` returns 200 OK

✅ **Frontend Ready**
- App opens at http://localhost:3000
- Login page loads
- No CORS errors in console

✅ **Data Flow Working**
- Can register admin
- Can login
- Can create leads
- Leads appear in table
- Can add notes
- Dashboard stats update
- Token works for all requests

---

## Data Persistence

All data is **permanently stored** in MongoDB:
- Leads persist across page refreshes
- Notes persist with proper timestamps
- Status changes are saved
- Tokens are generated fresh on each login
- Data is only deleted when explicitly deleted

---

**All issues have been fixed! Your CRM is now ready to use.** 🎉

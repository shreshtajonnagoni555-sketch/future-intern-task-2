# Installation Guide

Complete step-by-step guide to set up the Client Lead Management System.

## Prerequisites

Before you begin, ensure you have installed:
- **Node.js** (v14.0.0 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **MongoDB** - [Install locally](https://docs.mongodb.com/manual/installation/) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- **Git** (optional) - [Download](https://git-scm.com/)

## Step 1: Clone or Download the Project

### Option A: Using Git
```bash
git clone <repository-url>
cd client-lead-management
```

### Option B: Download ZIP
1. Download the project as ZIP
2. Extract to your desired location
3. Open terminal in the extracted folder

## Step 2: Backend Setup

### 2.1 Navigate to Backend Directory
```bash
cd backend
```

### 2.2 Install Dependencies
```bash
npm install
```

This will install:
- express
- mongoose
- dotenv
- bcryptjs
- jsonwebtoken
- cors
- nodemon (dev dependency)

### 2.3 Configure Environment Variables

Create a `.env` file in the backend folder:

```bash
# Linux/Mac
touch .env

# Windows
type nul > .env
```

Add the following configuration:

```env
# Database Configuration
MONGODB_URI=mongodb://localhost:27017/client-leads

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# Server Configuration
PORT=5000
NODE_ENV=development
```

**Important**: Change `JWT_SECRET` to a strong, random string in production.

### 2.4 Setup MongoDB

#### Option A: Local MongoDB Installation
1. **Download MongoDB Community Edition** from [mongodb.com](https://www.mongodb.com/try/download/community)
2. **Install** following the official guide for your OS
3. **Start MongoDB**:
   - **Windows**: MongoDB runs as a service by default
   - **Mac**: `brew services start mongodb-community`
   - **Linux**: `sudo systemctl start mongod`

4. **Verify connection**:
```bash
mongosh
```

#### Option B: MongoDB Atlas (Cloud)
1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster
4. Get your connection string: `mongodb+srv://username:password@cluster.mongodb.net/client-leads`
5. Update `MONGODB_URI` in `.env`

### 2.5 Create Admin User (Optional)

You can manually create an admin user in MongoDB:

```bash
mongosh
use client-leads

db.admins.insertOne({
  username: "admin",
  email: "admin@example.com",
  password: "$2a$10$..." // bcrypt hashed password (use the register endpoint instead)
})
```

**Recommended**: Use the `/api/auth/register` endpoint to create the first admin user.

### 2.6 Start Backend Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

Expected output:
```
Server running on port 5000
MongoDB Connected: localhost
```

Backend is now running at: `http://localhost:5000`

## Step 3: Frontend Setup

### 3.1 Navigate to Frontend Directory

In a new terminal:
```bash
cd frontend
```

### 3.2 Install Dependencies
```bash
npm install
```

This will install:
- react
- react-dom
- react-router-dom
- axios
- bootstrap
- react-bootstrap
- react-scripts

### 3.3 Configure Environment Variables

Create a `.env` file in the frontend folder:

```bash
# Linux/Mac
touch .env

# Windows
type nul > .env
```

Add the following configuration:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 3.4 Start Frontend Server

```bash
npm start
```

Expected output:
```
Compiled successfully!

You can now view client-lead-management-frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

Frontend will automatically open at: `http://localhost:3000`

## Step 4: Create Admin Account

1. Go to `http://localhost:3000/login`
2. Click the registration link or navigate to register
3. Fill in registration form:
   - **Username**: admin
   - **Email**: admin@example.com
   - **Password**: password123

4. After registration, you'll be logged in automatically

## Step 5: Verify Installation

### Backend Verification
```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "success": true,
  "message": "Server is running"
}
```

### Frontend Verification
1. Open `http://localhost:3000`
2. You should see the login page
3. Login with your credentials
4. You should see the dashboard

## Troubleshooting

### Port Already in Use

#### Backend (Port 5000)
```bash
# Find process using port 5000
lsof -i :5000  # Mac/Linux
netstat -ano | findstr :5000  # Windows

# Kill the process
kill -9 <PID>  # Mac/Linux
taskkill /PID <PID> /F  # Windows

# Or change PORT in .env to 5001, 5002, etc.
```

#### Frontend (Port 3000)
```bash
# The app will prompt to use port 3001
# Just accept by pressing 'y'
```

### MongoDB Connection Error

**Error**: `MongoError: connect ECONNREFUSED`

**Solutions**:
1. Check if MongoDB is running
2. Verify MONGODB_URI in `.env`
3. Check MongoDB firewall settings
4. Use MongoDB Atlas instead of local instance

### CORS Error

**Error**: `Access to XMLHttpRequest blocked by CORS policy`

**Solutions**:
1. Ensure backend is running
2. Check REACT_APP_API_URL in frontend `.env`
3. Verify backend has CORS enabled (it does by default)

### Module Not Found

**Error**: `Cannot find module 'express'`

**Solutions**:
```bash
# Ensure you're in the correct directory
cd backend  # or cd frontend

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Token/Authentication Issues

**Error**: `401 Unauthorized` or `Invalid Token`

**Solutions**:
1. Clear browser localStorage: Press F12 → Application → Local Storage → Clear
2. Re-login
3. Verify JWT_SECRET matches in backend `.env`
4. Check token expiration (7 days)

## Production Deployment

### Before Deploying

1. Change `JWT_SECRET` to a strong random string
2. Set `NODE_ENV=production`
3. Use proper MongoDB instance (MongoDB Atlas)
4. Update CORS settings for your domain
5. Use environment variables, not hardcoded values

### Deploy Backend

Options:
- **Heroku**: [Deployment Guide](https://devcenter.heroku.com/articles/deploying-nodejs)
- **Railway**: [Railway Docs](https://railway.app/docs)
- **Render**: [Render Docs](https://render.com/docs)
- **DigitalOcean**: [DigitalOcean Guide](https://www.digitalocean.com/community/tutorials/how-to-deploy-a-node-js-application-to-ubuntu-22-04)

### Deploy Frontend

Options:
- **Vercel**: [Vercel Deployment](https://vercel.com/docs/frameworks/nextjs) (Easiest for React)
- **Netlify**: [Netlify Deploy](https://docs.netlify.com/sites/overview/)
- **GitHub Pages**: [GH Pages Guide](https://create-react-app.dev/deployment/#github-pages)
- **AWS S3**: [S3 Deployment](https://docs.aws.amazon.com/AmazonS3/latest/userguide/HostingWebsiteOnS3Setup.html)

## Development Workflow

### Starting Development

Terminal 1 (Backend):
```bash
cd backend
npm run dev
```

Terminal 2 (Frontend):
```bash
cd frontend
npm start
```

### Making Changes

- **Backend changes**: Auto-reload with nodemon
- **Frontend changes**: Auto-reload by React development server
- **Browser auto-refresh**: Enabled by default

### Database Debugging

```bash
mongosh
use client-leads

# View collections
db.leads.find()
db.admins.find()

# Count documents
db.leads.countDocuments()

# Delete all leads (be careful!)
db.leads.deleteMany({})
```

## Need Help?

1. Check the main [README.md](README.md)
2. Check [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
3. Review error messages in terminal
4. Check browser console (F12) for errors
5. Verify all prerequisites are installed

## Next Steps

After successful installation:
1. ✅ Login to the application
2. ✅ Add a test lead
3. ✅ Update lead status
4. ✅ Add notes to a lead
5. ✅ Set follow-up dates
6. ✅ Explore dashboard statistics

---

**Installation Complete! 🎉**

You can now start using the Lead Management CRM system.

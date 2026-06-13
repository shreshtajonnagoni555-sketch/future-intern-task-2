# Client Lead Management System (Mini CRM)

A professional web-based CRM application that helps businesses manage leads generated from website contact forms. Admins can view leads, update their status, add notes, and track follow-ups.

## 🎯 Project Overview

This full-stack CRM application demonstrates a complete business workflow for lead management, featuring:
- **Lead Management**: Add, view, update, and delete leads
- **Status Tracking**: Track leads through New → Contacted → Converted
- **Notes Management**: Add and manage notes for each lead
- **Follow-Up Tracking**: Schedule and track follow-ups
- **Dashboard Analytics**: View real-time statistics
- **Authentication**: Secure admin login with JWT tokens

## 🛠 Tech Stack

### Frontend
- **React.js** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Bootstrap** - CSS framework
- **React Bootstrap** - Component library

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password encryption

## 📁 Project Structure

```
client-lead-management/
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navigation.js
│   │   │   ├── ProtectedRoute.js
│   │   │   └── ...
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── pages/
│   │   │   ├── LoginPage.js
│   │   │   ├── DashboardPage.js
│   │   │   └── LeadsPage.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── ...
│   ├── package.json
│   └── .env.example
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── leadController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── Lead.js
│   │   └── Admin.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── leadRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── API_DOCUMENTATION.md
├── INSTALLATION_GUIDE.md
└── README.md
```

## 📊 Database Schema

### Lead Model
```javascript
{
  name: String (required),
  email: String (required, unique),
  phone: String (required),
  source: String (required),
  status: String (enum: ["New", "Contacted", "Converted"], default: "New"),
  notes: [{
    text: String,
    createdAt: Date
  }],
  followUpDate: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Admin Model
```javascript
{
  username: String (required, unique),
  email: String (required, unique),
  password: String (required, hashed),
  createdAt: Date,
  updatedAt: Date
}
```

## ✨ Key Features

### 🔐 Authentication
- Secure admin registration and login
- JWT token-based authentication
- Password encryption with bcryptjs
- Protected routes

### 📊 Dashboard
- Total leads count
- New leads count
- Contacted leads count
- Converted leads count
- Upcoming follow-ups list

### 👥 Lead Management
- **Add Lead**: Create new leads with name, email, phone, and source
- **Lead List**: View all leads with pagination (10 per page)
- **Search**: Search leads by name, email, or source
- **Filter**: Filter leads by status (New, Contacted, Converted)
- **Update Status**: Change lead status with dropdown
- **Delete Lead**: Remove leads from the system

### 📝 Notes Management
- Add notes to leads
- View complete note history with timestamps
- Delete notes
- Inline note editing

### 📅 Follow-Up Tracking
- Set follow-up dates for leads
- View upcoming follow-ups on dashboard
- Manage follow-up reminders

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or cloud instance)

### Backend Setup

1. **Navigate to backend directory**
```bash
cd backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
```bash
# Copy .env.example to .env
cp .env .env

# Edit .env with your settings
# MONGODB_URI=mongodb://localhost:27017/client-leads
# JWT_SECRET=your_secret_key
# PORT=5000
```

4. **Start MongoDB** (if running locally)
```bash
mongod
```

5. **Run backend server**
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
```bash
# Copy .env.example to .env
cp .env.example .env

# Edit .env
# REACT_APP_API_URL=http://localhost:5000/api
```

4. **Start development server**
```bash
npm start
```

Frontend will run on `http://localhost:3000`

## 🔑 Demo Credentials

For testing the application, use these credentials:

**Email**: admin@example.com  
**Password**: password123

> Note: First, register an admin account at `/api/auth/register` endpoint or create one manually in the database.

## 📡 API Endpoints

### Authentication
```
POST /api/auth/register     - Register new admin
POST /api/auth/login        - Admin login
```

### Leads Management
```
GET    /api/leads                 - Get all leads (with pagination, filtering, search)
GET    /api/leads/stats           - Get dashboard statistics
GET    /api/leads/:id             - Get single lead
POST   /api/leads                 - Create new lead
PUT    /api/leads/:id             - Update lead (status, followUpDate)
DELETE /api/leads/:id             - Delete lead
```

### Notes Management
```
POST   /api/leads/:id/notes       - Add note to lead
DELETE /api/leads/:id/notes/:noteId - Delete note from lead
```

## 🎨 Frontend Pages

### Login Page (`/login`)
- Admin email and password login
- Error handling
- Responsive design

### Dashboard Page (`/dashboard`)
- **Statistics Cards**: Total, New, Contacted, Converted leads
- **Upcoming Follow-Ups**: List of leads with scheduled follow-ups
- **Real-time Updates**: Instant statistics updates

### Leads Page (`/leads`)
- **Search Bar**: Find leads by name, email, or source
- **Status Filter**: Filter by New, Contacted, or Converted
- **Leads Table**: 
  - Columns: Name, Email, Phone, Source, Status, Created Date, Actions
  - Inline status update
  - Delete button
  - Click name to view details
- **Pagination**: 10 leads per page
- **Add Lead Modal**: Create new leads with form

### Lead Details Modal
- Lead full information
- Notes history with timestamps
- Add new note
- Delete note functionality

## 🔄 Workflow

1. **Login**: Admin logs in with credentials
2. **Dashboard**: View lead statistics and upcoming follow-ups
3. **Add Leads**: Create new leads from website inquiries
4. **Manage Status**: Update lead status as they progress through the pipeline
5. **Add Notes**: Track communication and next steps with notes
6. **Schedule Follow-Ups**: Set follow-up dates and reminders
7. **Track Progress**: Monitor converted leads and pipeline health

## 📋 Features Demonstrated

✅ **React.js Development**
- Hooks (useState, useEffect, useContext)
- Context API for state management
- React Router for navigation
- Component composition
- Bootstrap integration

✅ **Node.js & Express APIs**
- RESTful API design
- Middleware implementation
- Error handling
- CORS handling
- Request validation

✅ **MongoDB Integration**
- Schema design with Mongoose
- CRUD operations
- Indexing (unique emails)
- Nested documents (notes)
- Date handling

✅ **Authentication & Security**
- JWT token generation and verification
- Password hashing with bcryptjs
- Protected routes
- Token persistence in localStorage

✅ **Full-Stack Concepts**
- Client-server architecture
- API consumption from frontend
- State management
- Data persistence
- Real-time updates

## 🐛 Troubleshooting

### Backend won't connect to MongoDB
- Ensure MongoDB is running
- Check MONGODB_URI in .env
- Verify MongoDB permissions

### CORS errors
- Backend has CORS enabled
- Check API_URL in frontend .env
- Ensure both servers are running

### Frontend can't reach backend
- Verify backend is running on port 5000
- Check REACT_APP_API_URL in .env
- Check network connectivity

### JWT token errors
- Verify JWT_SECRET matches between frontend and backend
- Check token expiration
- Clear localStorage and re-login

## 📚 Additional Resources

- [MongoDB Documentation](https://docs.mongodb.com/)
- [Express.js Documentation](https://expressjs.com/)
- [React.js Documentation](https://react.dev/)
- [Bootstrap Documentation](https://getbootstrap.com/)

## 📈 Future Enhancements

- Email notifications for follow-ups
- User role management (Admin, Manager, Agent)
- Lead scoring and analytics
- Report generation (PDF export)
- Calendar integration
- Real-time notifications
- Advanced filtering and custom fields
- Lead source analytics

## 🎓 Learning Outcomes

This project is suitable for:
- **Internship Applications**: Demonstrates full-stack capabilities
- **Portfolio Showcase**: Real-world CRM application
- **LinkedIn Projects**: Professional business application
- **Interview Preparation**: Complete project walkthrough

## 📝 License

MIT License

## 👨‍💻 Author

Created as a professional CRM project for portfolio and internship applications.

---

**Happy Coding! 🚀**

For questions or improvements, feel free to contribute or open an issue.

# API Documentation

Complete API reference for the Client Lead Management System backend.

## Base URL

```
http://localhost:5000/api
```

## Authentication

### JWT Token
All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

### Token Expiration
- Tokens expire after **7 days**
- After expiration, user must login again

## Response Format

All API responses follow this format:

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description"
}
```

---

## Endpoints

### Authentication Endpoints

#### Register Admin
**POST** `/auth/register`

Create a new admin account.

**Request Body:**
```json
{
  "username": "admin",
  "email": "admin@example.com",
  "password": "password123"
}
```

**Response (201 Created):**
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

**Errors:**
- `400` - Missing fields or admin already exists
- `500` - Server error

---

#### Login Admin
**POST** `/auth/login`

Authenticate admin and receive JWT token.

**Request Body:**
```json
{
  "email": "admin@example.com",
  "password": "password123"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "admin": {
    "id": "507f1f77bcf86cd799439011",
    "username": "admin",
    "email": "admin@example.com"
  }
}
```

**Errors:**
- `400` - Missing email or password
- `401` - Invalid credentials
- `500` - Server error

---

### Leads Endpoints

#### Get Dashboard Statistics
**GET** `/leads/stats` ⚠️ **Protected**

Get lead statistics for dashboard.

**Response (200 OK):**
```json
{
  "success": true,
  "stats": {
    "total": 50,
    "newLeads": 20,
    "contacted": 15,
    "converted": 15
  },
  "upcomingFollowUps": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "1234567890",
      "source": "Website",
      "status": "New",
      "followUpDate": "2024-06-20T10:00:00Z",
      "notes": [],
      "createdAt": "2024-06-13T00:00:00Z",
      "updatedAt": "2024-06-13T00:00:00Z"
    }
  ]
}
```

**Errors:**
- `401` - Not authenticated
- `500` - Server error

---

#### Get All Leads
**GET** `/leads` ⚠️ **Protected**

Retrieve all leads with optional filtering, searching, and pagination.

**Query Parameters:**
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| page | integer | 1 | Page number |
| limit | integer | 10 | Leads per page |
| status | string | - | Filter by status (New, Contacted, Converted) |
| search | string | - | Search by name, email, or source |

**Examples:**
```
GET /leads
GET /leads?page=2&limit=20
GET /leads?status=New
GET /leads?search=john
GET /leads?status=Contacted&page=1
```

**Response (200 OK):**
```json
{
  "success": true,
  "leads": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "1234567890",
      "source": "Website",
      "status": "New",
      "notes": [
        {
          "_id": "507f1f77bcf86cd799439012",
          "text": "Interested in premium plan",
          "createdAt": "2024-06-13T10:30:00Z"
        }
      ],
      "followUpDate": null,
      "createdAt": "2024-06-13T00:00:00Z",
      "updatedAt": "2024-06-13T00:00:00Z"
    }
  ],
  "pagination": {
    "total": 50,
    "page": 1,
    "limit": 10,
    "pages": 5
  }
}
```

**Errors:**
- `401` - Not authenticated
- `500` - Server error

---

#### Get Single Lead
**GET** `/leads/:id` ⚠️ **Protected**

Retrieve a specific lead by ID.

**URL Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| id | string | Lead MongoDB ID |

**Response (200 OK):**
```json
{
  "success": true,
  "lead": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "source": "Website",
    "status": "New",
    "notes": [],
    "followUpDate": null,
    "createdAt": "2024-06-13T00:00:00Z",
    "updatedAt": "2024-06-13T00:00:00Z"
  }
}
```

**Errors:**
- `401` - Not authenticated
- `404` - Lead not found
- `500` - Server error

---

#### Create Lead
**POST** `/leads` ⚠️ **Protected**

Create a new lead.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "source": "Website"
}
```

**Response (201 Created):**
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
    "createdAt": "2024-06-13T00:00:00Z",
    "updatedAt": "2024-06-13T00:00:00Z"
  }
}
```

**Required Fields:**
- `name` - Lead name
- `email` - Unique email address
- `phone` - Phone number
- `source` - Lead source (Website, Referral, LinkedIn, etc.)

**Errors:**
- `400` - Missing required fields or email already exists
- `401` - Not authenticated
- `500` - Server error

---

#### Update Lead
**PUT** `/leads/:id` ⚠️ **Protected**

Update lead status or follow-up date.

**URL Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| id | string | Lead MongoDB ID |

**Request Body:**
```json
{
  "status": "Contacted",
  "followUpDate": "2024-06-20T10:00:00Z"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Lead updated successfully",
  "lead": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "source": "Website",
    "status": "Contacted",
    "notes": [],
    "followUpDate": "2024-06-20T10:00:00Z",
    "createdAt": "2024-06-13T00:00:00Z",
    "updatedAt": "2024-06-13T10:30:00Z"
  }
}
```

**Valid Status Values:**
- `New`
- `Contacted`
- `Converted`

**Errors:**
- `401` - Not authenticated
- `404` - Lead not found
- `500` - Server error

---

#### Delete Lead
**DELETE** `/leads/:id` ⚠️ **Protected**

Delete a lead permanently.

**URL Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| id | string | Lead MongoDB ID |

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Lead deleted successfully"
}
```

**Errors:**
- `401` - Not authenticated
- `404` - Lead not found
- `500` - Server error

---

### Notes Endpoints

#### Add Note to Lead
**POST** `/leads/:id/notes` ⚠️ **Protected**

Add a new note to a lead.

**URL Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| id | string | Lead MongoDB ID |

**Request Body:**
```json
{
  "text": "Called customer on 15 June. Interested in Premium Plan. Follow up next week."
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Note added successfully",
  "lead": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "source": "Website",
    "status": "New",
    "notes": [
      {
        "_id": "507f1f77bcf86cd799439012",
        "text": "Called customer on 15 June. Interested in Premium Plan. Follow up next week.",
        "createdAt": "2024-06-13T10:30:00Z"
      }
    ],
    "followUpDate": null,
    "createdAt": "2024-06-13T00:00:00Z",
    "updatedAt": "2024-06-13T10:30:00Z"
  }
}
```

**Required Fields:**
- `text` - Note content

**Errors:**
- `400` - Missing note text
- `401` - Not authenticated
- `404` - Lead not found
- `500` - Server error

---

#### Delete Note from Lead
**DELETE** `/leads/:id/notes/:noteId` ⚠️ **Protected**

Delete a note from a lead.

**URL Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| id | string | Lead MongoDB ID |
| noteId | string | Note MongoDB ID |

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Note deleted successfully",
  "lead": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "source": "Website",
    "status": "New",
    "notes": [],
    "followUpDate": null,
    "createdAt": "2024-06-13T00:00:00Z",
    "updatedAt": "2024-06-13T10:35:00Z"
  }
}
```

**Errors:**
- `401` - Not authenticated
- `404` - Lead or note not found
- `500` - Server error

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid input or missing fields |
| 401 | Unauthorized - Missing or invalid token |
| 404 | Not Found - Resource not found |
| 500 | Server Error - Internal server error |

---

## Error Examples

### Missing Required Field
```json
{
  "success": false,
  "message": "Please provide all required fields"
}
```

### Invalid Credentials
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

### Duplicate Email
```json
{
  "success": false,
  "message": "Email already exists"
}
```

### Not Authenticated
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

---

## Example API Usage

### Using Curl

**Register:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "email": "admin@example.com",
    "password": "password123"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "password123"
  }'
```

**Get All Leads:**
```bash
curl -X GET http://localhost:5000/api/leads \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Create Lead:**
```bash
curl -X POST http://localhost:5000/api/leads \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "source": "Website"
  }'
```

### Using Axios (JavaScript)

```javascript
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Get token from storage
const token = localStorage.getItem('token');

// Create instance with token
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    Authorization: `Bearer ${token}`
  }
});

// Get leads
api.get('/leads').then(res => console.log(res.data));

// Create lead
api.post('/leads', {
  name: 'John Doe',
  email: 'john@example.com',
  phone: '1234567890',
  source: 'Website'
}).then(res => console.log(res.data));
```

---

## Rate Limiting

Currently, no rate limiting is implemented. For production, consider implementing:
- Request rate limiting
- IP-based restrictions
- Token refresh mechanism

---

## Security Notes

⚠️ **Important for Production:**
1. Always use HTTPS
2. Keep JWT_SECRET secure and change it
3. Implement rate limiting
4. Add input validation
5. Use environment variables for sensitive data
6. Enable CORS only for trusted domains
7. Implement request logging
8. Use MongoDB authentication

---

## Changelog

### v1.0.0 (Initial Release)
- Authentication endpoints
- Lead CRUD operations
- Notes management
- Dashboard statistics
- Status filtering and searching

---

For more information, see [README.md](README.md) or [INSTALLATION_GUIDE.md](INSTALLATION_GUIDE.md).

# Freshers Portal API Documentation

Base URL: http://localhost:5000/api

## Health Check

### GET /health
Returns the server status.

Response:
```json
{
  "status": "ok"
}
```

## Authentication

### POST /auth/register
Register a new user.

Request body:
```json
{
  "name": "Student Name",
  "email": "student@college.edu",
  "password": "password123",
  "role": "student"
}
```

### POST /auth/login
Login and receive a JWT token.

Request body:
```json
{
  "email": "student@college.edu",
  "password": "password123"
}
```

Response:
```json
{
  "token": "jwt_token_here",
  "user": {
    "id": 1,
    "name": "Student Name",
    "role": "student"
  }
}
```

### GET /auth/me
Get authenticated user profile.

Requires: Bearer token.

## Student Complaints

### GET /student/complaints
Get complaints for the authenticated student.

Requires: Bearer token.

### POST /student/complaints
Submit a complaint.

Request body:
```json
{
  "subject": "Hostel issue",
  "description": "Room allocation details are missing"
}
```

## Admin Complaints

### GET /admin/complaints
Get all complaints.

Requires: Bearer token and admin role.

### PUT /admin/complaints/:id
Update complaint status and remarks.

Request body:
```json
{
  "status": "resolved",
  "adminRemarks": "Issue resolved after verification"
}
```

## Events

### GET /events
Get all events.

### POST /admin/events
Create a new event.

## Gemini AI

### POST /gemini/chat
Send a chat message to the AI assistant.

Request body:
```json
{
  "message": "How do I register for hostel?"
}
```

Response:
```json
{
  "reply": "AI-generated answer"
}
```

## Notes
- Use Bearer token authentication for protected routes.
- The frontend expects the API base URL from VITE_API_URL or defaults to http://localhost:5000/api.

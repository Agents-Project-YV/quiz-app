# Quiz App - API Reference

This document provides comprehensive documentation of the FastAPI endpoints available in the Quiz App application. Each endpoint includes request/response examples, authentication requirements, and usage guidelines.

## Table of Contents

- [Authentication](#authentication)
- [Quiz Endpoints](#quiz-endpoints)
- [User Management](#user-management)
- [Leaderboard Operations](#leaderboard-operations)
- [Data Export](#data-export)

---

## Authentication

### Token-Based Authentication

The Quiz App uses JWT (JSON Web Token) authentication for protected endpoints.

#### Getting an Access Token

```bash
curl -X POST \
  http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "user@example.com",
    "password": "secure-password"
  }'
```

Response:
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "Bearer",
  "expires_in": 3600,
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### Using Tokens in Requests

```bash
curl -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  http://localhost:8000/api/quizzes/123/score
```

---

## Quiz Endpoints

### Create New Quiz

**Endpoint:** `POST /api/quizzes/`

Create a new quiz with predefined questions.

#### Request Body

```json
{
  "title": "Python Basics Quiz",
  "description": "Introduction to Python fundamentals",
  "time_limit_seconds": 900,
  "questions": [
    {
      "question_text": "What is the correct way to print in Python?",
      "options": [
        {"text": "print(\"Hello\")"},
        {"text": "print('Hello')"}
      ],
      "answer_index": 0,
      "explanation": "print() uses parentheses for arguments"
    }
  ]
}
```

#### Headers Required

```bash
Authorization: Bearer YOUR_ACCESS_TOKEN
Content-Type: application/json
```

#### Response

```json
{
  "quiz_id": 123456,
  "title": "Python Basics Quiz",
  "description": "Introduction to Python fundamentals",
  "created_at": "2024-11-30T14:28:07Z",
  "total_questions": 1,
  "time_limit_seconds": 900
}
```

---

### Get Quiz by ID

**Endpoint:** `GET /api/quizzes/{quiz_id}`

Retrieve details of a specific quiz.

#### Query Parameters (Optional)

| Parameter | Type | Description |
|-----------|------|-------------|
| `include_answers` | boolean | Include answer keys for testing |

#### Request Example

```bash
curl http://localhost:8000/api/quizzes/123456?include_answers=true
```

#### Response

```json
{
  "quiz_id": 123456,
  "title": "Python Basics Quiz",
  "description": "Introduction to Python fundamentals",
  "time_limit_seconds": 900,
  "questions": [
    {
      "question_text": "What is the correct way to print in Python?",
      "options": [
        {"text": "print(\"Hello\")"},
        {"text": "print('Hello')"}
      ],
      "answer_index": 0,
      "explanation": "print() uses parentheses for arguments",
      "correct": true,
      "user_answered": false
    }
  ]
}
```

---

### Delete Quiz

**Endpoint:** `DELETE /api/quizzes/{quiz_id}`

Remove a quiz from the system.

#### Request Example

```bash
curl -X DELETE http://localhost:8000/api/quizzes/123456 \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

#### Response (Success)

```json
{
  "status": "success",
  "message": "Quiz deleted successfully",
  "quiz_id": 123456
}
```

---

### Update Quiz

**Endpoint:** `PATCH /api/quizzes/{quiz_id}`

Modify quiz properties (title, description, time limit).

#### Request Body

```json
{
  "title": "Python Basics Quiz - Updated Version",
  "description": null,
  "time_limit_seconds": null
}
```

> Note: Fields set to `null` are not modified; only provided fields change.

#### Response

```json
{
  "quiz_id": 123456,
  "title": "Python Basics Quiz - Updated Version",
  "description": "Introduction to Python fundamentals",
  "time_limit_seconds": null,
  "updated_at": "2024-11-30T15:00:00Z"
}
```

---

### Get All Quizzes (User Scope)

**Endpoint:** `GET /api/quizzes/`

Retrieve all quizzes created by the authenticated user.

#### Headers Required

```bash
Authorization: Bearer YOUR_ACCESS_TOKEN
```

#### Response

```json
{
  "total": 3,
  "quizzes": [
    {
      "quiz_id": 123456,
      "title": "Python Basics Quiz",
      "created_at": "2024-11-30T14:28:07Z",
      "total_questions": 5
    },
    {
      "quiz_id": 123457,
      "title": "JavaScript Basics Quiz",
      "created_at": "2024-11-30T15:00:00Z",
      "total_questions": 3
    }
  ]
}
```

---

## User Management Endpoints

### Register New User

**Endpoint:** `POST /api/users/register`

Create a new user account.

#### Request Body

```json
{
  "username": "john.doe@example.com",
  "password": "secure-password-123!",
  "email": "john.doe@example.com",
  "role": "user"
}
```

> **Note**: `role` can be `"admin"` or `"user"`. Admin roles require manual approval.

#### Response

```json
{
  "user_id": 789,
  "username": "john.doe@example.com",
  "email": "john.doe@example.com",
  "role": "user",
  "message": "User registered successfully"
}
```

---

### Update User Profile

**Endpoint:** `PATCH /api/users/profile`

Modify user profile information.

#### Request Body

```json
{
  "display_name": "John Doe (Updated)",
  "bio": "Software developer and quiz enthusiast",
  "avatar_url": null
}
```

#### Response

```json
{
  "user_id": 789,
  "username": "john.doe@example.com",
  "display_name": "John Doe (Updated)",
  "bio": "Software developer and quiz enthusiast",
  "avatar_url": null,
  "updated_at": "2024-11-30T15:30:00Z"
}
```

---

### Admin User Management

**Endpoint:** `DELETE /api/users/{user_id}`

Remove a user account (admin only).

#### Headers Required (Admin Role)

```bash
Authorization: Bearer YOUR_ADMIN_ACCESS_TOKEN
Content-Type: application/json
X-Role: admin
```

#### Response

```json
{
  "status": "success",
  "message": "User deleted successfully"
}
```

---

## Leaderboard Operations Endpoints

### Get Current Leaderboard

**Endpoint:** `GET /api/leaderboard`

Retrieve current leaderboard rankings.

#### Query Parameters (Optional)

| Parameter | Type | Description |
|-----------|------|-------------|
| `limit` | integer | Maximum number of entries (default: 10, max: 50) |
| `offset` | integer | Starting index for pagination |
| `role_filter` | string | Filter by role (`user`, `admin`) |
| `sort_by` | string | Sort field (`score`, `streak`, `total_Quizzes`) |

#### Request Example

```bash
curl "http://localhost:8000/api/leaderboard?limit=5&role_filter=user" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

#### Response

```json
{
  "leaderboard": [
    {
      "rank": 1,
      "user_id": 456,
      "username": "top_scorer",
      "score": 9800,
      "streak": 25,
      "total_quizzes_taken": 50
    },
    {
      "rank": 2,
      "user_id": 789,
      "username": "john.doe@example.com",
      "score": 9600,
      "streak": 18,
      "total_quizzes_taken": 42
    }
  ],
  "total_users": 120,
  "filters_applied": {
    "limit": 5,
    "role_filter": "user"
  },
  "timestamp": "2024-11-30T16:00:00Z"
}
```

---

### Update User Stats

**Endpoint:** `POST /api/users/{user_id}/stats`

Manually update user statistics (admin only).

#### Request Body

```json
{
  "streak": 25,
  "total_quizzes_taken": 50,
  "average_score": 96.0
}
```

> Note: This endpoint is primarily for admin interventions in case of data loss or calculation errors.

#### Response

```json
{
  "status": "success",
  "message": "User stats updated successfully",
  "updated_stats": {
    "streak": 25,
    "total_quizzes_taken": 50,
    "average_score": 96.0
  }
}
```

---

## Data Export Endpoints

### Export Quiz Results

**Endpoint:** `GET /api/quizzes/{quiz_id}/export`

Export quiz results to various formats.

#### Query Parameters (Required)

| Parameter | Type | Description |
|-----------|------|-------------|
| `format` | string | Output format (`json`, `csv`, `excel`) |

#### Headers Required

```bash
Authorization: Bearer YOUR_ACCESS_TOKEN
Content-Type: application/json
```

#### Response (Example: JSON Format)

```json
{
  "export_id": "exp_789abc123def",
  "quiz_id": 123456,
  "format": "json",
  "download_url": "https://storage.agents.yv/exports/exp_789abc123def.json",
  "expires_in": 3600,
  "total_entries": 42,
  "file_size_bytes": 15432
}
```

#### Example Download URL Access

```bash
curl https://storage.agents.yv/exports/exp_789abc123def.json \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

**Response (JSON Content)**

```json
{
  "quiz_id": 123456,
  "quiz_title": "Python Basics Quiz",
  "results": [
    {
      "user_id": 789,
      "username": "john.doe@example.com",
      "score": 80,
      "accuracy": 80.0,
      "timestamp": "2024-11-30T10:15:00Z"
    }
  ],
  "metadata": {
    "total_questions": 5,
    "time_limit_seconds": 900
  },
  "exported_at": "2024-11-30T16:30:00Z"
}
```

#### CSV Format Response (Download URL)

The same endpoint when `format=csv` returns a downloadable CSV file with columns:
- `user_id`
- `username`
- `score`
- `accuracy`
- `timestamp`

#### Excel Format Support

When `format=excel`, the system generates an `.xlsx` file available at the download URL, containing:
- Summary statistics sheet
- Individual results sheet
- User leaderboard ranking

---

### Bulk Export Users

**Endpoint:** `GET /api/users/export/{user_ids}`

Export results for multiple users.

#### Request Example

```bash
curl "http://localhost:8000/api/users/export/789,456,123" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json"
```

> Note: Multiple user IDs must be comma-separated.

#### Response

```json
{
  "export_id": "exp_bulk456def",
  "users_exported": 3,
  "user_ids": ["789", "456", "123"],
  "download_url": "https://storage.agents.yv/exports/exp_bulk456def.json",
  "expires_in": 3600,
  "total_entries": 127
}
```

---

## Error Response Codes

The API follows RESTful conventions with the following HTTP status codes:

| Status Code | Description | When Used |
|-------------|-------------|------------|
| `200` | OK | Successful request handling |
| `201` | Created | New resource successfully created |
| `204` | No Content | Resource deleted, no response body |
| `400` | Bad Request | Invalid request parameters or data |
| `401` | Unauthorized | Missing or invalid authentication token |
| `403` | Forbidden | Access denied (user not admin) |
| `404` | Not Found | Resource specified not found |
| `422` | Validation Error | Payload validation failed (Pydantic validation) |
| `500` | Internal Server Error | Unexpected server error |

### Example 402 Response

```json
{
  "status_code": 402,
  "detail": {
    "error_type": "quiz_not_found",
    "message": "Quiz with ID '123' does not exist in the system",
    "field_info": {
      "quiz_id": {
        "type": "string",
        "max_length": 8,
        "required": true
      }
    },
    "location": ["/api/quizzes/{quiz_id}"]
  }
}
```

---

## Rate Limiting & Security

### Request Rate Limits

| Endpoint Type | Requests per Minute | Messages |
|---------------|---------------------|----------|
| Public (GET) | 100 | No authentication required |
| Protected (POST/PATCH/DELETE) | 50 | JWT token required |

### Security Features

- **JWT Token Verification**: All protected routes verify token authenticity
- **Role-Based Access Control**: Admin-only endpoints require admin role in header
- **SQL Injection Prevention**: All database queries use parameterized statements
- **XSS Protection**: Input validation filters special characters

---

## API Versioning

### Current Version: v1.0.0

API version is communicated through the base URL path prefix: `/api/v1/` (default).

> Note: For future versions, URLs will change to `v2`, `v3`, etc., with proper deprecation headers.

---

**Last Updated**: November 30, 2024  
**Author**: YoniVi  
**Status**: Production-ready | v1.0.0
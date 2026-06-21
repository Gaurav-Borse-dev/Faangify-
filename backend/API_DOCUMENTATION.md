# FAANGify Backend API Documentation

Complete REST API documentation for the FAANGify Interview Preparation Platform.

## Base URL

```
http://localhost:5000/api
```

## Authentication

Most endpoints require JWT authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

---

## 📋 Table of Contents

1. [Authentication](#authentication-endpoints)
2. [Coding Challenges](#coding-challenges)
3. [Questions](#questions)
4. [Resume Analysis](#resume-analysis)
5. [Mock Interview](#mock-interview)
6. [Progress Tracking](#progress-tracking)
7. [Study Tools](#study-tools)

---

## Authentication Endpoints

### 1. Register User

**POST** `/auth/register`

Register a new user with email and password.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123!",
  "contactMethod": "email"
}
```

**Response:**
```json
{
  "message": "User registered successfully",
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "user": {
    "id": "user_123",
    "name": "John Doe",
    "email": "john@example.com",
    "level": 1,
    "xp": 0
  }
}
```

### 2. Login

**POST** `/auth/login`

Login with email and password.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Response:**
```json
{
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "user": {
    "id": "user_123",
    "name": "John Doe",
    "email": "john@example.com",
    "level": 1,
    "xp": 0
  }
}
```

### 3. Google OAuth Login

**GET** `/auth/google`

Redirects to Google OAuth consent screen.

**GET** `/auth/google/callback`

Handles OAuth callback and returns JWT token.

### 4. GitHub OAuth Login

**GET** `/auth/github`

Redirects to GitHub OAuth consent screen.

**GET** `/auth/github/callback`

Handles OAuth callback and returns JWT token.

### 5. Get Current User

**GET** `/auth/me`

Get currently authenticated user information.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "user": {
    "id": "user_123",
    "name": "John Doe",
    "email": "john@example.com",
    "level": 5,
    "xp": 2500,
    "streak": 7
  }
}
```

---

## Coding Challenges

### 1. Submit Code

**POST** `/coding/submit`

Submit code for execution and testing with Judge0.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "code": "def two_sum(nums, target):\n    ...",
  "language": "python",
  "problemId": "problem_123",
  "stdin": "optional input data"
}
```

**Response:**
```json
{
  "status": "Accepted",
  "time": "0.45s",
  "memory": "32768KB",
  "testcases_passed": "8/10",
  "stdout": "Output here",
  "stderr": "",
  "compile_output": "",
  "submission_id": "sub_456",
  "success": true
}
```

**Status Values:**
- `Accepted` - All test cases passed
- `Wrong Answer` - Some test cases failed
- `Compilation Error` - Code didn't compile
- `Runtime Error` - Runtime exception occurred
- `Time Limit Exceeded` - Execution took too long

### 2. Quick Test (No Save)

**POST** `/coding/test`

Test code snippet without saving to database.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "code": "print('Hello World')",
  "language": "python",
  "stdin": ""
}
```

**Response:**
```json
{
  "status": "Success",
  "time": "0.02s",
  "memory": "12288KB",
  "stdout": "Hello World\n",
  "stderr": "",
  "success": true
}
```

### 3. Get Supported Languages

**GET** `/coding/languages`

Get list of supported programming languages.

**Response:**
```json
{
  "languages": [
    {"id": "python", "name": "Python", "judge0_id": 71},
    {"id": "javascript", "name": "JavaScript (Node.js)", "judge0_id": 63},
    {"id": "java", "name": "Java", "judge0_id": 62},
    {"id": "cpp", "name": "C++", "judge0_id": 54}
  ]
}
```

### 4. Get Submission History

**GET** `/coding/submissions?limit=50&problemId=problem_123`

Get user's code submission history.

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `limit` (optional): Number of submissions to return (default: 50)
- `problemId` (optional): Filter by specific problem

**Response:**
```json
{
  "submissions": [
    {
      "id": "sub_789",
      "problem_id": "problem_123",
      "language": "python",
      "status": "Accepted",
      "time": 0.45,
      "memory": 32768,
      "created_at": "2025-01-15T10:30:00Z"
    }
  ],
  "total": 25
}
```

---

## Questions

### 1. Get All Questions

**GET** `/questions?company=Google&difficulty=Medium&page=1&limit=20`

Get list of interview questions with filters.

**Query Parameters:**
- `company` (optional): Filter by company (Google, Meta, Amazon, etc.)
- `difficulty` (optional): Filter by difficulty (Easy, Medium, Hard)
- `tag` (optional): Filter by topic/tag
- `page` (optional): Page number (default: 1)
- `limit` (optional): Results per page (default: 50)

**Response:**
```json
{
  "questions": [
    {
      "id": "q_123",
      "title": "Two Sum",
      "difficulty": "Easy",
      "company": "Google",
      "tags": ["arrays", "hash-table"],
      "description": "Given an array...",
      "test_cases": [
        {"input": "[2,7,11,15]\n9", "expected_output": "[0,1]"}
      ]
    }
  ],
  "total": 185,
  "page": 1,
  "pages": 10
}
```

### 2. Get Single Question

**GET** `/questions/<question_id>`

Get detailed information about a specific question.

**Response:**
```json
{
  "question": {
    "id": "q_123",
    "title": "Two Sum",
    "difficulty": "Easy",
    "company": "Google",
    "description": "Full problem description...",
    "examples": [...],
    "constraints": [...],
    "test_cases": [...]
  }
}
```

### 3. Create Question (Admin)

**POST** `/questions`

Create a new question (requires admin privileges).

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "title": "New Problem",
  "description": "Problem description",
  "difficulty": "Medium",
  "company": "Google",
  "tags": ["arrays", "dynamic-programming"],
  "test_cases": [
    {"input": "test input", "expected_output": "expected output"}
  ]
}
```

---

## Resume Analysis

### 1. Upload Resume

**POST** `/resume/upload`

Upload resume for parsing and analysis.

**Headers:** `Authorization: Bearer <token>`

**Content-Type:** `multipart/form-data`

**Form Data:**
- `resume`: PDF or DOCX file

**Response:**
```json
{
  "message": "Resume uploaded and parsed successfully",
  "resume_id": "resume_789",
  "parsed_info": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "123-456-7890",
    "experience_years": 3,
    "education_keywords": ["bachelor", "computer science"]
  }
}
```

### 2. Match Resume to Companies

**POST** `/resume/match`

Analyze resume against FAANG company requirements.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "resume_id": "resume_789",
  "target_company": "Google"
}
```

**Optional:** Leave `target_company` empty to match against all companies.

**Response:**
```json
{
  "message": "Resume matched successfully",
  "results": {
    "all_matches": {
      "Google": {
        "score": 85,
        "breakdown": {
          "languages": {"score": 80, "found": ["Python", "Java"]},
          "concepts": {"score": 75, "found": ["Algorithms", "System Design"]}
        },
        "missing_skills": ["Machine Learning", "Go"],
        "suggestions": [
          "Add ML project with measurable outcomes",
          "Include experience with distributed systems"
        ]
      },
      "Meta": {
        "score": 78,
        "breakdown": {...},
        "missing_skills": [...],
        "suggestions": [...]
      }
    },
    "best_match": "Google",
    "best_score": 85
  }
}
```

### 3. Get Resume Reports

**GET** `/resume/reports`

Get user's previous resume analysis reports.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "reports": [
    {
      "id": "report_123",
      "resume_id": "resume_789",
      "created_at": "2025-01-15T10:00:00Z",
      "match_results": {...}
    }
  ]
}
```

---

## Mock Interview

### 1. Start Interview Session

**POST** `/interview/start`

Start a new mock interview session.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "interview_type": "behavioral",
  "company": "Google",
  "questions": ["q1", "q2", "q3"],
  "duration_minutes": 30
}
```

**Response:**
```json
{
  "message": "Interview session started",
  "session_id": "session_abc123",
  "session": {
    "id": "session_abc123",
    "user_id": "user_123",
    "interview_type": "behavioral",
    "status": "in_progress",
    "created_at": "2025-01-15T10:00:00Z"
  }
}
```

### 2. Upload Interview Media

**POST** `/interview/upload`

Upload audio/video recording for analysis.

**Headers:** `Authorization: Bearer <token>`

**Content-Type:** `multipart/form-data`

**Form Data:**
- `media`: Audio/video file (MP4, WAV, MP3, WebM)
- `session_id`: Interview session ID

**Response:**
```json
{
  "message": "Video uploaded successfully",
  "file_path": "/uploads/interviews/user_123/session_abc/recording.mp4",
  "media_type": "video"
}
```

### 3. Analyze Interview

**POST** `/interview/analyze`

Analyze interview performance with AI.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "session_id": "session_abc123"
}
```

**Response:**
```json
{
  "message": "Interview analyzed successfully",
  "report": {
    "id": "report_456",
    "session_id": "session_abc123",
    "overall_score": 75,
    "voice_feedback": "Speaking pace is good at 140 WPM. Reduce filler words (8 instances).",
    "face_feedback": "Good eye contact (78%). Maintain upright posture.",
    "answer_feedback": "Strong use of STAR method. Add more quantifiable metrics.",
    "tips": [
      "Slow down speech slightly",
      "Maintain consistent posture",
      "Include specific metrics in answers"
    ],
    "voice_score": {
      "overall_score": 72,
      "words_per_minute": 140,
      "breakdown": {
        "speaking_rate": {"score": 85, "wpm": 140},
        "filler_words": {"score": 65, "count": 8},
        "technical_content": {"score": 70}
      }
    },
    "transcript": "Full transcription of the interview...",
    "created_at": "2025-01-15T10:30:00Z"
  }
}
```

### 4. Get Interview Report

**GET** `/interview/<session_id>/report`

Get analysis report for a completed interview.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "report": {
    "id": "report_456",
    "overall_score": 75,
    "voice_feedback": "...",
    "face_feedback": "...",
    "answer_feedback": "...",
    "tips": [...]
  },
  "session": {
    "id": "session_abc123",
    "status": "completed"
  }
}
```

### 5. Get Interview History

**GET** `/interview/history`

Get user's mock interview history.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "sessions": [
    {
      "id": "session_abc123",
      "interview_type": "behavioral",
      "company": "Google",
      "status": "completed",
      "created_at": "2025-01-15T10:00:00Z"
    }
  ]
}
```

---

## Progress Tracking

### 1. Get User Progress

**GET** `/progress`

Get user's overall progress statistics.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "progress": {
    "total_solved": 45,
    "easy_solved": 20,
    "medium_solved": 18,
    "hard_solved": 7,
    "total_time_spent": 25.5,
    "current_streak": 7,
    "longest_streak": 12,
    "by_company": {
      "Google": {"solved": 15, "total": 45},
      "Meta": {"solved": 12, "total": 38}
    },
    "by_topic": {
      "Arrays": {"solved": 8, "total": 12},
      "Trees": {"solved": 5, "total": 10}
    }
  }
}
```

### 2. Record Question Completion

**POST** `/progress/complete`

Record completion of a question.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "question_id": "q_123",
  "code": "solution code here",
  "time_taken": 1800,
  "language": "python"
}
```

**Response:**
```json
{
  "message": "Progress updated successfully",
  "xp_earned": 50,
  "new_level": 5
}
```

---

## Study Tools

### 1. Bookmarks

#### Add Bookmark
**POST** `/bookmarks`
```json
{
  "question_id": "q_123",
  "note": "Important for Google interviews"
}
```

#### Get Bookmarks
**GET** `/bookmarks`

#### Delete Bookmark
**DELETE** `/bookmarks/<bookmark_id>`

### 2. Study Notes

#### Create Note
**POST** `/study-notes`
```json
{
  "title": "Dynamic Programming Notes",
  "content": "Key concepts and patterns...",
  "tags": ["dp", "algorithms"]
}
```

#### Get Notes
**GET** `/study-notes`

#### Update Note
**PUT** `/study-notes/<note_id>`

### 3. Flashcards

#### Create Flashcard
**POST** `/flashcards`
```json
{
  "front": "What is time complexity of binary search?",
  "back": "O(log n)",
  "category": "Algorithms"
}
```

#### Get Flashcards
**GET** `/flashcards`

#### Review Flashcard
**POST** `/flashcards/<card_id>/review`
```json
{
  "quality": 4
}
```

---

## Error Responses

All endpoints return standardized error responses:

### 400 Bad Request
```json
{
  "error": "Invalid request parameters"
}
```

### 401 Unauthorized
```json
{
  "error": "Missing authorization token"
}
```

### 404 Not Found
```json
{
  "error": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal server error"
}
```

---

## Rate Limiting

- Code execution endpoints: 10 requests/minute per user
- Other endpoints: 100 requests/minute per user

---

## Webhooks (Future)

Coming soon: Webhooks for real-time updates on interview analysis completion.

---

## SDK & Libraries

### Python
```bash
pip install faangify-client
```

### JavaScript/TypeScript
```bash
npm install faangify-sdk
```

---

## Support

For API issues or questions:
- Email: api@faangify.com
- Documentation: https://docs.faangify.com
- GitHub Issues: https://github.com/faangify/backend/issues

---

**Last Updated:** January 2025
**API Version:** 1.0.0

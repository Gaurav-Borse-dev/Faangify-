# FAANGify Backend - Complete API Documentation

Production-ready Flask + MongoDB backend with Judge0, OAuth, Resume Analysis, and Mock Interview features.

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### 2. Download spaCy Model

```bash
python -m spacy download en_core_web_sm
```

### 3. Configure Environment

```bash
cp .env.example .env
# Edit .env with your configuration
```

### 4. Start MongoDB

```bash
# Option A: Local MongoDB
brew services start mongodb-community  # macOS
sudo systemctl start mongodb  # Linux

# Option B: Use MongoDB Atlas (cloud)
# Update MONGODB_URI in .env with your Atlas connection string
```

### 5. Run Backend

```bash
python app.py
```

Server will start at `http://localhost:5000`

---

## 📋 API Endpoints

### Authentication

#### Register User
```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123!",
  "contactMethod": "email"
}

Response:
{
  "message": "User registered successfully",
  "user": {...},
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGc..."
}
```

#### Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123!"
}

Response:
{
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "user": {...}
}
```

#### Google OAuth
```bash
GET /api/auth/google
# Redirects to Google OAuth consent page

GET /api/auth/google/callback?code=...
# Google callback (handled automatically)
```

#### GitHub OAuth
```bash
GET /api/auth/github
# Redirects to GitHub OAuth consent page

GET /api/auth/github/callback?code=...
# GitHub callback (handled automatically)
```

---

### Coding Judge (Judge0 Integration)

#### Submit Code
```bash
POST /api/coding/submit
Authorization: Bearer <token>
Content-Type: application/json

{
  "code": "def twoSum(nums, target):\\n    for i in range(len(nums)):\\n        for j in range(i+1, len(nums)):\\n            if nums[i] + nums[j] == target:\\n                return [i, j]",
  "language": "python",
  "problemId": "two-sum",
  "stdin": ""
}

Response:
{
  "status": "Accepted",
  "time": "0.42s",
  "memory": "12345KB",
  "testcases_passed": "8/10",
  "stdout": "",
  "stderr": "",
  "submission_id": "sub_123",
  "success": true
}
```

#### Quick Test (No Save)
```bash
POST /api/coding/test
Authorization: Bearer <token>
Content-Type: application/json

{
  "code": "print('Hello World')",
  "language": "python",
  "stdin": ""
}

Response:
{
  "status": "Success",
  "time": "0.12s",
  "memory": "8192KB",
  "stdout": "Hello World\\n",
  "stderr": "",
  "success": true
}
```

#### Get Supported Languages
```bash
GET /api/coding/languages

Response:
{
  "languages": [
    {"id": "python", "name": "Python", "judge0_id": 71},
    {"id": "javascript", "name": "JavaScript", "judge0_id": 63},
    {"id": "java", "name": "Java", "judge0_id": 62},
    ...
  ]
}
```

#### Get User Submissions
```bash
GET /api/coding/submissions?limit=50
Authorization: Bearer <token>

Response:
{
  "submissions": [...],
  "total": 25
}
```

---

### Resume Analysis

#### Upload Resume
```bash
POST /api/resume/upload
Authorization: Bearer <token>
Content-Type: multipart/form-data

resume: <file.pdf>

Response:
{
  "message": "Resume uploaded and parsed successfully",
  "resume_id": "res_123",
  "parsed_info": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "education_keywords": ["bachelor", "computer science"],
    "experience_years": 3
  }
}
```

#### Match Resume to FAANG Companies
```bash
POST /api/resume/match
Authorization: Bearer <token>
Content-Type: application/json

{
  "resume_id": "res_123",
  "target_company": "Google"  // Optional
}

Response:
{
  "message": "Resume matched successfully",
  "results": {
    "company": "Google",
    "match": {
      "score": 85.5,
      "breakdown": {
        "languages": {"score": 90, "found": ["Python", "Java"], "total": 5},
        "frameworks": {"score": 75, "found": ["React"], "total": 5},
        ...
      },
      "missing_skills": ["System Design", "Machine Learning"],
      "experience_level": "mid"
    },
    "suggestions": [
      "Add System Design projects with scale metrics",
      "Highlight distributed systems experience",
      ...
    ]
  }
}
```

---

### Mock Interview

#### Start Interview Session
```bash
POST /api/interview/start
Authorization: Bearer <token>
Content-Type: application/json

{
  "interview_type": "behavioral",
  "company": "Google",
  "questions": ["q1", "q2"],
  "duration_minutes": 30
}

Response:
{
  "message": "Interview session started",
  "session_id": "sess_123",
  "session": {...}
}
```

#### Upload Audio/Video
```bash
POST /api/interview/upload
Authorization: Bearer <token>
Content-Type: multipart/form-data

session_id: sess_123
media: <file.mp4>

Response:
{
  "message": "Video uploaded successfully",
  "file_path": "/uploads/interviews/...",
  "media_type": "video"
}
```

#### Analyze Interview
```bash
POST /api/interview/analyze
Authorization: Bearer <token>
Content-Type: application/json

{
  "session_id": "sess_123"
}

Response:
{
  "message": "Interview analyzed successfully",
  "report": {
    "overall_score": 78,
    "voice_score": {
      "overall_score": 75,
      "words_per_minute": 135,
      "breakdown": {
        "speaking_rate": {"score": 85, "wpm": 135},
        "filler_words": {"score": 70, "count": 8},
        "technical_content": {"score": 80},
        ...
      }
    },
    "behavior_metrics": {
      "eye_contact": 82,
      "smile_frequency": 65,
      "confidence_score": 78,
      "posture_score": 75,
      "engagement_level": 80,
      "nervousness_indicators": 25
    },
    "transcript": "So in this situation...",
    "suggestions": [
      "Reduce filler words",
      "Maintain better posture",
      "Add more quantifiable results"
    ]
  }
}
```

#### Get Interview Report
```bash
GET /api/interview/<session_id>/report
Authorization: Bearer <token>

Response:
{
  "report": {...},
  "session": {...}
}
```

---

## 🔑 Required API Keys

### Judge0 (Required for Coding Features)

1. Go to [RapidAPI Judge0](https://rapidapi.com/judge0-official/api/judge0-ce)
2. Sign up and subscribe (free tier available)
3. Copy your API key
4. Add to `.env`:
```
JUDGE0_API_KEY=your-rapidapi-key-here
```

### Google OAuth (Optional)

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create project → Enable Google+ API
3. Create OAuth 2.0 credentials
4. Set redirect URI: `http://localhost:5000/api/auth/google/callback`
5. Add to `.env`:
```
GOOGLE_CLIENT_ID=your-client-id
GOOGLE_CLIENT_SECRET=your-client-secret
```

### GitHub OAuth (Optional)

1. Go to [GitHub Settings → Developer Settings](https://github.com/settings/developers)
2. New OAuth App
3. Set callback URL: `http://localhost:5000/api/auth/github/callback`
4. Add to `.env`:
```
GITHUB_CLIENT_ID=your-client-id
GITHUB_CLIENT_SECRET=your-client-secret
```

### OpenAI (Optional - for Whisper API)

1. Get API key from [OpenAI Platform](https://platform.openai.com/)
2. Add to `.env`:
```
OPENAI_API_KEY=sk-your-api-key
```

**Note:** You can use local Whisper instead (no API key needed)

---

## 🧪 Testing the API

### Test Authentication
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "Test1234!",
    "contactMethod": "email"
  }'
```

### Test Code Submission
```bash
curl -X POST http://localhost:5000/api/coding/test \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "code": "print(2+2)",
    "language": "python",
    "stdin": ""
  }'
```

### Test Resume Upload
```bash
curl -X POST http://localhost:5000/api/resume/upload \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "resume=@/path/to/resume.pdf"
```

---

## 🐳 Docker Deployment

### Build and Run
```bash
docker-compose up -d
```

This starts:
- Flask API on port 5000
- MongoDB on port 27017

---

## 📊 Database Schema

### Users Collection
```json
{
  "_id": ObjectId,
  "name": "John Doe",
  "email": "john@example.com",
  "password_hash": "bcrypt_hash",
  "provider": "email|google|github",
  "provider_id": "optional",
  "avatar": "url",
  "level": 1,
  "xp": 0,
  "streak": 0,
  "achievements": [],
  "created_at": ISODate,
  "last_login": ISODate
}
```

### Submissions Collection
```json
{
  "_id": ObjectId,
  "user_id": "user_123",
  "problem_id": "two-sum",
  "source_code": "code...",
  "language": "python",
  "status": "Accepted",
  "passed": true,
  "time": 0.42,
  "memory": 12345,
  "testcases_passed": "8/10",
  "created_at": ISODate
}
```

### Resumes Collection
```json
{
  "_id": ObjectId,
  "user_id": "user_123",
  "file_path": "/uploads/resumes/...",
  "extracted_text": "...",
  "parsed_info": {...},
  "created_at": ISODate
}
```

### Interview Sessions Collection
```json
{
  "_id": ObjectId,
  "user_id": "user_123",
  "session_id": "sess_123",
  "interview_type": "behavioral",
  "company": "Google",
  "audio_path": "/uploads/interviews/...",
  "video_path": "/uploads/interviews/...",
  "status": "completed",
  "created_at": ISODate
}
```

---

## 🔒 Security Best Practices

- ✅ JWT tokens for authentication
- ✅ Bcrypt password hashing
- ✅ CORS protection
- ✅ File upload validation
- ✅ Rate limiting ready
- ✅ Environment variables for secrets
- ✅ Input validation

---

## 🛠️ Troubleshooting

### MongoDB Connection Failed
```bash
# Check if MongoDB is running
mongosh

# Or check with:
brew services list | grep mongodb
```

### Judge0 API Error
```bash
# Verify API key in .env
echo $JUDGE0_API_KEY

# Test with curl:
curl -X GET https://judge0-ce.p.rapidapi.com/languages \
  -H "X-RapidAPI-Key: YOUR_KEY" \
  -H "X-RapidAPI-Host: judge0-ce.p.rapidapi.com"
```

### Whisper/MediaPipe Not Working
```bash
# Reinstall dependencies
pip install --upgrade openai-whisper opencv-python mediapipe
```

---

## 📝 Environment Variables Reference

| Variable | Required | Description |
|----------|----------|-------------|
| `MONGODB_URI` | Yes | MongoDB connection string |
| `MONGODB_DB_NAME` | Yes | Database name |
| `JWT_SECRET_KEY` | Yes | Secret for JWT tokens |
| `JUDGE0_API_KEY` | Yes* | RapidAPI key for Judge0 |
| `GOOGLE_CLIENT_ID` | No | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | No | Google OAuth secret |
| `GITHUB_CLIENT_ID` | No | GitHub OAuth client ID |
| `GITHUB_CLIENT_SECRET` | No | GitHub OAuth secret |
| `OPENAI_API_KEY` | No | OpenAI API key for Whisper |

*Required for coding challenge features

---

## 🚀 Production Deployment

### Environment Variables
```bash
FLASK_ENV=production
FLASK_DEBUG=False
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/
JWT_SECRET_KEY=super-strong-random-secret-64-chars-min
```

### Run with Gunicorn
```bash
gunicorn -w 4 -b 0.0.0.0:5000 "app:create_app()"
```

---

## 📚 Additional Resources

- [Judge0 API Documentation](https://ce.judge0.com/)
- [MongoDB Python Driver](https://pymongo.readthedocs.io/)
- [Flask Documentation](https://flask.palletsprojects.com/)
- [spaCy Documentation](https://spacy.io/)
- [MediaPipe Documentation](https://google.github.io/mediapipe/)

---

**🎉 Your backend is now ready to power the FAANGify platform!**

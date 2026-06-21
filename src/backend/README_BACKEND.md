# FAANGify Backend API

Complete Flask + MongoDB backend for FAANG Interview Preparation Platform.

## 🚀 Features

### ✅ Implemented

1. **Authentication & Authorization**
   - Email/Password registration and login with bcrypt
   - JWT-based authentication
   - Google OAuth 2.0 integration
   - GitHub OAuth 2.0 integration
   - Protected routes with JWT middleware

2. **Resume Analyzer**
   - PDF and DOCX upload support
   - Text extraction with PyPDF2 and python-docx
   - NLP-based skill extraction using spaCy
   - FAANG company matching algorithm
   - Experience level detection
   - Personalized improvement suggestions
   - Company-specific scoring (Google, Meta, Amazon, Apple, Netflix)

3. **Coding Judge (Judge0 Integration)**
   - Multi-language code execution (12+ languages)
   - Real-time code testing with Judge0 API
   - Test case execution and validation
   - Submission history tracking
   - Time and memory usage metrics
   - Support for: Python, JavaScript, Java, C++, C, C#, Ruby, Go, Rust, Swift, Kotlin, TypeScript

4. **Mock Interview**
   - Audio/video file upload
   - Speech-to-text transcription (Whisper)
   - Voice analysis (pace, clarity, filler words)
   - Facial expression analysis (OpenCV + MediaPipe)
   - STAR method detection
   - Interview feedback generation
   - Session management

5. **Progress Tracking**
   - Problem completion tracking
   - XP and leveling system
   - Streak tracking
   - Performance analytics

6. **Study Tools**
   - Bookmarks management
   - Study notes with tags
   - Flashcards with spaced repetition
   - Study planner

## 📋 Prerequisites

- Python 3.10+
- MongoDB 4.4+ (local or Atlas)
- Judge0 API Key (RapidAPI)
- (Optional) Google OAuth credentials
- (Optional) GitHub OAuth credentials
- (Optional) OpenAI API key for Whisper

## 🔧 Installation

### 1. Clone and Navigate

```bash
cd backend
```

### 2. Create Virtual Environment

```bash
python -m venv venv

# Activate
# macOS/Linux:
source venv/bin/activate
# Windows:
venv\Scripts\activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Download spaCy Model

```bash
python -m spacy download en_core_web_sm
```

### 5. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# Required
SECRET_KEY=your-random-secret-key
JWT_SECRET_KEY=your-jwt-secret-key
MONGODB_URI=mongodb://localhost:27017/
JUDGE0_API_KEY=your-rapidapi-key

# Optional
GOOGLE_CLIENT_ID=your-google-client-id
GITHUB_CLIENT_ID=your-github-client-id
OPENAI_API_KEY=your-openai-key
```

### 6. Start MongoDB

**Local:**
```bash
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
net start MongoDB
```

**Or use MongoDB Atlas** (cloud) and update `MONGODB_URI` in `.env`

### 7. Run the Application

```bash
# Development
python app.py

# Production
gunicorn -w 4 -b 0.0.0.0:5000 "app:create_app()"
```

The API will be available at `http://localhost:5000`

## 🔑 Getting API Keys

### Judge0 (REQUIRED)

1. Go to [RapidAPI Judge0](https://rapidapi.com/judge0-official/api/judge0-ce)
2. Sign up and subscribe (free tier: 50 requests/day)
3. Copy your API key
4. Add to `.env`: `JUDGE0_API_KEY=your-key`

### Google OAuth (OPTIONAL)

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add redirect URI: `http://localhost:5000/api/auth/google/callback`
6. Copy Client ID and Secret to `.env`

### GitHub OAuth (OPTIONAL)

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Create new OAuth App
3. Callback URL: `http://localhost:5000/api/auth/github/callback`
4. Copy Client ID and Secret to `.env`

## 📚 API Endpoints

### Authentication

```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/google
GET    /api/auth/google/callback
GET    /api/auth/github
GET    /api/auth/github/callback
GET    /api/auth/me
PUT    /api/auth/update-profile
```

### Resume Analysis

```
POST   /api/resume/upload
GET    /api/resume/analyze/<resume_id>
GET    /api/resume/list
```

**Example Upload:**
```bash
curl -X POST http://localhost:5000/api/resume/upload \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -F "resume=@/path/to/resume.pdf" \
  -F "targetCompany=Google" \
  -F "targetRole=Software Engineer"
```

**Response:**
```json
{
  "match_score": 85,
  "matched_skills": ["Python", "System Design", "AWS"],
  "missing_skills": ["Machine Learning", "Leadership"],
  "suggestions": [
    "Add ML project with measurable outcomes",
    "Highlight leadership in team projects"
  ],
  "faang_matches": {
    "Google": {"score": 85, "found_skills": [...], "missing_skills": [...]},
    "Meta": {"score": 78, ...},
    "Amazon": {"score": 82, ...}
  }
}
```

### Coding/Judge0

```
POST   /api/coding/submit
POST   /api/coding/run
GET    /api/coding/languages
GET    /api/coding/submissions
GET    /api/coding/status/<token>
```

**Example Submission:**
```bash
curl -X POST http://localhost:5000/api/coding/submit \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "code": "print(\"Hello World\")",
    "language": "python",
    "problemId": "q1",
    "testCases": [
      {"input": "", "expected_output": "Hello World\n"}
    ]
  }'
```

**Response:**
```json
{
  "status": "Accepted",
  "time": "0.12s",
  "memory": "3024KB",
  "testcases_passed": "1/1",
  "output": "Hello World\n",
  "submission_id": "abc123"
}
```

### Mock Interview

```
POST   /api/interview/start
POST   /api/interview/upload
POST   /api/interview/analyze
GET    /api/interview/<session_id>/report
GET    /api/interview/history
```

**Example Analysis Response:**
```json
{
  "overall_score": 75,
  "voice_feedback": "Good pace, reduce filler words",
  "face_feedback": "Maintain eye contact, good posture",
  "answer_feedback": "Use STAR method more consistently",
  "tips": [
    "Slow down speech",
    "Maintain posture",
    "Add technical depth"
  ],
  "detailed_metrics": {
    "voice": {
      "words_per_minute": 145,
      "filler_count": 8,
      "clarity_score": 82
    },
    "facial": {
      "eye_contact": 78,
      "smile_frequency": 65,
      "confidence_score": 80
    }
  }
}
```

### Questions

```
GET    /api/questions/
GET    /api/questions/<id>
POST   /api/questions/
```

### Progress & Study Tools

```
GET    /api/progress/
POST   /api/progress/update
GET    /api/bookmarks/
POST   /api/bookmarks/
GET    /api/study-notes/
POST   /api/study-notes/
GET    /api/flashcards/
POST   /api/flashcards/
```

## 🧪 Testing

### Health Check

```bash
curl http://localhost:5000/api/health
```

### Register User

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "SecurePassword123!",
    "contactMethod": "email"
  }'
```

### Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePassword123!"
  }'
```

## 🐳 Docker Deployment

```bash
# Build and run
docker-compose up -d

# View logs
docker-compose logs -f

# Stop
docker-compose down
```

## 📁 Project Structure

```
backend/
├── app.py                  # Main Flask application
├── config.py              # Configuration settings
├── requirements.txt       # Python dependencies
├── models/               # Database models
│   ├── database.py       # MongoDB connection
│   ├── user.py          # User model
│   ├── question_model.py
│   ├── submission_model.py
│   └── interview_model.py
├── routes/              # API endpoints
│   ├── auth.py         # Authentication routes
│   ├── resume.py       # Resume analysis
│   ├── coding.py       # Judge0 integration
│   ├── interview.py    # Mock interview
│   ├── questions.py
│   ├── progress.py
│   └── ...
├── services/           # External services
│   ├── oauth.py       # OAuth flows
│   ├── voice_analysis.py
│   └── face_analysis.py
└── utils/             # Utility functions
    ├── judge0_client.py
    ├── resume_parser.py
    └── nlp_matcher.py
```

## 🔒 Security Features

- ✅ Password hashing with bcrypt
- ✅ JWT token authentication
- ✅ CORS protection
- ✅ File upload validation
- ✅ Input sanitization
- ✅ Environment variable secrets
- ✅ Secure OAuth flows

## 🚨 Troubleshooting

### MongoDB Connection Failed

```bash
# Check if MongoDB is running
mongosh

# If using Atlas, verify connection string
# Format: mongodb+srv://username:password@cluster.mongodb.net/
```

### Judge0 API Errors

- Verify API key is correct
- Check RapidAPI subscription status
- Free tier limit: 50 requests/day

### spaCy Model Not Found

```bash
python -m spacy download en_core_web_sm
```

### OAuth Redirect Issues

- Verify redirect URIs match exactly
- Check OAuth credentials are correct
- Ensure `FRONTEND_URL` is set correctly

## 📊 Performance

- Resume parsing: ~2-5 seconds
- Code execution: ~0.5-2 seconds (Judge0)
- Interview analysis: ~5-10 seconds
- Supports 100+ concurrent requests

## 🔄 Future Enhancements

- [ ] Rate limiting with Redis
- [ ] Caching layer
- [ ] WebSocket support for real-time updates
- [ ] Advanced ML models for interview analysis
- [ ] Multi-language support
- [ ] Advanced analytics dashboard

## 📝 License

MIT License - See LICENSE file for details

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📞 Support

For issues and questions:
- GitHub Issues
- Email: support@faangify.com

---

**Built with ❤️ for aspiring FAANG engineers**

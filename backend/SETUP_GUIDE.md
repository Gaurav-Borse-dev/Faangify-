# FAANGify Backend Setup Guide

Complete setup guide for the Flask backend with all features including Judge0, OAuth, resume parsing, and mock interviews.

## Prerequisites

- **Python 3.10+**
- **MongoDB 4.4+** (Local or Atlas)
- **Judge0 API Key** (from RapidAPI)
- **OAuth Credentials** (Google and/or GitHub)
- **Optional**: OpenAI API Key (for Whisper transcription)

---

## Step 1: Install Python Dependencies

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### Additional Setup for Audio/Video Analysis

Download spaCy language model:
```bash
python -m spacy download en_core_web_sm
```

For Whisper (local transcription):
```bash
pip install openai-whisper
```

---

## Step 2: MongoDB Setup

### Option A: Local MongoDB

**macOS:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Ubuntu/Debian:**
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
```

**Windows:**
Download from [MongoDB official website](https://www.mongodb.com/try/download/community)

### Option B: MongoDB Atlas (Cloud)

1. Create account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get connection string:
   ```
   mongodb+srv://username:password@cluster0.mongodb.net/faangify?retryWrites=true&w=majority
   ```

---

## Step 3: Get API Keys

### 3.1 Judge0 API (Code Execution)

1. Go to [RapidAPI Judge0](https://rapidapi.com/judge0-official/api/judge0-ce)
2. Sign up for RapidAPI account
3. Subscribe to Judge0 CE (free tier available)
4. Copy your API key from the dashboard

**Example:**
```
JUDGE0_API_KEY=abc123xyz456rapidapikey789
```

### 3.2 Google OAuth (Optional)

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable "Google+ API"
4. Go to "Credentials" → "Create Credentials" → "OAuth 2.0 Client ID"
5. Application type: Web application
6. Authorized redirect URIs: `http://localhost:5000/api/auth/google/callback`
7. Copy Client ID and Client Secret

**Example:**
```
GOOGLE_CLIENT_ID=123456789-abcdefghijklmnop.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-abc123xyz456
```

### 3.3 GitHub OAuth (Optional)

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click "New OAuth App"
3. Application name: FAANGify
4. Homepage URL: `http://localhost:5173`
5. Authorization callback URL: `http://localhost:5000/api/auth/github/callback`
6. Copy Client ID and Client Secret

**Example:**
```
GITHUB_CLIENT_ID=abc123xyz456
GITHUB_CLIENT_SECRET=ghp_abc123xyz456def789
```

### 3.4 OpenAI API (Optional - for Whisper API)

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Create account and go to API keys
3. Create new secret key

**Example:**
```
OPENAI_API_KEY=sk-abc123xyz456def789
```

**Note:** You can use local Whisper instead (included in requirements.txt)

---

## Step 4: Configure Environment Variables

Copy the example file:
```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/
# Or for Atlas:
# MONGODB_URI=mongodb+srv://user:pass@cluster0.mongodb.net/faangify?retryWrites=true&w=majority
MONGODB_DB_NAME=faangify

# JWT
JWT_SECRET_KEY=your-super-secret-jwt-key-change-this-in-production-use-random-string
JWT_ACCESS_TOKEN_EXPIRES=86400

# Flask
FLASK_ENV=development
FLASK_DEBUG=True
SECRET_KEY=your-flask-secret-key-change-this-use-random-string

# CORS
CORS_ORIGINS=http://localhost:3000,http://localhost:5173

# Judge0 (REQUIRED for code execution)
JUDGE0_API_URL=https://judge0-ce.p.rapidapi.com
JUDGE0_API_KEY=your-rapidapi-key-here
JUDGE0_HOST=judge0-ce.p.rapidapi.com

# Google OAuth (OPTIONAL)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_REDIRECT_URI=http://localhost:5000/api/auth/google/callback

# GitHub OAuth (OPTIONAL)
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
GITHUB_REDIRECT_URI=http://localhost:5000/api/auth/github/callback

# OpenAI (OPTIONAL - only if using Whisper API)
OPENAI_API_KEY=your-openai-api-key

# File Uploads
MAX_CONTENT_LENGTH=16777216
UPLOAD_FOLDER=uploads
```

---

## Step 5: Create Upload Directories

```bash
mkdir -p uploads/resumes uploads/interviews
```

---

## Step 6: Run the Backend

### Development Mode

```bash
python app.py
```

The API will be available at `http://localhost:5000`

### Production Mode

```bash
gunicorn -w 4 -b 0.0.0.0:5000 "app:create_app()"
```

---

## Step 7: Verify Installation

Test the health endpoint:
```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "status": "healthy",
  "message": "FAANGify API is running"
}
```

---

## API Endpoints Overview

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/google` - Google OAuth
- `GET /api/auth/google/callback` - Google callback
- `GET /api/auth/github` - GitHub OAuth
- `GET /api/auth/github/callback` - GitHub callback
- `GET /api/auth/me` - Get current user (requires JWT)

### Questions
- `GET /api/questions` - List questions
- `GET /api/questions/<id>` - Get question
- `POST /api/questions` - Create question (admin)

### Code Submissions (Judge0)
- `POST /api/submit` - Submit code
- `GET /api/submit/status/<token>` - Get submission status
- `GET /api/submit/history` - Get submission history

### Resume
- `POST /api/resume/upload` - Upload resume
- `POST /api/resume/match` - Match resume to companies
- `GET /api/resume/reports` - Get reports

### Mock Interview
- `POST /api/interview/start` - Start session
- `POST /api/interview/upload` - Upload audio/video
- `POST /api/interview/analyze` - Analyze interview
- `GET /api/interview/<session_id>/report` - Get report

### Progress, Bookmarks, Notes, Flashcards
- See `/backend/routes/` for full API

---

## Testing with cURL

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "SecurePass123!",
    "contactMethod": "email"
  }'
```

### Submit Code (requires JWT token)
```bash
curl -X POST http://localhost:5000/api/submit \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "question_id": "q1",
    "source_code": "print(2+2)",
    "language": "python"
  }'
```

### Upload Resume
```bash
curl -X POST http://localhost:5000/api/resume/upload \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -F "resume=@/path/to/resume.pdf"
```

---

## Using Docker

### Build and Run with Docker Compose

```bash
cd backend
docker-compose up -d
```

This will start:
- MongoDB on port 27017
- Flask API on port 5000

### Access the API

```bash
curl http://localhost:5000/api/health
```

---

## Troubleshooting

### Issue: MongoDB Connection Failed

**Solution:**
- Check if MongoDB is running: `mongosh` or `mongo`
- Verify `MONGODB_URI` in `.env`
- For Atlas, check network access and credentials

### Issue: Judge0 API Error

**Solution:**
- Verify `JUDGE0_API_KEY` is correct
- Check RapidAPI subscription status
- Test with basic example first

### Issue: OAuth Redirect Not Working

**Solution:**
- Verify redirect URIs match in OAuth console and `.env`
- Check `FRONTEND_URL` environment variable
- Ensure callbacks are configured correctly

### Issue: Audio Analysis Failing

**Solution:**
- Install librosa: `pip install librosa`
- For local Whisper: `pip install openai-whisper`
- Check audio file format (MP3, WAV, M4A supported)

### Issue: Resume Parsing Error

**Solution:**
- Install PyPDF2 and python-docx: included in requirements
- Check file is valid PDF or DOCX
- Verify file size < 16MB

---

## Production Deployment

### Environment Variables for Production

```env
FLASK_ENV=production
FLASK_DEBUG=False
JWT_SECRET_KEY=strong-random-secret-key-64-chars-min
SECRET_KEY=another-strong-random-secret-key
MONGODB_URI=mongodb+srv://prod-user:strong-pass@cluster.mongodb.net/
CORS_ORIGINS=https://yourdomain.com
```

### Security Checklist

- [ ] Use HTTPS only
- [ ] Strong random secret keys
- [ ] MongoDB authentication enabled
- [ ] Rate limiting configured
- [ ] File upload validation
- [ ] CORS properly configured
- [ ] Environment variables secured
- [ ] API keys rotated regularly

---

## Next Steps

1. ✅ Backend is running
2. Configure frontend to use backend API (see `/utils/api.ts`)
3. Test authentication flow
4. Test code submission with Judge0
5. Test resume upload and matching
6. Test mock interview features

---

## API Key Cost Summary

| Service | Free Tier | Cost Beyond Free |
|---------|-----------|------------------|
| Judge0 (RapidAPI) | 50 requests/day | $0.001 per request |
| Google OAuth | Free | Free |
| GitHub OAuth | Free | Free |
| OpenAI Whisper API | $0.006/minute | Pay as you go |
| MongoDB Atlas | 512MB Free | From $9/month |
| Local Whisper | Free | Free (uses your CPU/GPU) |

**Recommended for Development:**
- Judge0 free tier (50 req/day)
- Local MongoDB
- Local Whisper (no API key needed)
- OAuth optional

---

## Support & Resources

- Backend code: `/backend/`
- Frontend integration: `/utils/api.ts`
- API documentation: This file
- Issues: Open GitHub issue

---

**Ready to code! 🚀**
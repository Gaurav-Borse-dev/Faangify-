# 🚀 FAANGify Backend - Quick Start Guide

Get your backend running in under 5 minutes!

---

## ⚡ Prerequisites

- **Python 3.10+** installed
- **MongoDB** (local or Atlas account)
- **Judge0 API Key** from RapidAPI (required for code execution)

---

## 📦 Step 1: Install Dependencies

```bash
cd backend
python -m venv venv

# Activate virtual environment
# macOS/Linux:
source venv/bin/activate
# Windows:
venv\Scripts\activate

# Install packages
pip install -r requirements.txt

# Download spaCy model for NLP
python -m spacy download en_core_web_sm
```

---

## 🔑 Step 2: Get Your Judge0 API Key

This is **REQUIRED** for code execution features.

1. Go to [RapidAPI Judge0](https://rapidapi.com/judge0-official/api/judge0-ce)
2. Sign up for a free account
3. Subscribe to the **Judge0 CE** API (free tier available - 50 requests/day)
4. Copy your API key from the dashboard

---

## ⚙️ Step 3: Configure Environment

```bash
# Copy the example environment file
cp .env.example .env

# Edit .env with your settings
nano .env  # or use your preferred editor
```

**Minimum required configuration:**

```env
# MongoDB (use local or Atlas)
MONGODB_URI=mongodb://localhost:27017/
MONGODB_DB_NAME=faangify

# JWT Secrets (generate random strings)
JWT_SECRET_KEY=your-random-64-character-secret-key-here-change-this
SECRET_KEY=your-flask-secret-key-here-change-this

# Judge0 (REQUIRED - get from RapidAPI)
JUDGE0_API_KEY=your-rapidapi-key-here
```

**For production, also set:**
- Strong random `JWT_SECRET_KEY` (min 64 chars)
- Strong random `SECRET_KEY`
- MongoDB Atlas URI instead of localhost

---

## 🗄️ Step 4: Setup MongoDB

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
Download from [mongodb.com](https://www.mongodb.com/try/download/community)

### Option B: MongoDB Atlas (Cloud - Recommended)

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get your connection string:
   ```
   mongodb+srv://username:password@cluster0.mongodb.net/faangify?retryWrites=true&w=majority
   ```
4. Update `MONGODB_URI` in `.env`

---

## 🏃 Step 5: Run the Backend

```bash
# Make sure you're in the backend directory
cd backend

# Activate venv if not already active
source venv/bin/activate  # macOS/Linux
# OR
venv\Scripts\activate  # Windows

# Start the server
python app.py
```

You should see:
```
 * Running on http://0.0.0.0:5000
 * Debug mode: on
```

---

## ✅ Step 6: Test the API

### Test Health Check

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

### Test User Registration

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

Expected response:
```json
{
  "message": "User registered successfully",
  "access_token": "eyJ0eXAiOiJKV1Qi...",
  "user": {
    "id": "...",
    "name": "Test User",
    "email": "test@example.com"
  }
}
```

### Test Code Execution (Judge0)

First, login to get a token, then:

```bash
curl -X POST http://localhost:5000/api/coding/test \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "code": "print(\"Hello from FAANGify!\")",
    "language": "python",
    "stdin": ""
  }'
```

Expected response:
```json
{
  "status": "Success",
  "time": "0.02s",
  "memory": "12288KB",
  "stdout": "Hello from FAANGify!\n",
  "success": true
}
```

---

## 🐳 Alternative: Run with Docker

### Using Docker Compose (Easiest)

```bash
cd backend

# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

This will start:
- Flask API on port 5000
- MongoDB on port 27017

### Using Docker Only

```bash
# Build image
docker build -t faangify-backend .

# Run container
docker run -p 5000:5000 \
  -e MONGODB_URI=your-mongodb-uri \
  -e JUDGE0_API_KEY=your-api-key \
  faangify-backend
```

---

## 🔌 Connect Frontend

Update your frontend API configuration:

**File:** `/utils/api.ts` (already exists)

The API client is already configured to use `http://localhost:5000/api`

Just make sure the backend is running, and the frontend will automatically connect!

---

## 🎯 What's Working Now?

After completing these steps, you have:

✅ **Authentication**
- Email/password registration and login
- JWT token-based auth
- Ready for OAuth (just add keys)

✅ **Code Execution**
- Real-time code compilation and testing
- 12+ programming languages supported
- Test case execution
- Judge0 integration

✅ **Resume Analysis**
- PDF/DOCX upload and parsing
- NLP-based skill extraction
- FAANG company matching
- AI-powered suggestions

✅ **Mock Interviews**
- Session management
- Audio/video upload
- Voice analysis (basic)
- Performance feedback

✅ **Progress Tracking**
- Problem completion tracking
- XP and leveling system
- Streak tracking
- Statistics

✅ **Study Tools**
- Bookmarks
- Notes
- Flashcards with spaced repetition

---

## 🔧 Troubleshooting

### Issue: MongoDB Connection Failed

**Solution:**
```bash
# Check if MongoDB is running
mongosh  # or mongo

# If not running, start it
brew services start mongodb-community  # macOS
sudo systemctl start mongodb  # Linux
```

### Issue: Judge0 API Error

**Solution:**
1. Verify your API key is correct in `.env`
2. Check RapidAPI subscription is active
3. Verify you haven't exceeded free tier limits (50/day)

Test manually:
```bash
curl -X GET \
  'https://judge0-ce.p.rapidapi.com/languages' \
  -H 'X-RapidAPI-Key: YOUR_KEY_HERE' \
  -H 'X-RapidAPI-Host: judge0-ce.p.rapidapi.com'
```

### Issue: Python Module Not Found

**Solution:**
```bash
# Make sure venv is activated
source venv/bin/activate

# Reinstall requirements
pip install -r requirements.txt

# For spaCy specifically
python -m spacy download en_core_web_sm
```

### Issue: Port 5000 Already in Use

**Solution:**
```bash
# Find what's using port 5000
lsof -i :5000  # macOS/Linux
netstat -ano | findstr :5000  # Windows

# Kill the process or change port in app.py:
# app.run(host='0.0.0.0', port=5001)  # Use 5001 instead
```

---

## 📚 Next Steps

1. **Add OAuth (Optional but Recommended)**
   - Get Google OAuth credentials
   - Get GitHub OAuth credentials
   - Update `.env` with client IDs and secrets

2. **Setup Production Database**
   - Use MongoDB Atlas instead of local
   - Enable authentication
   - Set up backups

3. **Deploy to Production**
   - Use gunicorn instead of Flask dev server
   - Set up HTTPS/SSL
   - Configure environment variables
   - Set up monitoring

4. **Explore API Documentation**
   - Read `/backend/API_DOCUMENTATION.md`
   - Test all endpoints with Postman
   - Integrate with your frontend

---

## 🆘 Getting Help

**Common Issues:**
- Check logs: `tail -f backend.log`
- Enable debug mode in `.env`: `FLASK_DEBUG=True`
- Check MongoDB logs: `tail -f /var/log/mongodb/mongodb.log`

**Resources:**
- API Docs: `/backend/API_DOCUMENTATION.md`
- Setup Guide: `/backend/SETUP_GUIDE.md`
- README: `/backend/README.md`

**Support:**
- GitHub Issues
- Stack Overflow (tag: faangify)
- Discord Community (coming soon)

---

## ✨ You're All Set!

Your FAANGify backend is now running with:
- ✅ Real code execution via Judge0
- ✅ Resume parsing and matching
- ✅ Mock interview analysis
- ✅ Complete authentication
- ✅ Progress tracking
- ✅ Study tools

Start coding and good luck with your FAANG interviews! 🚀

---

**Need more features?** Check out the full documentation in `/backend/README_COMPLETE.md`

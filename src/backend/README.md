# FAANGify Backend API

Comprehensive Python Flask backend with MongoDB for the FAANGify interview preparation platform.

## 🚀 Features

### Core Functionality
- **User Authentication**: JWT-based auth with email/password and social login (Google, GitHub)
- **Judge0 Integration**: Real-time code execution and testing with multiple languages
- **Resume Analysis**: AI-powered resume parsing and FAANG company matching
- **Mock Interviews**: Voice/video analysis with transcription and feedback
- **Progress Tracking**: Comprehensive tracking of completed questions and stats
- **Study Tools**: Bookmarks, notes, flashcards with spaced repetition
- **Gamification**: XP system, levels, achievements, and leaderboards

### Technical Stack
- **Framework**: Flask 3.0 with Flask-JWT-Extended
- **Database**: MongoDB with pymongo
- **Code Execution**: Judge0 API via RapidAPI
- **NLP**: spaCy for resume parsing and skill extraction
- **Audio Analysis**: Librosa + Whisper for voice transcription
- **OAuth**: Google and GitHub authentication flows
- **File Processing**: PyPDF2, python-docx for resume parsing

## Prerequisites

- Python 3.8+
- MongoDB 4.4+
- pip (Python package manager)

## Installation

1. **Clone the repository and navigate to backend**:
```bash
cd backend
```

2. **Create a virtual environment**:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. **Install dependencies**:
```bash
pip install -r requirements.txt
```

4. **Set up environment variables**:
```bash
cp .env.example .env
```

Edit `.env` file with your configuration:
```env
MONGODB_URI=mongodb://localhost:27017/
MONGODB_DB_NAME=faangify
JWT_SECRET_KEY=your-secret-key-here
```

5. **Install and start MongoDB**:

**macOS (using Homebrew)**:
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Ubuntu/Debian**:
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
```

**Windows**:
Download from [MongoDB official website](https://www.mongodb.com/try/download/community)

6. **Verify MongoDB is running**:
```bash
mongosh  # or mongo (for older versions)
```

## Running the Application

### Development Mode

```bash
python app.py
```

The API will be available at `http://localhost:5000`

### Production Mode

Using Gunicorn:
```bash
gunicorn -w 4 -b 0.0.0.0:5000 app:create_app()
```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/social-login` - Social login (Google, GitHub, LinkedIn)
- `GET /api/auth/me` - Get current user (requires JWT)
- `PUT /api/auth/update-profile` - Update user profile (requires JWT)

### Progress

- `GET /api/progress/` - Get user progress (requires JWT)
- `GET /api/progress/question/<question_id>` - Get question-specific progress
- `POST /api/progress/complete` - Record question completion
- `GET /api/progress/stats` - Get user statistics

### Bookmarks

- `GET /api/bookmarks/` - Get all bookmarks
- `POST /api/bookmarks/` - Add bookmark
- `PUT /api/bookmarks/<bookmark_id>` - Update bookmark
- `DELETE /api/bookmarks/<bookmark_id>` - Remove bookmark

### Study Notes

- `GET /api/study-notes/` - Get all notes
- `POST /api/study-notes/` - Create note
- `PUT /api/study-notes/<note_id>` - Update note
- `DELETE /api/study-notes/<note_id>` - Delete note

### Flashcards

- `GET /api/flashcards/decks` - Get all decks
- `POST /api/flashcards/decks` - Create deck
- `GET /api/flashcards/<deck_id>` - Get cards in deck
- `POST /api/flashcards/` - Create flashcard
- `POST /api/flashcards/<card_id>/review` - Review flashcard

## Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  phone: String,
  password: String (hashed),
  provider: String,  // 'email', 'google', 'github', 'linkedin'
  avatar: String,
  level: Number,
  xp: Number,
  streak: Number,
  achievements: Array,
  completed_challenges: Number,
  created_at: DateTime,
  updated_at: DateTime
}
```

### Progress Collection
```javascript
{
  _id: ObjectId,
  user_id: String,
  question_id: String,
  code: String,
  time_taken: Number,
  language: String,
  completed_at: DateTime,
  updated_at: DateTime
}
```

### Bookmarks Collection
```javascript
{
  _id: ObjectId,
  user_id: String,
  question_id: String,
  notes: String,
  tags: Array,
  created_at: DateTime
}
```

### Study Notes Collection
```javascript
{
  _id: ObjectId,
  user_id: String,
  title: String,
  content: String,
  category: String,
  tags: Array,
  question_id: String (optional),
  created_at: DateTime,
  updated_at: DateTime
}
```

### Flashcards Collection
```javascript
{
  _id: ObjectId,
  user_id: String,
  deck_id: String,
  front: String,
  back: String,
  difficulty: Number,
  interval: Number,
  ease_factor: Number,
  repetitions: Number,
  next_review: DateTime,
  created_at: DateTime
}
```

## Testing API Endpoints

### Using cURL

**Register User**:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "SecurePass123!",
    "contactMethod": "email"
  }'
```

**Login**:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123!"
  }'
```

**Get Progress** (with JWT token):
```bash
curl -X GET http://localhost:5000/api/progress/ \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Using Postman

1. Import the API endpoints
2. Set up environment variables for base URL and JWT token
3. Use Bearer Token authentication for protected routes

## Project Structure

```
backend/
├── app.py                 # Main Flask application
├── config.py             # Configuration settings
├── requirements.txt      # Python dependencies
├── .env.example         # Environment variables template
├── models/
│   ├── database.py      # Database connection
│   ├── user.py          # User model
│   └── progress.py      # Progress model
├── routes/
│   ├── auth.py          # Authentication routes
│   ├── progress.py      # Progress routes
│   ├── bookmarks.py     # Bookmark routes
│   ├── study_notes.py   # Study notes routes
│   └── flashcards.py    # Flashcard routes
└── uploads/             # File uploads directory
```

## Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- CORS protection
- Input validation
- Secure environment variables
- MongoDB injection protection

## Deployment

### Using Docker

Create a `Dockerfile`:
```dockerfile
FROM python:3.9-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:5000", "app:create_app()"]
```

### Using Heroku

```bash
heroku create faangify-api
heroku addons:create mongolab
git push heroku main
```

### Environment Variables for Production

Make sure to set these in your production environment:
- `FLASK_ENV=production`
- `JWT_SECRET_KEY` (strong random key)
- `MONGODB_URI` (production MongoDB URI)
- `SECRET_KEY` (strong random key)

## Monitoring

- Health check endpoint: `GET /api/health`
- MongoDB connection status
- Error logging to console/file

## Contributing

1. Create feature branch
2. Make changes
3. Test endpoints
4. Submit pull request

## License

MIT License

## Support

For issues and questions, please open an issue on GitHub.

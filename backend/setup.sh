#!/bin/bash

# FAANGify Backend Setup Script
# This script sets up the Flask backend with MongoDB

echo "🚀 FAANGify Backend Setup"
echo "========================="

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.8+ first."
    exit 1
fi

echo "✅ Python 3 found"

# Check if MongoDB is installed
if ! command -v mongod &> /dev/null; then
    echo "⚠️  MongoDB is not installed or not in PATH"
    echo "Please install MongoDB from https://www.mongodb.com/try/download/community"
    read -p "Continue anyway? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
else
    echo "✅ MongoDB found"
fi

# Create virtual environment
echo "📦 Creating virtual environment..."
python3 -m venv venv

# Activate virtual environment
echo "🔧 Activating virtual environment..."
source venv/bin/activate

# Install dependencies
echo "📥 Installing Python dependencies..."
pip install --upgrade pip
pip install -r requirements.txt

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cp .env.example .env
    echo "⚠️  Please edit .env file with your configuration"
else
    echo "✅ .env file already exists"
fi

# Create uploads directory
echo "📁 Creating uploads directory..."
mkdir -p uploads
touch uploads/.gitkeep

# Test MongoDB connection
echo "🔍 Testing MongoDB connection..."
python3 -c "
from pymongo import MongoClient
try:
    client = MongoClient('mongodb://localhost:27017/', serverSelectionTimeoutMS=2000)
    client.server_info()
    print('✅ MongoDB connection successful')
except Exception as e:
    print('❌ MongoDB connection failed:', str(e))
    print('Please make sure MongoDB is running:')
    print('  macOS: brew services start mongodb-community')
    print('  Ubuntu: sudo systemctl start mongodb')
    print('  Windows: net start MongoDB')
"

echo ""
echo "✨ Setup complete!"
echo ""
echo "To start the backend server:"
echo "  1. Activate virtual environment: source venv/bin/activate"
echo "  2. Run the server: python app.py"
echo ""
echo "The API will be available at http://localhost:5000"
echo "Health check: http://localhost:5000/api/health"
echo ""

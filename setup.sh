#!/bin/bash

echo "🚀 Setting up Multi-Tenant Blogging Platform"
echo "============================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v16 or higher first."
    exit 1
fi

# Check if PostgreSQL is running
if ! pg_isready -q; then
    echo "❌ PostgreSQL is not running. Please start PostgreSQL first."
    exit 1
fi

echo "✅ Prerequisites check passed"

# Backend setup
echo ""
echo "🔧 Setting up Backend..."
cd backend

echo "Installing backend dependencies..."
npm install

echo "Setting up database..."
npm run setup-db

echo "✅ Backend setup complete"

# Frontend setup
echo ""
echo "🎨 Setting up Frontend..."
cd ../frontend

echo "Installing frontend dependencies..."
npm install

echo "✅ Frontend setup complete"

echo ""
echo "🎉 Setup complete! You can now start the platform:"
echo ""
echo "Backend:  cd backend && npm run dev"
echo "Frontend: cd frontend && npm run dev"
echo ""
echo "The platform will be available at:"
echo "Backend:  http://localhost:4001"
echo "Frontend: http://localhost:3001"
echo ""
echo "Default admin credentials:"
echo "Email: admin@example.com"
echo "Password: admin123"

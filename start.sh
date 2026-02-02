#!/bin/bash

# Clawdbot Dashboard - Start Script

echo "🚀 Starting Clawdbot Dashboard..."

# Install deps if needed
if [ ! -d "node_modules" ]; then
  echo "📦 Installing backend dependencies..."
  npm install
fi

if [ ! -d "frontend/node_modules" ]; then
  echo "📦 Installing frontend dependencies..."
  cd frontend && npm install --legacy-peer-deps && cd ..
fi

# Start both backend and frontend
echo "🎨 Starting development servers..."
npm run dev

#!/bin/bash

# Test Clawdbot Dashboard APIs

echo "🧪 Testing Clawdbot Dashboard APIs..."
echo ""

API="http://localhost:5174/api"

# Test health
echo "1️⃣  Health Check:"
curl -s "$API/health" | jq -r '.status + " - " + .workspace'
echo ""

# Test stats
echo "2️⃣  Dashboard Stats:"
curl -s "$API/stats" | jq '{memorySize: .memorySize, dailyLogs: .dailyLogs, skills: .skills}'
echo ""

# Test tips
echo "3️⃣  Tips Count:"
curl -s "$API/tips" | jq 'length'
echo "First tip:"
curl -s "$API/tips" | jq '.[0]'
echo ""

# Test tasks
echo "4️⃣  Tasks:"
curl -s "$API/tasks" | jq '.count'
echo ""

# Test memory
echo "5️⃣  Memory:"
curl -s "$API/memory" | jq '.exists'
echo ""

# Test skills
echo "6️⃣  Skills:"
curl -s "$API/skills" | jq '.total'
echo ""

echo "✅ All endpoints tested!"

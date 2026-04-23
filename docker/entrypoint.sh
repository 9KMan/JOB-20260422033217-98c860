#!/bin/sh
set -e
echo "Starting services..."

# Start NestJS backend
cd /app/backend
node dist/main.js &
BACKEND_PID=$!

# Start Next.js frontend
cd /app/frontend
npm start &
FRONTEND_PID=$!

# Start Golang API
/app/golang/api &
GOLANG_PID=$!

echo "All services started"
wait $BACKEND_PID $FRONTEND_PID $GOLANG_PID

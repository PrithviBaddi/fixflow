#!/bin/bash
echo "🚀 Starting FixFlow..."

cd fixflow-backend && npm run dev &
sleep 3
cd ../fixflow-web && npm run dev &
cd ../fixflow-mobile && npx expo start &

echo ""
echo "✅ FixFlow running!"
echo "Backend: http://localhost:3000"
echo "Web: http://localhost:5173"
echo "Mobile: Scan QR code"
echo ""
echo "Press Ctrl+C to stop"

wait

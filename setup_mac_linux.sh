#!/bin/bash
set -e

echo "============================================"
echo "  Fake News Detector - Setup (Mac/Linux)"
echo "============================================"

echo ""
echo "[1/4] Setting up Python backend..."
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

echo "[2/4] Training model on bundled dataset..."
python train.py

echo "[3/4] Setting up Node frontend..."
cd ../frontend
npm install

echo "[4/4] Done!"
echo ""
echo "============================================"
echo " HOW TO RUN:"
echo " Terminal 1 (backend):"
echo "   cd backend && source venv/bin/activate"
echo "   uvicorn main:app --reload --port 8000"
echo ""
echo " Terminal 2 (frontend):"
echo "   cd frontend && npm run dev"
echo ""
echo " Then open: http://localhost:5173"
echo "============================================"

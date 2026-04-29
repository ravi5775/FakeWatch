@echo off
echo ============================================
echo   Fake News Detector - Setup (Windows)
echo ============================================

:: --- Backend ---
echo.
echo [1/4] Setting up Python backend...
cd backend
python -m venv venv
call venv\Scripts\activate
pip install -r requirements.txt
echo [2/4] Training model on bundled dataset...
python train.py
echo.
echo Backend ready!

:: --- Frontend ---
cd ..\frontend
echo [3/4] Installing Node dependencies...
npm install
echo [4/4] Done!

echo.
echo ============================================
echo  HOW TO RUN:
echo  Terminal 1 (backend):
echo    cd backend
echo    venv\Scripts\activate
echo    uvicorn main:app --reload --port 8000
echo.
echo  Terminal 2 (frontend):
echo    cd frontend
echo    npm run dev
echo.
echo  Then open: http://localhost:5173
echo ============================================
pause

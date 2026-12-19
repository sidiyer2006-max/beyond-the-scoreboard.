@echo off
title BEYOND THE SCOREBOARD - Ball Badminton Analytics & XGBoost
echo =========================================================================
echo   BEYOND THE SCOREBOARD: Intelligent Ball Badminton Analytics
echo =========================================================================
echo.
echo [1/3] Checking Python dependencies...
cd /d "%~dp0backend"
python -c "import fastapi, uvicorn, xgboost, sklearn, pandas, numpy; print('All core ML & Backend dependencies verified!')"
if %errorlevel% neq 0 (
    echo Installing missing requirements...
    pip install -r requirements.txt
)

echo.
echo [2/3] Initializing Database and Trained XGBoost Model...
python seed_data.py

echo.
echo [3/3] Launching Beyond the Scoreboard Platform on http://localhost:8000 ...
start http://localhost:8000
python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload
pause

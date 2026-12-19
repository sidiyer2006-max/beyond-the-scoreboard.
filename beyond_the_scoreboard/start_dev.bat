@echo off
title BEYOND THE SCOREBOARD - Full-Stack Dev Mode
echo Starting Backend (FastAPI on Port 8000)...
start cmd /k "cd /d "%~dp0backend" && python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload"

echo Starting Frontend (Vite on Port 3000)...
start cmd /k "cd /d "%~dp0frontend" && npm run dev"

timeout /t 3 >nul
start http://localhost:3000

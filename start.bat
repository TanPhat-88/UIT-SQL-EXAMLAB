@echo off
chcp 65001 >nul
echo ================================================================
echo   UIT SQL ExamLab - Luyen 32 Bo De Thuc Hanh CSDL UIT (288 cau)
echo   Mo trinh duyet tai: http://localhost:5174
echo ================================================================
cd /d "%~dp0"
start "" "http://localhost:5174"
python server.py 5174

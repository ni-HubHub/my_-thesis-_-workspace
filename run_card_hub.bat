@echo off
chcp 65001 >nul
title 學術卡片中心 (Card Hub) - thesis_env
set PYTHONDONTWRITEBYTECODE=1

echo ===================================================
echo   啟動 Streamlit 學術卡片中心 (Card Hub)
echo ===================================================

set "PYTHON_EXE=C:\Users\ni1209\.venvs\thesis_env\python.exe"

if exist "%PYTHON_EXE%" (
    echo [thesis_env] 啟用集中式環境: %PYTHON_EXE%
    "%PYTHON_EXE%" -B -m streamlit run "skills\academic_reading_card\scripts\card_hub_app.py"
) else (
    echo [警告] 找不到 %PYTHON_EXE%，嘗試使用系統 python...
    python -B -m streamlit run "skills\academic_reading_card\scripts\card_hub_app.py"
)

pause

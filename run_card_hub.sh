#!/usr/bin/env bash
export PYTHONDONTWRITEBYTECODE=1

echo "==================================================="
echo "  啟動 Streamlit 學術卡片中心 (Card Hub)"
echo "==================================================="

PYTHON_EXE="$HOME/.venvs/thesis_env/bin/python"

if [ -f "$PYTHON_EXE" ]; then
    echo "[thesis_env] 啟用集中式環境: $PYTHON_EXE"
    "$PYTHON_EXE" -B -m streamlit run skills/academic_reading_card/scripts/card_hub_app.py
else
    echo "[警告] 找不到 $PYTHON_EXE，嘗試使用系統 python3..."
    python3 -B -m streamlit run skills/academic_reading_card/scripts/card_hub_app.py
fi

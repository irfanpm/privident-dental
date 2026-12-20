@echo off
cd /d "%~dp0"
title Provident local preview - port 3009
echo Provident preview: http://localhost:3009/
echo Keep this window open. Press Ctrl+C to stop.
python -u scripts\preview-server.py
pause

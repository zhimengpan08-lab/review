@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ============================================
echo   StudyHub 本地服务器
echo   本机访问：http://127.0.0.1:4173/
echo   同一 Wi-Fi 下的平板：http://本机局域网IP:4173/
echo   （AI 点评只在运行 Ollama 的这台电脑上可用）
echo ============================================
echo.
start "" cmd /c "timeout /t 2 >nul & start http://127.0.0.1:4173/"
where py >nul 2>nul
if %errorlevel%==0 (
  py -m http.server 4173 --bind 0.0.0.0
) else (
  python -m http.server 4173 --bind 0.0.0.0
)
echo.
echo 服务器已停止。关闭此窗口即可。
pause

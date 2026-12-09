@echo off
chcp 65001 >nul
cd /d "%~dp0"

REM 尝试自动开防火墙；失败则给出手动步骤
netsh advfirewall firewall show rule name="StudyHub 4173" >nul 2>nul
if %errorlevel% neq 0 (
  echo 正在为 4173 端口添加防火墙放行...
  powershell -NoProfile -Command "New-NetFirewallRule -DisplayName 'StudyHub 4173' -Direction Inbound -Action Allow -Protocol TCP -LocalPort 4173" >nul 2>nul
  if %errorlevel% neq 0 (
    echo.
    echo [注意] 自动添加防火墙规则失败（没有管理员权限）。
    echo 平板/手机若访问不了，请：右键本脚本 - 以管理员身份运行 一次即可。
    echo.
  )
)

REM 取本机局域网 IP
for /f "tokens=15" %%a in ('ipconfig ^| findstr "IPv4"') do (
  set "LAN_IP=%%a"
  goto :got_ip
)
:got_ip

echo ============================================
echo   StudyHub 本地服务器已启动
echo   本机访问：      http://127.0.0.1:4173/
if defined LAN_IP (
  echo   平板/手机访问： http://%LAN_IP%:4173/
) else (
  echo   平板/手机访问： http://你的局域网IP:4173/
)
echo   （AI 点评只在这台电脑上可用）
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

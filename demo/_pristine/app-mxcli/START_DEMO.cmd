@echo off
setlocal
cd /d "%~dp0"
title mxcli demo
set "MISSING="
echo Checking what the demo needs...
call :need code "VS Code, installed with Add to PATH ticked"
call :need mxcli "mxcli"
call :need npx "Node.js, for the Playwright browser"
if exist ".github\prompts\demo.prompt.md" goto files_ok
echo   MISSING  the demo prompt: unzip the demo again
set "MISSING=1"
:files_ok
netstat -ano | findstr /r /c:":8087 .*LISTENING" >nul
if errorlevel 1 goto port_ok
echo   NOTE     Port 8087 is in use, an old demo app may still be running.
echo            Stop it with:  mxcli run stop -p DemoMxcli.mpr
:port_ok
if not defined MISSING goto open
echo.
echo Fix the lines marked MISSING, then start this file again.
pause
exit /b 1

:open
echo.
echo Opening VS Code on the right folder: "%CD%"
call code -n "%CD%"
echo.
echo In VS Code:
echo   1. Trust the folder if it asks.
echo   2. Open .vscode\mcp.json and click Start above "playwright".
echo   3. Open Copilot Chat with Ctrl+Alt+I, choose Agent, check you are signed in.
echo   4. Type /demo, pick it from the list, press Enter.
echo.
echo If /demo is not in the list: copy all of PASTE_THIS_PROMPT.md into the chat.
pause
exit /b 0

:need
where %1 >nul 2>nul
if errorlevel 1 goto need_missing
echo   ok       %~2
exit /b 0
:need_missing
echo   MISSING  %~2
set "MISSING=1"
exit /b 0

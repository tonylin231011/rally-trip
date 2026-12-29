@echo off
cd /d "%~dp0"
where node.exe >nul 2>nul
if errorlevel 1 goto fallback
node.exe serve.mjs --open
goto done
:fallback
if exist "%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" (
  "%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" serve.mjs --open
) else (
  echo Install Node.js 18 or later, then double-click again.
  pause
)
:done
if errorlevel 1 pause

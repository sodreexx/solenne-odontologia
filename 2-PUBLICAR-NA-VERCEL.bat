@echo off
cd /d "%~dp0"
echo Publicando como PREVIEW (sem --prod). O login abre no navegador.
call npx vercel
pause

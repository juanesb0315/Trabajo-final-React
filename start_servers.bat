@echo off
title TiendaOnline - Iniciando Servidores
echo ===================================
echo   TiendaOnline - Iniciar Servidores
echo ===================================
echo.

echo [1/2] Iniciando BACKEND (API)...
start "Backend-API" cmd /k "C: && cd \Users\marul\OneDrive\Documentos\esteban\tienda-online\backend && echo Backend iniciado en http://localhost:5000 && node server.js"
timeout /t 3 >nul

echo [2/2] Iniciando FRONTEND (React)...
start "Frontend-App" cmd /k "C: && cd \Users\marul\OneDrive\Documentos\esteban\tienda-online\frontend && echo Frontend iniciado en http://localhost:5173 && npx vite"
timeout /t 3 >nul

echo.
echo ===================================
echo  Servidores iniciados!
echo  - Backend:  http://localhost:5000
echo  - Frontend: http://localhost:5173
echo  - Admin:    admin@tienda.com / admin123
echo ===================================
echo.
pause >nul
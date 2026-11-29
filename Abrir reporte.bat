@echo off
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
    echo No se encontro Node.js en este equipo.
    echo Instala Node.js y vuelve a abrir este archivo.
    echo Descarga oficial: https://nodejs.org/
    pause
    exit /b 1
)

echo Generando el reporte de Cafe Origen...
echo.
node "src\reporte.js"

echo.
echo Reporte finalizado. Puedes cerrar esta ventana.
pause

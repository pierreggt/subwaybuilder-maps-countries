@echo off
set SCRIPT_DIR=%~dp0
set TARGET=%SCRIPT_DIR%..\..\cities\data\NLD
set VERSION=1.30.0
echo [Netherlands Mod] Copying data files to cities\data\NLD...
if not exist "%TARGET%" mkdir "%TARGET%"
copy /Y "%SCRIPT_DIR%data\NLD\*" "%TARGET%\" >nul
echo [Netherlands Mod] Data files copied successfully.
if not exist "%SCRIPT_DIR%pmtiles.exe" (
    echo [Netherlands Mod] Downloading pmtiles.exe...
    curl -L -f -o "%SCRIPT_DIR%pmtiles.zip" "https://github.com/protomaps/go-pmtiles/releases/download/v%VERSION%/go-pmtiles-%VERSION%_Windows_x86_64.zip"
    tar -xf "%SCRIPT_DIR%pmtiles.zip" -C "%SCRIPT_DIR%"
    del "%SCRIPT_DIR%pmtiles.zip"
)
echo [Netherlands Mod] Starting tile server on port 8102...
"%SCRIPT_DIR%pmtiles.exe" serve "%SCRIPT_DIR%" --port 8102 --cors=*

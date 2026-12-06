@echo off
chcp 65001 >nul
echo ============================================
echo   Premiere mise en ligne de votre portfolio
echo ============================================
echo.
where git >nul 2>nul
if errorlevel 1 (
  echo Git n'est pas installe sur cet ordinateur.
  echo Installez-le depuis https://git-scm.com/download/win puis relancez ce fichier.
  pause
  exit /b
)
echo Avant de continuer, creez un depot VIDE sur https://github.com/new
echo  - Repository name : par exemple portfolio
echo  - Public
echo  - Ne cochez AUCUNE case (pas de README)
echo.
set /p U=Votre nom de compte GitHub : 
set /p R=Nom du depot (ex: portfolio) : 
echo.
if not exist ".github\workflows" mkdir ".github\workflows"
copy /Y "deploy-github.yml" ".github\workflows\deploy.yml" >nul
powershell -NoProfile -Command "(Get-Content -Raw -Encoding UTF8 index.html) -replace '__SITE__','https://%U%.github.io/%R%/' | Set-Content -Encoding UTF8 index.html"
if not exist ".git" git init -b main
git add -A
git -c user.name="Malick Badiane" -c user.email="elhadjimalickaidara69@gmail.com" commit -m "Premiere version du portfolio"
git remote remove origin >nul 2>nul
git remote add origin https://github.com/%U%/%R%.git
git push -u origin main
echo.
echo ============================================
echo  Envoi termine. Derniere etape, une seule fois :
echo  1. Ouvrez https://github.com/%U%/%R%/settings/pages
echo  2. Dans "Source", choisissez "GitHub Actions"
echo  3. Attendez 1 minute : le site sera sur
echo     https://%U%.github.io/%R%/
echo ============================================
pause

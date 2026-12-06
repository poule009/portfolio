@echo off
chcp 65001 >nul
echo ============================================
echo   Mise a jour du portfolio
echo ============================================
cd /d "%~dp0"
where git >nul 2>nul
if errorlevel 1 (
  echo Git n'est pas installe. Installez-le depuis https://git-scm.com/download/win
  pause
  exit /b
)
echo.
echo 1/3  Construction du site...
call npm run build
if errorlevel 1 (
  echo Erreur pendant la construction. Copiez le message ci-dessus et envoyez-le a Claude.
  pause
  exit /b
)
if exist docs rmdir /s /q docs
xcopy /e /i /y /q dist docs >nul
type nul > docs\.nojekyll
if exist ".github" rmdir /s /q ".github"
echo.
echo 2/3  Envoi sur GitHub...
git add -A
git -c user.name="Malick Badiane" -c user.email="elhadjimalickaidara69@gmail.com" commit -m "Mise a jour du site"
git push -u origin main
echo.
echo 3/3  Termine. Le site se met a jour sur https://poule009.github.io/portfolio/ dans 1 a 2 minutes.
echo ============================================
pause

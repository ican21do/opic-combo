@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo ================================================================
echo   🚀 OPIc Combo Studio — GitHub Pages 자동 업로드 도우미
echo   (개인 녹음 폴더 recordings/ 는 .gitignore 에 의해 자동 제외됩니다)
echo ================================================================
echo.

git remote get-url origin >nul 2>&1
if errorlevel 1 (
    echo [초기 연결] GitHub에서 만든 빈 저장소 주소를 붙여넣어 주세요.
    echo 예시: https://github.com/내아이디/opic-combo.git
    echo.
    set /p REPO_URL="저장소 주소 입력: "
    if "%REPO_URL%"=="" (
        echo 주소가 입력되지 않아 종료합니다.
        pause
        exit /b 1
    )
    git remote add origin "%REPO_URL%"
)

git add -A
git diff --cached --quiet
if errorlevel 1 (
    git commit -m "Update OPIc Combo Studio"
)

echo.
echo GitHub로 업로드를 시작합니다... (처음 실행 시 브라우저 로그인 창이 뜰 수 있습니다)
git branch -M main
git push -u origin main

if errorlevel 1 (
    echo.
    echo [오류] 업로드에 실패했습니다. 저장소 주소 또는 GitHub 로그인을 확인해 주세요.
) else (
    echo.
    echo ================================================================
    echo   ✅ 업로드 완료!
    echo   GitHub 저장소의 [Settings] -^> [Pages] 메뉴에서
    echo   Source 를 'GitHub Actions' 로 선택하면 30초 뒤 배포 주소가 활성화됩니다!
    echo ================================================================
)
pause

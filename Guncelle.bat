@echo off
cd /d "%~dp0"
echo Guncelleme cekiliyor...
echo.
git pull --ff-only
if errorlevel 1 goto hata
echo.
echo Tamam. Simdi Chrome'da chrome://extensions sayfasini ac,
echo eklentinin kartindaki yenile dugmesine bas ve Instagram sekmesini yenile.
goto son
:hata
echo.
echo Guncelleme cekilemedi. Yukaridaki hata mesajina bak.
echo Git kurulu degilse: https://git-scm.com/download/win
:son
echo.
pause

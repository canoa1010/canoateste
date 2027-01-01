@echo off
REM Sincroniza o cerebro do site com o vault Obsidian/Graphify
set SITE=C:\Users\canoa\Desktop\freeai
set VAULT=C:\Users\canoa\Desktop\cerebro\CANOACEREBRO

echo === Pull do site ===
cd /d %SITE%
git pull origin feat/supabase-config

echo === Copiar brain.md ===
copy %SITE%\docs\brain.md %VAULT%\brain-canoa.md

echo === Copiar brain.json ===
copy %SITE%\docs\brain.json %VAULT%\brain-canoa.json

echo === Atualizar Graphify ===
cd /d %VAULT%
graphify update .

echo === Pronto! ===
pause
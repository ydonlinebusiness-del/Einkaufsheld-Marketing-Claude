#!/bin/bash
clear
echo "╔══════════════════════════════════════╗"
echo "║   Einkaufsheld → GitHub hochladen   ║"
echo "╚══════════════════════════════════════╝"
echo ""
echo "Du brauchst ein GitHub Personal Access Token."
echo "Falls du noch keins hast:"
echo "→ github.com/settings/tokens/new"
echo "  Scopes: repo ✓  workflow ✓"
echo ""
echo "Token eingeben (wird nicht angezeigt):"
read -s TOKEN
echo ""

if [ -z "$TOKEN" ]; then
  echo "❌ Kein Token eingegeben. Abgebrochen."
  echo ""; echo "Drücke Enter zum Schließen."; read; exit 1
fi

REPO="https://x-oauth-basic:${TOKEN}@github.com/ydonlinebusiness-del/Einkaufsheld-Marketing-Claude.git"

echo "⏳ Verbinde mit GitHub..."

# Move into the folder where this script lives
cd "$(dirname "$0")"

# Init git if needed
if [ ! -d ".git" ]; then
  git init -q
  git checkout -b main 2>/dev/null || true
fi

git remote remove origin 2>/dev/null || true
git remote add origin "$REPO"

echo "⏳ Dateien vorbereiten..."
git add -A
git diff --cached --quiet && echo "Keine neuen Änderungen." || git commit -q -m "Einkaufsheld Marketing Pipeline"

echo "⏳ Zu GitHub hochladen..."
git push -u origin main --force 2>&1

if [ $? -eq 0 ]; then
  echo ""
  echo "✅ Fertig! Alles ist auf GitHub:"
  echo "   github.com/ydonlinebusiness-del/Einkaufsheld-Marketing-Claude"
else
  echo ""
  echo "❌ Fehler beim Hochladen. Prüfe ob das Token gültig ist."
fi

echo ""
echo "Drücke Enter zum Schließen."
read

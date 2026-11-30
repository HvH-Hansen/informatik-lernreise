#!/usr/bin/env bash
# Deinstaller für Linux (belässt Nutzer-config.js, falls im Systemmodus nicht gelöscht werden soll)
set -euo pipefail

if [ "${1:-}" = "--system" ] || [ "$(id -u)" -eq 0 ]; then
  rm -rf /opt/informatik-lernreise
  rm -f /usr/local/bin/informatik-lernreise
  rm -f /usr/share/applications/informatik-lernreise.desktop
  rm -f /usr/share/icons/hicolor/scalable/apps/informatik-lernreise.svg
else
  rm -rf "${XDG_DATA_HOME:-$HOME/.local/share}/informatik-lernreise"
  rm -f "$HOME/.local/bin/informatik-lernreise"
  rm -f "${XDG_DATA_HOME:-$HOME/.local/share}/applications/informatik-lernreise.desktop"
  rm -f "${XDG_DATA_HOME:-$HOME/.local/share}/icons/hicolor/scalable/apps/informatik-lernreise.svg"
fi

echo "[OK] Informatik Lernreise wurde entfernt."

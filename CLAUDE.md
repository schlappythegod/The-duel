# Das Duell – Arbeitsanleitung für Claude

Pixel-Art-Bossrush mit offener Welt (deutsche Oberfläche). Läuft als installierbare Web-App (PWA)
über GitHub Pages: **https://schlappythegod.github.io/The-duel/**. Der Spieler nutzt sie auf einem
Samsung-Handy. Er schreibt Englisch oder Deutsch; im Spiel bleibt alles Deutsch.

## Aufbau des Repos
- Hauptverzeichnis = die ausgelieferte App: `index.html` (ganzes Spiel in einer Datei), `manifest.webmanifest`,
  `sw.js` (Offline-Dienst, Version im Cache-Namen), Symbole. Nie von Hand bearbeiten – wird gebaut.
- `dev/duell/` = Quellen:
  - `orig.html` (Grundspiel) + `patch_a.py` … `patch_e.py` (Textersetzungen auf orig.html)
  - `w1_data.js` … `w28_app.js` (Module, in `build.py` in Reihenfolge eingefügt; spätere Module überschreiben/umhüllen frühere Funktionen)
  - `build.py` → `dev/duell/index.html` (Fassung für das claude.ai-Artefakt)
  - `pwa_build.py` → `dev/duell/app/` (PWA-Fassung mit Manifest, `window.DUELL_PWA=1`, `DUELL_VER`)
  - `mkicons.py` (Pixel-Symbol „Aschenritter“), `deploy.sh` (bauen, kopieren, committen, pushen)
- `dev/tests/` = Puppeteer-Tests (`shot3.js <html> <test.js> <prefix>` hoch, `shot3l.js` quer, `clicks2.js [land]`,
  `rot.js`, `t_stress.js`, `t_pwa.js` für Offline/Installierbarkeit). Vorher `npm i` in dev/tests.

## Bauen & veröffentlichen
1. Arbeitsordner anlegen: `cp -r dev/duell /home/claude/duell && cp -r dev/tests /home/claude/tests && (cd /home/claude/tests && npm i)`
2. Ändern in `/home/claude/duell` (neue Funktionen am besten als neues Modul `w29_….js`, in `build.py` eintragen).
3. Testen (Tests mit `../duell/index.html`).
4. `SITE=<Pfad dieses Repos> sh /home/claude/duell/deploy.sh "Beschreibung"` – baut, kopiert App + Quellen,
   pusht `main` **und** `main:gh-pages` (Pages veröffentlicht vom Zweig gh-pages).
5. Optional auch das claude.ai-Artefakt aktualisieren (Slug `755bfcbf-3437-4c6f-9758-a4aa7b76fa35`, Datei `dev/duell/index.html`).

Die App holt sich neue Versionen selbst (Netz zuerst, offline aus dem Speicher) und zeigt „✓ Update installiert“.

## Regeln aus bisherigen Wünschen
- Nur Modi „Story“ und „Fortsetzen“ im Titel; Steuerung & Tipps-Schalter im ⚙-Menü.
- Einheitlicher Dark-Fantasy-Pixelstil; Held = „Aschenritter“ (eigenes Design, keine fremden Figuren nachbauen).
- Vor größeren Umbauten kurz Meinung sagen und offene Fragen stellen, dann umsetzen.
- Spielstände: `localStorage` (`duell_save` u. a.); Übertragen über ⚙ → System → Spielstand exportieren/importieren.

# Das Duell – Arbeitsanleitung für Claude

Pixel-Art-Bossrush mit offener Welt (deutsche Oberfläche). Läuft als installierbare Web-App (PWA)
über GitHub Pages: **https://schlappythegod.github.io/The-duel/**. Der Spieler nutzt sie auf einem
Samsung-Handy. Er schreibt Englisch oder Deutsch; im Spiel bleibt alles Deutsch.

## Aufbau des Repos
- Hauptverzeichnis = die ausgelieferte App: `index.html` (ganzes Spiel in einer Datei), `manifest.webmanifest`,
  `sw.js` (Offline-Dienst, Version im Cache-Namen), Symbole. Nie von Hand bearbeiten – wird gebaut.
- `dev/duell/` = Quellen:
  - `orig.html` (Grundspiel) + `patch_a.py` … `patch_e.py` (Textersetzungen auf orig.html)
  - `w1_data.js` … `w30_events.js` (Module, in `build.py` in Reihenfolge eingefügt; spätere Module überschreiben/umhüllen frühere Funktionen)
  - `w29_variety.js`: Zufallswelt pro neuem Spiel/NG+ (`RN.ow.seed`; Saat 0 = alte Ursprungswelt für alte Spielstände),
    Waffen-Eigenschaften (`RN.wt`) + Umschmieden am Schrein (XP oder Wandelrune `RN.rn`), Pfade/Perks alle 3 Level (`RN.pk`),
    Schwüre beim Start/NG+ (`RN.oath`), NG+ auch am Schrein nach dem Sieg, Bodenbeute (`LDR`).
  - `w30_events.js`: Zufalls-Ereignisse in der Welt (`EVD`: Blutmond, Phantom, Glutdieb, Händlerin Selka, Sternschnuppe,
    Nebelsturm, Hüter-Echo, Glutregen, Hilferuf) und mutierte Bosse im NG+ (`RN.mut`, `MUT`, `MSIG`).
    Test-Hilfen in der Konsole: `evStart('blut')`, `EVQ.t=1` (nächstes Ereignis sofort).
  - `w25b_scale.js`: Welt-Maßstab `WK` (1.4, in `w1_data.js`: WN/WW/WH/FGW/TX/TY). Alle Ortsdaten werden mit `KP()` gestreckt,
    der Thronbezirk um (100,88) bleibt in Originalgröße. Alte Spielstände werden einmalig umgerechnet (`RN.ow.wk`).
  - `w31_lore.js` (Chronik, Inschriften, Waffenlore, Neun Kronen = Akrostichon SOLMARETH), `w32_war.js` (Völker, Schlachten,
    Ansehen/Titel), `w33_god.js` (Endgott Solmareth, Sternenriss am Thron, drei Enden), `w34_hires.js` (Figuren-Sprites per Scale2x/3x feiner).
  - `w00_perf.js` (vorne im ersten Script: alle 2D-Canvas CPU-gestützt, gegen GPU-Rücklesen der riesigen Weltkarte), `w35_perf.js` (Licht in halber Auflösung mit Sprite-Cache, Sprites vorbauen, Sparmodus `LOWQ` bei <40 FPS).
  - `w36_perf2.js`: 60-Bilder-Deckel für 120-Hz-Handys, Ladeschirm „Die Welt erwacht …“ vor dem Weltbau (Fortsetzen + Ende des Intros),
    ⚙ → System → Grafik: Schnell-Modus (`GFXF`) und Leistungsanzeige (FPS, Logik/Bild/Licht in ms), Versionsnummer.
  - `w37_music.js`: WebAudio-Musik ohne Dateien. Themen in `MTH` (title, rast, r0…r14 je Region, hoehle, krieg, feld, b<Bossindex>),
    Melodien per Motiv-Generator (`muGen`, feste Saat), Phase 2 = Thema+`x` (schneller, härteres Schlagzeug). Auswahl in `muWant()`.
    ⚙ → System → „Musik“ (`duell_mus`), „Ton aus“ stoppt auch Musik; im Hintergrund wird `AC` angehalten.
  - `w38_boss.js`: Bosse ~2× zäher (`BXHP` 1.8 Leben, Höchstwunde `BXCAP` 3,4 %), eigene Phase-2-Gestalt je Hauptboss in `BX2`
    (Farbverlauf-Umfärbung der Kunst über `artImg`-Hülle, Aura `bxAura`, Raumgefahr `bxHz`), Sprüche im Kampf `BXL`
    (Start, Phase 2, wenig Leben, harter Treffer, Heiltrank, Haltung gebrochen) als Sprechblase `#bxb`,
    Geister nutzen die Angriffe ihres Bosses (`SPK` Zuordnung Zug→Geisterangriff, eigene Geschosse `SPB/SPM/SPL`, Schaden ≤ ~9,5 % Bossleben).
    Einige Zeichenfunktionen werden zur Laufzeit per Text-Ersetzung angepasst (`BXPT` zeigt, welche geklappt haben).
  - Wichtig: ALLE globalen Namen (Hüll-Variablen `var _xyz=fn`, aber auch normale `var`/`function`) teilen sich einen Namensraum –
    pro Modul ein eigenes Präfix nehmen und neue Namen vorher in `index.html` suchen (z. B. war `PREW` schon von den Zwischensequenzen belegt)!
  - `build.py` → `dev/duell/index.html` (Fassung für das claude.ai-Artefakt)
  - `pwa_build.py` → `dev/duell/app/` (PWA-Fassung mit Manifest, `window.DUELL_PWA=1`, `DUELL_VER`)
  - `mkicons.py` (Pixel-Symbol „Aschenritter“), `deploy.sh` (bauen, kopieren, committen, pushen)
- `dev/tests/` = Puppeteer-Tests (`shot3.js <html> <test.js> <prefix>` hoch, `shot3l.js` quer, `clicks2.js [land]`,
  `rot.js`, `t_stress.js`, `t_pwa.js` für Offline/Installierbarkeit). Vorher `npm i` in dev/tests.

## Bauen & veröffentlichen
1. Arbeitsordner anlegen: `cp -r dev/duell /home/claude/duell && cp -r dev/tests /home/claude/tests && (cd /home/claude/tests && npm i)`
2. Ändern in `/home/claude/duell` (neue Funktionen am besten als neues Modul `w39_….js`, in `build.py` eintragen).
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
- Spiel soll lange motivieren und **schwer** bleiben (Tage/Wochen): Belohnungen an `cost()` koppeln, Ereignis-Gegner eine Stufe härter.
- Bosse sollen etwa doppelt so viel aushalten wie vor Dez. 2026; Musik überall als volle Stücke; Bosse reden nur zu Schlüsselmomenten.
- Wunsch-Schwerpunkt: Zufalls-Ereignisse. Neue Ereignisse als Eintrag in `EVD` (w30) ergänzen.

# Connect Tarot Cinema – Produktionsplan

**Stand:** 20.12.2026  
**Kartensatz:** 78 Karten (22 Große Arkana + 56 Kleine Arkana)

## Ablauf
1. Magische Einstiegswelt ohne sichtbare Karte.
2. „Karte ziehen“ startet den Übergang.
3. Die Karte erscheint groß und zentral.
4. Die jeweilige Figur tritt aus der Karte und führt ihre individuelle Szene aus (Ziel: ca. 10 Sekunden).
5. Die Figur kehrt in die Karte zurück.
6. Die Karte bleibt kurz stehen; anschließend erscheint das Orakel mit der persönlichen Deutung.

## Video-Produktion
- Pro Karte genau ein eigener Clip, kein zufälliges Wiederverwenden einer anderen Kartenanimation.
- Format: MP4, Hochformat 9:16, Ziel-Länge ca. 10 Sekunden.
- Dateipfad: `/assets/tarot/video/<card-id>.mp4`
- Jede Karte besitzt im Manifest einen individuellen Google-Flow-Prompt.
- Status im Manifest: `pending` → `generated` → `approved` → `integrated`.

## Produktionsreihenfolge
1. **Proof of Quality:** „Die Sonne“ (ID `major-19`). Erst Bildsprache, Figurenbewegung, Übergang aus der Karte und Rückkehr in die Karte prüfen.
2. Nach Freigabe weitere Große Arkana produzieren.
3. Danach Kleine Arkana nach Farben: Stäbe, Kelche, Schwerter, Münzen.

## Technische Regeln
- Manifestdatei: `connect-tarot-manifest.json`.
- Videos werden erst eingebunden, wenn sie tatsächlich erzeugt und geprüft wurden.
- Bis dahin bleibt ein ehrlicher statischer Fallback; keine CSS-Animation als Film ausgeben.
- Der Tarot-Player soll fehlende Clips überspringen können, ohne die Deutung zu verhindern.
- Keine Änderungen an Social Feed, Profilen, Wallet oder Coins im Rahmen dieser Arbeit.

## Hinweis
Die 78 Karten, individuellen Szenen und Prompts sind vorbereitet. Die eigentlichen Filmclips müssen mit Google Flow/Kling erzeugt und anschließend in den jeweiligen Video-Pfad gelegt werden.

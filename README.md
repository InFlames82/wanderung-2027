# Wanderwochenende 2027

Live: https://inflames82.github.io/wanderung-2027/ (Plan Hinterzarten)

Die Seite im Hauptverzeichnis (index.html, assets/) ist der fertige Build.
Der Quellcode (Vite + Vue 3 + Pinia + Bootstrap 5 + Leaflet) liegt in `quelle/`.

## Ändern und neu veröffentlichen

```bash
cd quelle
npm install
npm run dev          # lokal ansehen
npm run build        # Build nach quelle/dist
rm -rf ../assets && cp -r dist/index.html dist/assets ..
```

Danach committen und pushen, GitHub Pages veröffentlicht den Stand von `master`.

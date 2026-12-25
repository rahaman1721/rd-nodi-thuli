# Changelog — RD NODI THULI

## [1.0.0] — 2026-12-22
### Added
- **Monochrome Pure-Black Studio UI (`#0A0A0A`)**: 2-column React 19 + TypeScript + Tailwind CSS interface with `Upload Folder` (`webkitdirectory`), `Upload All Videos`, recursive drag-and-drop, and light/dark toggle.
- **Collision-Free Frame Naming Engine**: Guarantees `0%` filename overwrites across unlimited nested folders even when every input video shares the same filename (`slug_unique`, `timestamp_unique`, `uuid` strategies + optional `manifest.csv`).
- **FPS, Resolution, Trim & Quality Controls**: Presets (`0.5`–`10 FPS`, `All`), custom FPS (`0.05`–`120`), output formats (`JPG`, `PNG`, `WebP`), scaling (`Original`, `1080p`, `720p`, `480p`, `224x224`, `160x160`), trim windows, and live frame preview thumbnails.
- **Python Starlette ASGI Server & CLI Bot**: Supports up to `10,000` multipart files per batch, strict path/UUID validation, FFmpeg + OpenCV fallback extraction, and standalone `app.cli` mode.

# System Architecture — RD NODI THULI (Showcase Overview)

> *Every frame has a story.* Monochrome Pure-Black Video-to-Frames ZIP Studio & Headless Batch CLI designed for **0% filename collisions** across nested folders.

## High-Level Data Flow

```mermaid
flowchart LR
    UI["React 19 + TypeScript Studio (#0A0A0A)"] --> API["Python 3.11 Starlette ASGI Service"]
    CLI["Batch Folder CLI Mode"] --> ENGINE["FFmpeg / FFprobe + OpenCV Frame Pipeline"]
    API --> ENGINE
    ENGINE --> NAMING["Zero-Collision Filename Generator + manifest.csv"]
    NAMING --> ZIP["Compressed Archive + Preview Thumbnails"]
```

## Core Design Principles
- **Determinism + Collision Immunity:** Preserves folder hierarchy metadata (`relativePath` digest) paired with sequence indices and cryptographic nonces so identically named videos (`video.mp4`) across arbitrary folders never overwrite each other.
- **Hybrid Decode Reliability:** Combines FFmpeg/FFprobe performance with automatic OpenCV fallback decoding.
- **Ephemeral Privacy:** Source videos are purged immediately upon archive assembly; no external cloud APIs or telemetry are used.

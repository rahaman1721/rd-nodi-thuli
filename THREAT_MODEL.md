# Threat Model — RD NODI THULI (Showcase Overview)

## 1. Protected Assets
- Proprietary backend, frontend, and container source code (kept outside public GitHub repositories)
- Ephemeral uploaded video files and extracted ZIP archives inside runtime job workspaces
- Subprocess execution boundary around media decoding (`FFmpeg` / `FFprobe`)

## 2. Trust Boundaries & Mitigations

| Threat Vector | Architectural Mitigation | Verification Status |
|:---|:---|:---|
| **Proprietary Code Leakage** | Automated `hygiene.yml` CI blocks accidental pushes of `backend/`, `frontend/`, or `Dockerfile` into the public showcase repository | Enforced in CI |
| **Path Traversal** | Uploaded media writes solely to server-generated UUID subdirectories; downloads/previews validate strict hex job IDs and safe image suffixes | Enforced in service |
| **Command Injection** | Media decoding executes argument arrays (`shell=False`) rather than interpolated shell strings | Enforced in engine |
| **Filename Overwrites** | Path-hashed unique naming + sequence index + random nonce + `manifest.csv` prevents collisions across nested folders | Verified (`0%` collisions) |
| **Disk Exhaustion** | Raw video uploads are deleted right after ZIP packaging with bounded job retention | Enforced in runtime |

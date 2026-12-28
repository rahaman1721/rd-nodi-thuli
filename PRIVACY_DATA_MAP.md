# Privacy & Data Map — RD NODI THULI

| Data Category | Source | Purpose | Retention & Lifecycle | Third-Party Sharing |
|:---|:---|:---|:---|:---|
| **Uploaded Video Clips** | User folder/file upload | Extract user-configured FPS image frames | Ephemeral per-job temp storage; **deleted immediately** after archive assembly | None (`0` cloud/API calls) |
| **Folder Relative Paths** | Browser folder upload / CLI | Compute deterministic path hashes & generate `manifest.csv` inside the ZIP | Packaged inside the user's downloaded archive only | None |
| **Extracted Previews & ZIP** | Media pipeline output | Thumbnail preview & `.zip` download | Bounded temporary retention; automatically pruned | None |
| **Analytics / Cookies / Telemetry** | None | Not collected | N/A | None |

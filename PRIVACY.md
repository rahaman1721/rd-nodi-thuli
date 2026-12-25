# Privacy Policy — RD NODI THULI

- **Local-First Processing:** Videos uploaded to the local Starlette backend or processed via the CLI are decoded entirely on your machine or trusted runtime using local `ffmpeg` / OpenCV processes.
- **Zero Telemetry or Analytics:** No external analytics SDKs, ad trackers, or third-party data-sharing endpoints exist in the frontend or backend.
- **Ephemeral Job Storage:** Uploaded temporary video copies live strictly inside isolated per-job UUID directories during extraction and are removed after generating the ZIP package.
- **Manifest Metadata:** The optional `manifest.csv` records relative filenames, video durations, timestamps, and unique output filenames purely inside your downloaded ZIP archive.

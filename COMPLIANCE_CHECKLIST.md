# Compliance & Hygiene Checklist — RD NODI THULI

- [x] **Proprietary Source Isolation:** Application code omitted from public repository and enforced via `.github/workflows/hygiene.yml`.
- [x] **Secret & Environment Hygiene:** `.gitignore` excludes `.env`, `.env.*`, binaries, and temporary archives; CI scans every tracked text file for secret patterns.
- [x] **Privacy-by-Design:** Documented in [PRIVACY.md](PRIVACY.md) and [PRIVACY_DATA_MAP.md](PRIVACY_DATA_MAP.md) with zero telemetry and ephemeral job cleanup.
- [x] **Security Controls:** Documented in [SECURITY.md](SECURITY.md) and [THREAT_MODEL.md](THREAT_MODEL.md) covering argument-array media execution and strict hex job/filename validation.

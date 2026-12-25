<div align="center">
  <img src="assets/animated-banner.svg" width="100%" alt="RD NODI THULI — Every frame has a story." />
</div>

<div align="center">

# 🎞️ RD NODI THULI — Batch Video-to-Frames ZIP Studio & CLI Bot

> **Every frame has a story.** Extract frames per second (FPS) from single videos or unlimited nested folders into **globally unique, collision-free image filenames** packaged in a `.zip` archive—so identically named videos across different folders never overwrite a single frame.

[![Python](https://img.shields.io/badge/Python-3.11-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![Starlette](https://img.shields.io/badge/Backend-Starlette_ASGI_%2B_Uvicorn-10B981?style=for-the-badge&logo=fastapi&logoColor=white)](https://www.starlette.io/)
[![FFmpeg](https://img.shields.io/badge/Media_Engine-FFmpeg_%2B_OpenCV-007808?style=for-the-badge&logo=ffmpeg&logoColor=white)](https://ffmpeg.org/)
[![React 19](https://img.shields.io/badge/Frontend-React_19_%2B_TypeScript-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Docker](https://img.shields.io/badge/Docker-Multi--Stage_Container-2496ED?style=for-the-badge&logo=docker&logoColor=white)](ARCHITECTURE.md)
[![Showcase](https://img.shields.io/badge/Repository-UI_Showcase_%26_Architecture-10B981?style=for-the-badge&logo=github&logoColor=white)](#)

</div>

> [!NOTE]
> **Product Showcase & Architecture Repository:** This repository presents the UI walkthrough, pure-black monochrome studio screenshots, collision-free pipeline architecture, and security/privacy specifications for **RD NODI THULI**. Application source code is intentionally omitted and kept private to protect proprietary product assets.

---

## 📸 Live Pure-Black Studio Walkthrough

| 1. Pure-Black Studio Overview (`Output` Tab) | 2. Queued Batch & FPS Selector (`FPS Rate` Tab) |
|:---:|:---:|
| <img src="screenshots/01_studio_dark_output.png" width="440" alt="RD NODI THULI Dark Studio Overview"/> | <img src="screenshots/02_fps_rate_and_queue.png" width="440" alt="Queued Videos and FPS Rate Settings"/> |
| *Monochrome `#0A0A0A` 2-column layout with Upload Folder, Upload All Videos & Output cards* | *Live queue activation (`Extract 2 FPS → ZIP (2)`), preset FPS chips & custom `0.05–120` FPS* |

| 3. Collision-Free Naming Strategy (`Naming` Tab) | 4. Live Batch Extraction & Preview Grid (`0` Collisions) |
|:---:|:---:|
| <img src="screenshots/03_naming_collision_proof.png" width="440" alt="Collision-Free Naming Strategy"/> | <img src="screenshots/04_extracted_frames_zip_ready.png" width="440" alt="Live Extracted Frames and Download ZIP"/> |
| *Choose `Stem + PathHash + FrameIdx + Nonce`, `TimestampMs`, or `UUID` + `manifest.csv`* | *Verified live extraction: `8` unique frames in `0.64s` with `Download ZIP` & thumbnail previews* |

---

## ✨ Core Specialty: Zero Same-Name Overwrites

Suppose you drag and drop a root folder containing 100 subfolders where **every video is named `video.mp4`** (`cam_01/video.mp4`, `cam_02/video.mp4`, `day_2/clip/video.mp4`):

- Standard frame extractors write `frame_0001.jpg` and silently overwrite earlier folders.
- **RD NODI THULI** preserves relative folder paths and assigns every extracted frame a deterministic + random collision-proof filename, accompanied by `manifest.csv` inside the ZIP mapping every unique image back to its exact source path, timestamp (`ms`), frame index, and dimensions.

---

## 🏛️ High-Level Pipeline Architecture

```mermaid
flowchart LR
    subgraph Client["React 19 + TypeScript Studio (#0A0A0A Dark Theme)"]
        Upload["Upload Folder (webkitdirectory) / Unlimited Videos / Recursive Drop"]
        Config["Settings: Output Format, Resolution, FPS Rate, Naming, Trim"]
        Preview["Thumbnail Preview Grid & 1-Click ZIP Download"]
    end

    subgraph API["Python 3.11 Starlette ASGI Service"]
        Extract["Batch Multipart Ingestion (up to 10,000 files)"]
        Guard["UUID Job Sandbox + Input/Path Validation"]
        Stream["Preview Frame Serving & Archive Streaming"]
    end

    subgraph Media["Media Processing & Packaging Engine"]
        Probe["FFprobe Metadata Probe (Duration, Source FPS, Dimensions)"]
        Decode["FFmpeg Frame Sampler (Trim + Scale + Quality) / OpenCV Fallback"]
        Pack["Collision-Free Filename Generator + ZIP Archive + manifest.csv"]
    end

    Upload --> Extract
    Config --> Extract
    Extract --> Guard --> Probe --> Decode --> Pack
    Pack --> Stream --> Preview
```

---

## 🚀 Key Capabilities

- **Recursive Folder & Multi-Video Ingestion**: Supports `MP4`, `WebM`, `MOV`, `AVI`, `MKV`, `M4V` across arbitrary folder depths via browser **Upload Folder**, **Upload All Videos**, recursive drag-and-drop, or headless CLI batch mode (up to `10,000` files per batch).
- **Flexible FPS Sampling**: Quick presets (`0.5 FPS`, `1 FPS`, `2 FPS`, `5 FPS`, `10 FPS`, `All native frames`) plus custom decimal FPS (`0.05 – 120 FPS`).
- **Format, Scaling & Quality Controls**: Export `JPG`, `PNG`, or `WebP` at `Original`, `1080p`, `720p`, `480p`, `224×224` (ML/CNN dataset preset), or `160×160`, with `Low / Medium / High / Best` compression tiers and trim windows.
- **3 Collision-Free Naming Strategies**: Deterministic path-hashed slugs (`Stem + PathHash + FrameIdx + Nonce`), millisecond timestamps (`TimestampMs`), or global UUIDs, all indexed inside `manifest.csv`.
- **Containerized Deployment**: Multi-stage Docker runtime (`Node 24` frontend bundle + `Python 3.11` + `FFmpeg` slim runtime).

---

## 🛠️ Technology Stack

| Layer | Technologies Used |
|:---|:---|
| **Frontend Studio** | React 19 · TypeScript · Vite 8 · Tailwind CSS v3 · Lucide Icons · Monochrome Pure-Black UI |
| **Backend & API** | Python 3.11 · Starlette ASGI · Uvicorn · Streaming Multipart Ingestion |
| **Video Processing** | FFmpeg · FFprobe (`shell=False` safe subprocesses) · OpenCV (`cv2`) fallback |
| **Packaging & Ops** | Isolated temporary UUID workspaces · ZIP + `manifest.csv` · Multi-stage Docker · GitHub Actions CI |
| **Quality Assurance** | Verified automated backend & frontend test suites (`5/5` backend + `3/3` frontend unit tests + production build) |

---

## 🔒 Security & Privacy Architecture

See [SECURITY.md](SECURITY.md) and [PRIVACY.md](PRIVACY.md):
- **Zero Public Source Exposure:** Source code is excluded from this showcase repository.
- **Ephemeral Processing:** Videos are processed inside isolated UUID temporary workspaces and deleted immediately after generating the ZIP archive.
- **Zero Command Injection or Traversal:** Safe argument arrays (`shell=False`) and strict hex `job_id` + image filename validation.
- **Zero External Telemetry:** No third-party analytics trackers or cloud uploads.

---

## 👨‍💻 Author & Recruiter Info

**Obaidhur Rahaman A** — Full-Stack, AI Application & Mobile Engineer *(Immediate Joiner · 0 Days Notice)*
- 🌐 Portfolio: [rahaman1721.framer.website](https://rahaman1721.framer.website)
- 💼 LinkedIn: [linkedin.com/in/obaidhur-rahaman-1721z](https://www.linkedin.com/in/obaidhur-rahaman-1721z)
- 🐙 GitHub: [github.com/rahaman1721](https://github.com/rahaman1721)
- 📧 Email: [rahaman171920@gmail.com](mailto:rahaman171920@gmail.com)

> `#Python` `#Starlette` `#FFmpeg` `#OpenCV` `#Docker` `#React19` `#TypeScript` `#TailwindCSS` `#VideoProcessing` `#DatasetEngineering` `#ComputerVision` `#FullStackDeveloper` `#AIApplicationDeveloper` `#ChennaiJobs` `#MaduraiJobs` `#SingaporeJobs` `#DubaiJobs` `#SaudiArabiaJobs` `#ImmediateJoiner`

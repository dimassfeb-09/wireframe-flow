# WireframeFlow

[![Download Latest Extension](https://img.shields.io/badge/Download-Chrome%20Extension-blue?style=for-the-badge&logo=google-chrome&logoColor=white)](https://github.com/dimassfeb-09/wireframe-flow/releases/latest/download/wireframeflow-extension.zip)

WireframeFlow is an interactive tool that instantly converts any website layout into clean, customizable wireframes. It consists of a **Vite + React + TypeScript Web Application** and a **Chrome Extension (Manifest V3)** that can overlay wireframes directly on live websites.

---

## Features

- **Multiple Design Themes**:
  - **Clean**: Elegant modern wireframe with sleek gray elements.
  - **Sketchy**: Handwritten/sketched aesthetic for quick wireframe mockups.
  - **Blueprint**: Technical cyan grid/lines on a deep blue background.
- **Dynamic Options**:
  - **Redact Text**: Replaces text content with placeholder block visualizers.
  - **Image Placeholders**: Swaps all images (`<img>` and background images) with custom SVG placeholder crossed-box graphics.
  - **Grayscale Images**: Desaturates images to focus solely on layout structure.
- **Universal Multi-Format Exporting** (supported in both the Web App and Chrome Extension):
  - **Export PNG** / **Export JPG** (using raster screenshot engines with cross-origin safeguards)
  - **Export SVG** (fully XML-compliant via `XMLSerializer` to avoid rendering errors)
  - **Export PDF** (via print configuration)
  - **Export HTML Blueprint** (standalone, offline functional HTML structure)

---

## Tech Stack

- **Core Engine**: HTML5, Vanilla CSS, and JavaScript.
- **Web App**: React, TypeScript, TailwindCSS/Vanilla CSS, Vite, Bun.
- **Chrome Extension**: Manifest V3, Content & Popup Scripting, `html2canvas`.

---

## Git Branch Strategy

This project uses a standard dual-branch branching model:
1. **`development`**: Active branch for work-in-progress, new features, and testing. All commits and features are developed here first.
2. **`main`**: The stable branch representing production-ready releases. Direct pushes are restricted; updates are merged from `development` via Pull Requests.

---

## CI/CD Pipeline & Versioning

We use **GitHub Actions** (`.github/workflows/build-release.yml`) to manage automated testing, validation, packaging, and versioning.

### Pipeline Actions:
- **Build Checks**: On every push to `development` or `main`, or on Pull Requests, the runner runs `bun install` and `bun run build` to verify the code compiles without TypeScript or build issues.
- **Auto-Versioning & Release**: Whenever a change is merged into `main`:
  1. The workflow reads the version from `chrome-extension/manifest.json`.
  2. The `chrome-extension/` directory is bundled into a single ZIP file (`wireframeflow-extension.zip`).
  3. A new **GitHub Release** is automatically created, tagging the commit and uploading the extension ZIP file as a release asset.

---

## How to Download & Install the Chrome Extension

Since the build is automated, you can download the zipped release directly from the GitHub repository and load it manually.

### Step 1: Download the Zip
You can download the latest version instantly using this badge (be sure to update your repository URL):

[![Download Latest Extension](https://img.shields.io/badge/Download-wireframeflow--extension.zip-green?style=for-the-badge&logo=github)](https://github.com/dimassfeb-09/wireframe-flow/releases/latest/download/wireframeflow-extension.zip)

Alternatively, you can manually navigate to the **Releases** tab in your GitHub repository and download the `wireframeflow-extension.zip` file under the latest version assets.

1. Extract the ZIP file to a folder of your choice on your computer.

### Step 2: Load the Unpacked Extension in Google Chrome
1. Open Google Chrome and go to `chrome://extensions/`.
2. Enable **Developer mode** using the toggle switch in the top-right corner.
3. Click the **Load unpacked** button in the top-left corner.
4. Select the folder where you extracted the downloaded ZIP file (the folder containing `manifest.json`).
5. WireframeFlow is now installed! Pin it to your toolbar to start wireframing any live webpage instantly.

---

## Local Development

### Prerequisites
- Node.js installed on your computer.
- [Bun](https://bun.sh) installed (`npm install -g bun`).

### Run the Web App locally:
```bash
# Install dependencies
bun install

# Run the development server
bun run dev
```

### Edit the Chrome Extension:
Any changes you make directly inside the `/chrome-extension` directory will reflect immediately. Just go to `chrome://extensions/` and click the **Reload** (circular arrow) icon on the WireframeFlow card to apply the changes.

import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { Toolbar, type ExportFormat } from "./components/Toolbar";
import { Canvas, type HoverElementInfo } from "./components/Canvas";
import { Inspector } from "./components/Inspector";
import { templates } from "./utils/templates";
import type { WireframeOptions } from "./utils/wireframeEngine";
import { Plus, Minus, Maximize2, MousePointer, Info } from "lucide-react";
import html2canvas from "html2canvas";

function App() {
  // Preset default states targeting first template
  const [htmlCode, setHtmlCode] = useState(templates[0].html);
  const [cssCode, setCssCode] = useState(templates[0].css);
  const [activeTemplateId, setActiveTemplateId] = useState(templates[0].id);

  // Viewport Settings
  const [zoom, setZoom] = useState(1.0);
  const [loadingUrl, setLoadingUrl] = useState(false);

  // Wireframe Engine Options State
  const [options, setOptions] = useState<WireframeOptions>({
    theme: "clean",
    enabled: true,
    redactText: true,
    grayscaleImages: false,
    showImagePlaceholders: true,
  });

  // Element Inspector States
  const [hoveredElement, setHoveredElement] = useState<HoverElementInfo | null>(null);
  const [selectedElement, setSelectedElement] = useState<HTMLElement | null>(null);
  const [forceReloadCounter, setForceReloadCounter] = useState(0);

  // Style Modifier Toggles
  const setTheme = (theme: "clean" | "sketchy" | "blueprint") => {
    setOptions((prev) => ({ ...prev, theme }));
  };

  const setEnabled = (enabled: boolean) => {
    setOptions((prev) => ({ ...prev, enabled }));
  };

  const setRedactText = (redactText: boolean) => {
    setOptions((prev) => ({ ...prev, redactText }));
  };

  const setGrayscaleImages = (grayscaleImages: boolean) => {
    setOptions((prev) => ({ ...prev, grayscaleImages }));
  };

  const setShowImagePlaceholders = (showImagePlaceholders: boolean) => {
    setOptions((prev) => ({ ...prev, showImagePlaceholders }));
  };

  // Zoom helpers
  const zoomIn = () => setZoom((z) => Math.min(z + 0.1, 1.5));
  const zoomOut = () => setZoom((z) => Math.max(z - 0.1, 0.5));
  const resetZoom = () => setZoom(1.0);

  // Fetch live website layout using a public CORS proxy
  const handleFetchUrl = async (url: string) => {
    setLoadingUrl(true);
    setSelectedElement(null);
    setHoveredElement(null);

    try {
      const res = await fetch(`https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`);
      if (!res.ok) throw new Error("CORS Proxy retrieval failed");
      const htmlText = await res.text();

      const parser = new DOMParser();
      const doc = parser.parseFromString(htmlText, "text/html");

      // Resolve base relative image references to absolute urls
      const baseUrl = new URL(url);
      doc.querySelectorAll("img").forEach((img) => {
        const src = img.getAttribute("src");
        if (src && !src.startsWith("http") && !src.startsWith("data:")) {
          try {
            img.src = new URL(src, baseUrl).toString();
          } catch (_) { }
        }
      });

      // Strip all script tags to prevent unexpected code execution inside sandbox
      doc.querySelectorAll("script").forEach((s) => s.remove());

      // Strip relative style links that might block page loading, while grabbing inline styles
      const inlineStyles = Array.from(doc.querySelectorAll("style"))
        .map((s) => s.textContent)
        .join("\n");

      doc.querySelectorAll("style").forEach((s) => s.remove());
      doc.querySelectorAll("link[rel='stylesheet']").forEach((l) => l.remove());

      setHtmlCode(doc.body.innerHTML || htmlText);
      setCssCode(inlineStyles);
      setLoadingUrl(false);
    } catch (err) {
      setLoadingUrl(false);
      throw new Error("Unable to load page. Some sites restrict external script/style framing.");
    }
  };

  // Export static HTML output containing embedded wireframe elements and properties
  const handleExportHtml = () => {
    const iframe = document.querySelector("iframe") as HTMLIFrameElement;
    if (!iframe) return;

    const doc = iframe.contentDocument || iframe.contentWindow?.document;
    if (!doc) return;

    const root = doc.getElementById("canvas-target-root");
    if (!root) return;

    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Wireframe Export - WireframeFlow</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      background-color: ${options.theme === "blueprint" ? "#0b1c3a" : options.theme === "sketchy" ? "#fcfcf9" : "#ffffff"};
    }
    
    /* User Styling */
    ${cssCode}

    /* Wireframe Stylesheet definitions */
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Patrick+Hand&family=Fira+Code:wght@400;500&display=swap');

    .wf-active {
      --wf-base-font: var(--wf-font, 'Inter', sans-serif);
      font-family: var(--wf-base-font) !important;
    }
    .wf-active * {
      font-family: var(--wf-base-font) !important;
      box-shadow: none !important;
      text-shadow: none !important;
      transition: none !important;
      animation: none !important;
    }
    .wf-theme-clean {
      --wf-font: 'Inter', sans-serif;
      --wf-bg-color: #ffffff;
      --wf-border-color: #cbd5e1;
      --wf-text-color: #e2e8f0;
      --wf-text-dark: #64748b;
      --wf-border-radius: 6px;
      background-color: var(--wf-bg-color) !important;
      color: var(--wf-text-dark) !important;
    }
    .wf-theme-clean * {
      background-color: transparent !important;
      color: var(--wf-text-dark) !important;
      border-color: var(--wf-border-color) !important;
      border-radius: var(--wf-border-radius) !important;
    }
    .wf-theme-clean body, .wf-theme-clean section, .wf-theme-clean main, 
    .wf-theme-clean div, .wf-theme-clean header, .wf-theme-clean footer, .wf-theme-clean aside {
      background-color: var(--wf-bg-color) !important;
    }
    .wf-theme-sketchy {
      --wf-font: 'Patrick Hand', cursive;
      --wf-bg-color: #fcfcf9;
      --wf-border-color: #111111;
      --wf-text-color: #e8e8e5;
      --wf-text-dark: #111111;
      --wf-border-radius: 4px 8px 6px 9px / 9px 5px 8px 5px;
      background-color: var(--wf-bg-color) !important;
      color: var(--wf-text-dark) !important;
    }
    .wf-theme-sketchy * {
      background-color: transparent !important;
      color: var(--wf-text-dark) !important;
      border-color: var(--wf-border-color) !important;
      border-radius: var(--wf-border-radius) !important;
      border-width: 1.5px !important;
    }
    .wf-theme-sketchy body, .wf-theme-sketchy section, .wf-theme-sketchy main, 
    .wf-theme-sketchy div, .wf-theme-sketchy header, .wf-theme-sketchy footer, .wf-theme-sketchy aside {
      background-color: var(--wf-bg-color) !important;
    }
    .wf-theme-blueprint {
      --wf-font: 'Courier New', monospace;
      --wf-bg-color: #0b1c3a;
      --wf-border-color: rgba(255, 255, 255, 0.25);
      --wf-text-color: rgba(255, 255, 255, 0.15);
      --wf-text-dark: #ffffff;
      --wf-border-radius: 0px;
      background-color: var(--wf-bg-color) !important;
      color: var(--wf-text-dark) !important;
      background-image: linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px) !important;
      background-size: 20px 20px !important;
    }
    .wf-theme-blueprint * {
      background-color: transparent !important;
      color: var(--wf-text-dark) !important;
      border-color: var(--wf-border-color) !important;
      border-radius: var(--wf-border-radius) !important;
    }
    .wf-theme-blueprint body, .wf-theme-blueprint section, .wf-theme-blueprint main, 
    .wf-theme-blueprint div, .wf-theme-blueprint header, .wf-theme-blueprint footer, .wf-theme-blueprint aside {
      background-color: transparent !important;
    }
    .wf-image-placeholder {
      object-fit: fill !important;
      border: 1.5px solid var(--wf-border-color) !important;
      background-color: var(--wf-bg-color) !important;
    }
    .wf-image-grayscale {
      filter: grayscale(100%) opacity(40%) !important;
    }
    .wf-bg-placeholder {
      background-color: var(--wf-bg-color) !important;
      background-size: 100% 100% !important;
      border: 1px solid var(--wf-border-color) !important;
    }
    .wf-bg-grayscale {
      background-blend-mode: luminosity !important;
      background-color: #cbd5e1 !important;
    }
    .wf-text-wrap.wf-redacted {
      color: transparent !important;
      background-color: var(--wf-text-color) !important;
      border-radius: 4px !important;
      display: inline-block !important;
      line-height: 1 !important;
      height: 0.85em !important;
      vertical-align: middle !important;
      box-shadow: none !important;
      text-shadow: none !important;
      border: none !important;
    }
    .wf-theme-sketchy .wf-text-wrap.wf-redacted {
      border-radius: 12px 6px 14px 4px / 4px 12px 6px 14px !important;
    }
    .wf-input {
      border: 1px solid var(--wf-border-color) !important;
      background-color: var(--wf-bg-color) !important;
      border-radius: var(--wf-border-radius) !important;
    }
    .wf-button {
      border: 2px solid var(--wf-border-color) !important;
      background-color: var(--wf-bg-color) !important;
      border-radius: var(--wf-border-radius) !important;
      font-weight: 700 !important;
    }
    .wf-svg {
      stroke: var(--wf-border-color) !important;
      fill: none !important;
    }
  </style>
</head>
<body class="wf-active wf-theme-${options.theme}">
  ${root.innerHTML}
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `wireframe-export-${options.theme}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleExportPdf = () => {
    const iframe = document.querySelector("iframe") as HTMLIFrameElement;
    if (!iframe) return;
    iframe.contentWindow?.focus();
    iframe.contentWindow?.print();
  };

  const handleExportSvg = () => {
    const iframe = document.querySelector("iframe") as HTMLIFrameElement;
    if (!iframe) return;

    const doc = iframe.contentDocument || iframe.contentWindow?.document;
    if (!doc) return;

    const root = doc.getElementById("canvas-target-root");
    if (!root) return;

    const width = root.scrollWidth || 1200;
    const height = root.scrollHeight || 800;

    // Clone the root and serialize with XMLSerializer for proper XML escaping
    const rootClone = root.cloneNode(true) as HTMLElement;
    
    // Remove script tags and cleanup inspect classes from the clone
    rootClone.querySelectorAll("script, noscript, iframe").forEach((el) => el.remove());
    rootClone.querySelectorAll(".wf-inspect-hover").forEach((el) => el.classList.remove("wf-inspect-hover"));
    rootClone.querySelectorAll(".wf-inspect-selected").forEach((el) => el.classList.remove("wf-inspect-selected"));
    
    // Create a wrapper div with the wireframe classes
    const wrapper = document.createElement("div");
    wrapper.setAttribute("class", `wf-active wf-theme-${options.theme}`);
    wrapper.setAttribute("style", "width: 100%; min-height: 100vh;");
    while (rootClone.firstChild) {
      wrapper.appendChild(rootClone.firstChild);
    }
    
    const serializer = new XMLSerializer();
    const serializedContent = serializer.serializeToString(wrapper);

    const inlineStyles = doc.getElementById("wireframe-injected-styles")?.textContent || "";
    const userStyles = doc.getElementById("user-custom-styles")?.textContent || "";
    
    // Escape CSS content for XML context
    const escapedInlineStyles = inlineStyles.replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const escapedUserStyles = userStyles.replace(/&/g, "&amp;").replace(/</g, "&lt;");

    const svgString = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <foreignObject width="100%" height="100%">
    <div xmlns="http://www.w3.org/1999/xhtml">
      <style>
        body {
          margin: 0;
          padding: 0;
          background-color: ${options.theme === "blueprint" ? "#0b1c3a" : options.theme === "sketchy" ? "#fcfcf9" : "#ffffff"};
        }
        ${escapedInlineStyles}
        ${escapedUserStyles}
      </style>
      ${serializedContent}
    </div>
  </foreignObject>
</svg>
    `;

    const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `wireframe-export-${options.theme}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleExportRasterImage = async (type: "png" | "jpg") => {
    const iframe = document.querySelector("iframe") as HTMLIFrameElement;
    if (!iframe) return;

    const doc = iframe.contentDocument || iframe.contentWindow?.document;
    if (!doc) return;

    const root = doc.getElementById("canvas-target-root");
    if (!root) return;

    try {
      const hoverEls = doc.querySelectorAll(".wf-inspect-hover");
      const selectEls = doc.querySelectorAll(".wf-inspect-selected");
      hoverEls.forEach((el) => el.classList.remove("wf-inspect-hover"));
      selectEls.forEach((el) => el.classList.remove("wf-inspect-selected"));

      const canvas = await html2canvas(root, {
        useCORS: true,
        allowTaint: false,
        logging: false,
        backgroundColor: options.theme === "blueprint" ? "#0b1c3a" : options.theme === "sketchy" ? "#fcfcf9" : "#ffffff",
        scrollX: 0,
        scrollY: 0,
        windowWidth: root.scrollWidth,
        windowHeight: root.scrollHeight,
      });

      hoverEls.forEach((el) => el.classList.add("wf-inspect-hover"));
      selectEls.forEach((el) => el.classList.add("wf-inspect-selected"));

      const mimeType = type === "png" ? "image/png" : "image/jpeg";
      const fileExtension = type === "png" ? "png" : "jpg";
      const quality = type === "png" ? undefined : 0.95;

      const imgUrl = canvas.toDataURL(mimeType, quality);
      const a = document.createElement("a");
      a.href = imgUrl;
      a.download = `wireframe-export-${options.theme}.${fileExtension}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch (e) {
      console.error("Raster screenshot export failed: ", e);
      alert("Failed to render image screenshot. Ensure all image assets are loaded.");
    }
  };

  const handleExport = (format: ExportFormat) => {
    if (format === "html") {
      handleExportHtml();
    } else if (format === "pdf") {
      handleExportPdf();
    } else if (format === "svg") {
      handleExportSvg();
    } else if (format === "png" || format === "jpg") {
      handleExportRasterImage(format);
    }
  };

  const handleCanvasUpdate = () => {
    setForceReloadCounter((prev) => prev + 1);
  };

  return (
    <div className="app-container">
      {/* Top Header Control Area */}
      <Toolbar
        theme={options.theme}
        setTheme={setTheme}
        enabled={options.enabled}
        setEnabled={setEnabled}
        redactText={options.redactText}
        setRedactText={setRedactText}
        grayscaleImages={options.grayscaleImages}
        setGrayscaleImages={setGrayscaleImages}
        showImagePlaceholders={options.showImagePlaceholders}
        setShowImagePlaceholders={setShowImagePlaceholders}
        onExport={handleExport}
      />

      {/* Main split work interface */}
      <div className="app-workspace">
        <Sidebar
          htmlCode={htmlCode}
          setHtmlCode={setHtmlCode}
          cssCode={cssCode}
          setCssCode={setCssCode}
          activeTemplateId={activeTemplateId}
          setActiveTemplateId={setActiveTemplateId}
          onFetchUrl={handleFetchUrl}
          loadingUrl={loadingUrl}
        />

        {/* Viewport canvas element */}
        <div style={{ flex: 1, position: "relative", overflow: "hidden", display: "flex", flexDirection: "column" }}>
          <Canvas
            htmlCode={htmlCode}
            cssCode={cssCode}
            options={options}
            zoom={zoom}
            onHoverElement={setHoveredElement}
            onSelectElement={setSelectedElement}
            key={forceReloadCounter} // Forces redraw on direct DOM manipulation
          />

          {/* Quick status bar details */}
          <div
            style={{
              height: "32px",
              background: "var(--bg-card)",
              borderTop: "1px solid var(--border-app)",
              display: "flex",
              alignItems: "center",
              padding: "0 1rem",
              fontSize: "0.75rem",
              color: "var(--text-secondary)",
              gap: "1.5rem",
              zIndex: 30,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
              <MousePointer size={12} />
              <span>Target:</span>
              <strong style={{ color: "white" }}>
                {hoveredElement ? `<${hoveredElement.tagName}>` : "none"}
              </strong>
            </div>

            {hoveredElement && (
              <>
                <div>
                  <span>Class: </span>
                  <span style={{ color: "#818cf8" }}>
                    {hoveredElement.className ? `.${hoveredElement.className.split(" ").join(".")}` : "none"}
                  </span>
                </div>
                <div>
                  <span>Size: </span>
                  <span style={{ color: "#34d399" }}>
                    {hoveredElement.width}px × {hoveredElement.height}px
                  </span>
                </div>
              </>
            )}

            {!hoveredElement && (
              <div style={{ display: "flex", alignItems: "center", gap: "0.25rem", marginLeft: "auto" }}>
                <Info size={12} />
                <span>Click any element to inspect, edit text, or remove it.</span>
              </div>
            )}
          </div>

          {/* Zoom Actions Overlay */}
          <div className="zoom-controls">
            <button className="zoom-btn" onClick={zoomOut} title="Zoom Out">
              <Minus size={14} />
            </button>
            <span className="zoom-value">{Math.round(zoom * 100)}%</span>
            <button className="zoom-btn" onClick={zoomIn} title="Zoom In">
              <Plus size={14} />
            </button>
            <button className="zoom-btn" onClick={resetZoom} title="Reset Zoom">
              <Maximize2 size={14} />
            </button>
          </div>

          {/* Element Inspector Drawer Panel */}
          <Inspector
            selectedElement={selectedElement}
            onClose={() => {
              // Clear select class inside the iframe
              const iframe = document.querySelector("iframe") as HTMLIFrameElement;
              const doc = iframe?.contentDocument || iframe?.contentWindow?.document;
              if (doc) {
                doc.querySelectorAll(".wf-inspect-selected").forEach((el) => {
                  el.classList.remove("wf-inspect-selected");
                });
              }
              setSelectedElement(null);
            }}
            onUpdate={handleCanvasUpdate}
          />
        </div>
      </div>
    </div>
  );
}

export default App;

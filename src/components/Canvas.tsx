import React, { useEffect, useRef } from "react";
import { type WireframeOptions, applyWireframe } from "../utils/wireframeEngine";

interface CanvasProps {
  htmlCode: string;
  cssCode: string;
  options: WireframeOptions;
  zoom: number;
  onHoverElement: (info: HoverElementInfo | null) => void;
  onSelectElement: (el: HTMLElement | null) => void;
}

export interface HoverElementInfo {
  tagName: string;
  id: string;
  className: string;
  width: number;
  height: number;
}

// Injected CSS specifically for the iframe's wireframe styling and inspector indicators
const INJECTED_WIREFRAME_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Patrick+Hand&family=Fira+Code:wght@400;500&display=swap');

  /* 1. Global Wireframe Activation */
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

  /* 2. Theme Styles Override */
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

  /* Core Elements Override */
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

  /* Inspector Overlay styles inside the iframe */
  .wf-inspect-hover {
    outline: 2px dashed #6366f1 !important;
    outline-offset: -1px;
    cursor: crosshair !important;
  }

  .wf-inspect-selected {
    outline: 2px solid #10b981 !important;
    outline-offset: -1px;
  }

  @media print {
    @page {
      margin: 0;
      size: auto;
    }
    body {
      background-color: var(--wf-bg-color) !important;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
      width: 100% !important;
      height: auto !important;
      margin: 0 !important;
      padding: 1.5rem !important;
    }
    .wf-inspect-hover, .wf-inspect-selected {
      outline: none !important;
    }
  }
`;

export const Canvas: React.FC<CanvasProps> = ({
  htmlCode,
  cssCode,
  options,
  zoom,
  onHoverElement,
  onSelectElement,
}) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    // Build the iframe document body
    const doc = iframe.contentDocument || iframe.contentWindow?.document;
    if (!doc) return;

    // Load initial HTML structure
    const srcDocContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <style id="wireframe-injected-styles">${INJECTED_WIREFRAME_CSS}</style>
          <style id="user-custom-styles">${cssCode}</style>
        </head>
        <body>
          <div id="canvas-target-root">
            ${htmlCode}
          </div>
        </body>
      </html>
    `;

    doc.open();
    doc.write(srcDocContent);
    doc.close();

    // Attach load listener or perform initial styling straight away
    const handleLoad = () => {
      const rootNode = doc.getElementById("canvas-target-root");
      if (rootNode) {
        applyWireframe(rootNode, options);
      }
      setupInspectorEvents(doc);
    };

    if (doc.readyState === "complete") {
      handleLoad();
    } else {
      iframe.addEventListener("load", handleLoad);
    }

    return () => {
      iframe.removeEventListener("load", handleLoad);
    };
  }, [htmlCode, cssCode]);

  // Apply Wireframe Transformations when toggles/options modify
  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const doc = iframe.contentDocument || iframe.contentWindow?.document;
    if (!doc) return;

    const rootNode = doc.getElementById("canvas-target-root");
    if (rootNode) {
      applyWireframe(rootNode, options);
    }
  }, [options]);

  const setupInspectorEvents = (doc: Document) => {
    const rootNode = doc.getElementById("canvas-target-root");
    if (!rootNode) return;

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target === rootNode || target === doc.body) return;

      // Add visual border outline class
      target.classList.add("wf-inspect-hover");

      // Extract bounds and element information for details card
      const rect = target.getBoundingClientRect();
      onHoverElement({
        tagName: target.tagName.toLowerCase(),
        id: target.id,
        className: target.className.replace("wf-inspect-hover", "").trim(),
        width: Math.round(rect.width),
        height: Math.round(rect.height),
      });
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      target.classList.remove("wf-inspect-hover");
      onHoverElement(null);
    };

    const handleClick = (e: MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();

      const target = e.target as HTMLElement;
      if (target === rootNode || target === doc.body) return;

      // Remove existing selection classes
      doc.querySelectorAll(".wf-inspect-selected").forEach((el) => {
        el.classList.remove("wf-inspect-selected");
      });

      target.classList.add("wf-inspect-selected");
      onSelectElement(target);
    };

    // Remove pre-existing event listeners to avoid memory leaks
    rootNode.removeEventListener("mouseover", handleMouseOver);
    rootNode.removeEventListener("mouseout", handleMouseOut);
    rootNode.removeEventListener("click", handleClick);

    // Attach listeners
    rootNode.addEventListener("mouseover", handleMouseOver);
    rootNode.addEventListener("mouseout", handleMouseOut);
    rootNode.addEventListener("click", handleClick);
  };

  return (
    <div className="canvas-area">
      <div
        className="canvas-viewport"
        style={{
          transform: `scale(${zoom})`,
        }}
      >
        <iframe
          ref={iframeRef}
          className="canvas-frame"
          title="Wireframe Canvas Preview"
        />
      </div>
    </div>
  );
};

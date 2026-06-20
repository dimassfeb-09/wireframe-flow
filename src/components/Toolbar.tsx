import React, { useState, useRef, useEffect } from "react";
import { Eye, EyeOff, FileText, Image, Shuffle, Download, Palette, ChevronDown } from "lucide-react";

export type ExportFormat = "png" | "jpg" | "svg" | "pdf" | "html";

interface ToolbarProps {
  theme: "clean" | "sketchy" | "blueprint";
  setTheme: (theme: "clean" | "sketchy" | "blueprint") => void;
  enabled: boolean;
  setEnabled: (enabled: boolean) => void;
  redactText: boolean;
  setRedactText: (redact: boolean) => void;
  grayscaleImages: boolean;
  setGrayscaleImages: (grayscale: boolean) => void;
  showImagePlaceholders: boolean;
  setShowImagePlaceholders: (placeholder: boolean) => void;
  onExport: (format: ExportFormat) => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  theme,
  setTheme,
  enabled,
  setEnabled,
  redactText,
  setRedactText,
  grayscaleImages,
  setGrayscaleImages,
  showImagePlaceholders,
  setShowImagePlaceholders,
  onExport,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const handleExportSelect = (format: ExportFormat) => {
    onExport(format);
    setDropdownOpen(false);
  };

  return (
    <header className="app-header">
      {/* Brand Logo */}
      <div className="brand">
        <div className="brand-icon">
          <Shuffle size={18} strokeWidth={2.5} />
        </div>
        <span>WireframeFlow</span>
      </div>

      {/* Center Controls */}
      <div className="controls-group">
        {/* Toggle Wireframe ON/OFF */}
        <button
          className={`btn-action-outline ${enabled ? "active" : ""}`}
          style={{
            borderColor: enabled ? "var(--success)" : "var(--border-app)",
            color: enabled ? "#34d399" : "var(--text-primary)",
            background: enabled ? "rgba(16, 185, 129, 0.1)" : "transparent"
          }}
          onClick={() => setEnabled(!enabled)}
        >
          {enabled ? <Eye size={16} /> : <EyeOff size={16} />}
          <span>{enabled ? "Wireframe Active" : "Original View"}</span>
        </button>

        <div className="divider-y"></div>

        {/* Theme select controls */}
        {enabled && (
          <>
            <div className="theme-selector">
              <button
                className={`theme-btn ${theme === "clean" ? "active" : ""}`}
                onClick={() => setTheme("clean")}
              >
                Clean
              </button>
              <button
                className={`theme-btn ${theme === "sketchy" ? "active" : ""}`}
                onClick={() => setTheme("sketchy")}
              >
                Sketchy
              </button>
              <button
                className={`theme-btn ${theme === "blueprint" ? "active" : ""}`}
                onClick={() => setTheme("blueprint")}
              >
                Blueprint
              </button>
            </div>

            <div className="divider-y"></div>

            {/* Sub-toggles */}
            <div className="toggle-group">
              <button
                className={`icon-toggle-btn ${redactText ? "active" : ""}`}
                onClick={() => setRedactText(!redactText)}
                title="Redact Text (Skeleton Mode)"
              >
                <FileText size={18} />
              </button>

              <button
                className={`icon-toggle-btn ${showImagePlaceholders ? "active" : ""}`}
                onClick={() => {
                  setShowImagePlaceholders(!showImagePlaceholders);
                  if (!showImagePlaceholders) setGrayscaleImages(false);
                }}
                title="Convert Images to Wireframe Placeholders"
              >
                <Image size={18} />
              </button>

              <button
                className={`icon-toggle-btn ${grayscaleImages ? "active" : ""}`}
                onClick={() => {
                  setGrayscaleImages(!grayscaleImages);
                  if (!grayscaleImages) setShowImagePlaceholders(false);
                }}
                title="Apply Grayscale Mask to Images"
                disabled={showImagePlaceholders}
                style={{ opacity: showImagePlaceholders ? 0.4 : 1 }}
              >
                <Palette size={18} />
              </button>
            </div>
          </>
        )}
      </div>

      {/* Export Dropdown Action Panel */}
      <div style={{ position: "relative" }} ref={dropdownRef}>
        <button 
          className="btn-action" 
          onClick={() => setDropdownOpen(!dropdownOpen)} 
          title="Export Wireframe in various formats"
        >
          <Download size={16} />
          <span>Export Blueprint</span>
          <ChevronDown size={14} style={{ marginLeft: "0.25rem" }} />
        </button>

        {dropdownOpen && (
          <div
            style={{
              position: "absolute",
              top: "calc(100% + 8px)",
              right: 0,
              backgroundColor: "var(--bg-card)",
              border: "1px solid var(--border-app)",
              borderRadius: "8px",
              boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.4), 0 4px 6px -2px rgba(0, 0, 0, 0.2)",
              zIndex: 100,
              padding: "0.5rem",
              minWidth: "220px",
              display: "flex",
              flexDirection: "column",
              gap: "0.25rem",
            }}
          >
            <button
              className="theme-btn"
              style={{ justifyContent: "flex-start", width: "100%", padding: "0.5rem 0.75rem", borderRadius: "6px" }}
              onClick={() => handleExportSelect("png")}
            >
              Export as PNG Image (.png)
            </button>
            <button
              className="theme-btn"
              style={{ justifyContent: "flex-start", width: "100%", padding: "0.5rem 0.75rem", borderRadius: "6px" }}
              onClick={() => handleExportSelect("jpg")}
            >
              Export as JPEG Image (.jpg)
            </button>
            <button
              className="theme-btn"
              style={{ justifyContent: "flex-start", width: "100%", padding: "0.5rem 0.75rem", borderRadius: "6px" }}
              onClick={() => handleExportSelect("svg")}
            >
              Export as SVG Layout (.svg)
            </button>
            <button
              className="theme-btn"
              style={{ justifyContent: "flex-start", width: "100%", padding: "0.5rem 0.75rem", borderRadius: "6px" }}
              onClick={() => handleExportSelect("pdf")}
            >
              Export as PDF Document (.pdf)
            </button>
            <button
              className="theme-btn"
              style={{ justifyContent: "flex-start", width: "100%", padding: "0.5rem 0.75rem", borderRadius: "6px" }}
              onClick={() => handleExportSelect("html")}
            >
              Export as HTML Blueprint (.html)
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

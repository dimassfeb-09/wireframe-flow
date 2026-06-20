import React, { useState } from "react";
import { templates } from "../utils/templates";
import { Upload, CheckCircle, AlertCircle } from "lucide-react";

interface SidebarProps {
  htmlCode: string;
  setHtmlCode: (code: string) => void;
  cssCode: string;
  setCssCode: (code: string) => void;
  activeTemplateId: string;
  setActiveTemplateId: (id: string) => void;
  onFetchUrl: (url: string) => Promise<void>;
  loadingUrl: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  htmlCode,
  setHtmlCode,
  cssCode,
  setCssCode,
  activeTemplateId,
  setActiveTemplateId,
  onFetchUrl,
  loadingUrl,
}) => {
  const [activeTab, setActiveTab] = useState<"templates" | "code" | "url">("templates");
  const [urlInput, setUrlInput] = useState("");
  const [urlError, setUrlError] = useState("");
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const handleTemplateClick = (id: string) => {
    setActiveTemplateId(id);
    const template = templates.find((t) => t.id === id);
    if (template) {
      setHtmlCode(template.html);
      setCssCode(template.css);
    }
  };

  const handleUrlSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUrlError("");
    if (!urlInput) return;

    let formattedUrl = urlInput.trim();
    if (!/^https?:\/\//i.test(formattedUrl)) {
      formattedUrl = "https://" + formattedUrl;
    }

    try {
      await onFetchUrl(formattedUrl);
      setActiveTemplateId("");
    } catch (err: any) {
      setUrlError(err.message || "Failed to load website. Try another URL.");
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      // Simple parser to separate style tags from body html if uploaded
      const parser = new DOMParser();
      const doc = parser.parseFromString(result, "text/html");

      // Extract stylesheets/styles
      const styles = Array.from(doc.querySelectorAll("style"));
      const cssString = styles.map((s) => s.textContent).join("\n");
      styles.forEach((s) => s.remove());

      setHtmlCode(doc.body.innerHTML || result);
      setCssCode(cssString);
      setActiveTemplateId("");
      setUploadSuccess(true);
      setTimeout(() => setUploadSuccess(false), 3000);
    };
    reader.readAsText(file);
  };

  return (
    <aside className="sidebar">
      {/* Tab Switchers */}
      <div style={{ display: "flex", borderBottom: "1px solid var(--border-app)" }}>
        <button
          className={`theme-btn ${activeTab === "templates" ? "active" : ""}`}
          style={{ flex: 1, borderRadius: 0, padding: "0.85rem" }}
          onClick={() => setActiveTab("templates")}
        >
          Templates
        </button>
        <button
          className={`theme-btn ${activeTab === "code" ? "active" : ""}`}
          style={{ flex: 1, borderRadius: 0, padding: "0.85rem" }}
          onClick={() => setActiveTab("code")}
        >
          HTML Code
        </button>
        <button
          className={`theme-btn ${activeTab === "url" ? "active" : ""}`}
          style={{ flex: 1, borderRadius: 0, padding: "0.85rem" }}
          onClick={() => setActiveTab("url")}
        >
          Import URL
        </button>
      </div>

      {/* Templates Tab */}
      {activeTab === "templates" && (
        <div className="sidebar-section">
          <h4 className="sidebar-title">Select a Preset Layout</h4>
          <div className="template-grid">
            {templates.map((tpl) => (
              <button
                key={tpl.id}
                className={`template-card ${activeTemplateId === tpl.id ? "active" : ""}`}
                onClick={() => handleTemplateClick(tpl.id)}
              >
                <div className="template-name">{tpl.name}</div>
                <div className="template-desc">{tpl.description}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Code Editor Tab */}
      {activeTab === "code" && (
        <div className="sidebar-section">
          <div className="code-editor-container">
            <h4 className="sidebar-title" style={{ marginBottom: "0.25rem" }}>Paste Custom HTML</h4>
            <textarea
              className="textarea-code"
              placeholder="<!-- Paste your HTML markup here -->"
              value={htmlCode}
              onChange={(e) => {
                setHtmlCode(e.target.value);
                setActiveTemplateId("");
              }}
            />

            <h4 className="sidebar-title" style={{ marginTop: "1rem", marginBottom: "0.25rem" }}>Paste Custom CSS (Optional)</h4>
            <textarea
              className="textarea-code"
              style={{ height: "150px" }}
              placeholder="/* Paste your custom element CSS rules here */"
              value={cssCode}
              onChange={(e) => {
                setCssCode(e.target.value);
                setActiveTemplateId("");
              }}
            />
          </div>
        </div>
      )}

      {/* URL Proxy Loader Tab */}
      {activeTab === "url" && (
        <div className="sidebar-section" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <div>
            <h4 className="sidebar-title">Fetch Live Website</h4>
            <form onSubmit={handleUrlSubmit} className="url-input-container">
              <input
                type="text"
                className="input-url"
                placeholder="example.com"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                disabled={loadingUrl}
              />
              <button type="submit" className="btn-action" disabled={loadingUrl}>
                {loadingUrl ? "..." : "Import"}
              </button>
            </form>
            {urlError && (
              <div style={{ color: "var(--error)", fontSize: "0.75rem", marginTop: "0.5rem", display: "flex", alignItems: "center", gap: "0.25rem" }}>
                <AlertCircle size={14} /> {urlError}
              </div>
            )}
            <p style={{ fontSize: "0.7rem", color: "var(--text-secondary)", marginTop: "0.5rem", lineHeight: "1.4" }}>
              Uses a CORS proxy wrapper. Intended for static grids/designs. Complex single page client apps may load partially.
            </p>
          </div>

          <div style={{ borderTop: "1px solid var(--border-app)", paddingTop: "1.5rem" }}>
            <h4 className="sidebar-title">Upload HTML File</h4>
            <label className="upload-zone">
              <input type="file" accept=".html,.htm" onChange={handleFileUpload} style={{ display: "none" }} />
              <Upload className="upload-icon" style={{ margin: "0 auto 0.5rem auto" }} />
              <div className="upload-text">
                {uploadSuccess ? "Uploaded Successfully!" : "Drag & drop or browse .html files"}
              </div>
              {uploadSuccess && (
                <div style={{ color: "var(--success)", fontSize: "0.75rem", marginTop: "0.25rem", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.25rem" }}>
                  <CheckCircle size={14} /> Ready!
                </div>
              )}
            </label>
          </div>
        </div>
      )}
    </aside>
  );
};

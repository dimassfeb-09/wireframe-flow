import React, { useState, useEffect } from "react";
import { Trash2, X, Edit3 } from "lucide-react";

interface InspectorProps {
  selectedElement: HTMLElement | null;
  onClose: () => void;
  onUpdate: () => void;
}

export const Inspector: React.FC<InspectorProps> = ({
  selectedElement,
  onClose,
  onUpdate,
}) => {
  const [textVal, setTextVal] = useState("");

  useEffect(() => {
    if (selectedElement) {
      // Find the direct text contents
      const textNodes = Array.from(selectedElement.childNodes)
        .filter((node) => node.nodeType === Node.TEXT_NODE)
        .map((node) => node.textContent?.trim())
        .filter(Boolean);

      // If the text is wrapped in our custom span
      const wrappedTexts = Array.from(selectedElement.querySelectorAll(".wf-text-wrap"))
        .map((el) => el.textContent?.trim())
        .filter(Boolean);

      setTextVal(wrappedTexts.length > 0 ? wrappedTexts.join(" ") : textNodes.join(" "));
    }
  }, [selectedElement]);

  if (!selectedElement) return null;

  // Retrieve rect boundary client dimensions
  const rect = selectedElement.getBoundingClientRect();
  const tagName = selectedElement.tagName.toLowerCase();
  
  // Clean classes list excluding helper inspector classes
  const classes = selectedElement.className
    .replace("wf-inspect-hover", "")
    .replace("wf-inspect-selected", "")
    .trim();

  const handleDelete = () => {
    selectedElement.remove();
    onClose();
    onUpdate(); // Triggers canvas reload or state sync
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTextVal(e.target.value);
    
    // Find text nodes or wrapped text spans
    const wrappedNode = selectedElement.querySelector(".wf-text-wrap");
    if (wrappedNode) {
      wrappedNode.textContent = e.target.value;
      wrappedNode.setAttribute("data-text-len", e.target.value.length.toString());
    } else {
      // Find first direct text node or create one
      const textNode = Array.from(selectedElement.childNodes).find(
        (node) => node.nodeType === Node.TEXT_NODE
      );
      if (textNode) {
        textNode.textContent = e.target.value;
      } else {
        selectedElement.textContent = e.target.value;
      }
    }
    onUpdate();
  };

  return (
    <div className="inspector-panel">
      <div className="inspector-header">
        <span className="inspector-title">Element Inspector</span>
        <button className="inspector-close" onClick={onClose}>
          <X size={16} />
        </button>
      </div>

      <div className="inspector-info">
        {/* Tag Name Info */}
        <div className="info-row" style={{ alignItems: "center", marginBottom: "0.5rem" }}>
          <span className="info-label">Tag Node:</span>
          <span className="info-val element-tag">&lt;{tagName}&gt;</span>
        </div>

        {/* Dimensions Info */}
        <div className="info-row">
          <span className="info-label">Dimensions:</span>
          <span className="info-val">
            {Math.round(rect.width)}px × {Math.round(rect.height)}px
          </span>
        </div>

        {/* Classes List Info */}
        {classes && (
          <div className="info-row" style={{ flexDirection: "column", gap: "0.25rem" }}>
            <span className="info-label">Classes:</span>
            <span
              className="info-val"
              style={{
                fontSize: "0.7rem",
                color: "#a5b4fc",
                background: "var(--bg-input)",
                padding: "0.35rem",
                borderRadius: "4px",
                wordBreak: "break-all",
                maxHeight: "60px",
                overflowY: "auto",
              }}
            >
              {classes.split(" ").map(c => `.${c}`).join(" ")}
            </span>
          </div>
        )}

        {/* Text Content Inline Editing */}
        {textVal && (
          <div className="info-row" style={{ flexDirection: "column", gap: "0.35rem", marginTop: "0.5rem" }}>
            <span className="info-label" style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
              <Edit3 size={12} /> Inline Text:
            </span>
            <input
              type="text"
              className="input-url"
              style={{ width: "100%", fontSize: "0.8rem", padding: "0.35rem 0.5rem" }}
              value={textVal}
              onChange={handleTextChange}
            />
          </div>
        )}

        {/* Action Panel */}
        <div style={{ display: "flex", gap: "0.5rem", marginTop: "1rem", borderTop: "1px solid var(--border-app)", paddingTop: "1rem" }}>
          <button
            className="btn-action-outline"
            style={{ flex: 1, borderColor: "var(--error)", color: "var(--error)", padding: "0.35rem", fontSize: "0.8rem" }}
            onClick={handleDelete}
          >
            <Trash2 size={14} />
            <span>Delete Node</span>
          </button>
        </div>
      </div>
    </div>
  );
};

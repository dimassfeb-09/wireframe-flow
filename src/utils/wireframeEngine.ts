export interface WireframeOptions {
  theme: "clean" | "sketchy" | "blueprint";
  enabled: boolean;
  redactText: boolean;
  grayscaleImages: boolean;
  showImagePlaceholders: boolean;
}

const IMAGE_PLACEHOLDER_SVG = (strokeColor: string, fillColor: string) => `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100" preserveAspectRatio="none">
    <rect width="100" height="100" fill="${fillColor}" stroke="${strokeColor}" stroke-width="2"/>
    <line x1="0" y1="0" x2="100" y2="100" stroke="${strokeColor}" stroke-width="1.5"/>
    <line x1="100" y1="0" x2="0" y2="100" stroke="${strokeColor}" stroke-width="1.5"/>
  </svg>`
)}`;

/**
 * Traverses a DOM node recursively and applies wireframe transformations.
 */
export function applyWireframe(root: HTMLElement, options: WireframeOptions) {
  if (!options.enabled) {
    // Strips all wireframe effects and classes from the container
    root.classList.remove("wf-active", "wf-theme-clean", "wf-theme-sketchy", "wf-theme-blueprint");
    return;
  }

  // Set the main wireframe style theme classes
  root.classList.add("wf-active");
  root.classList.remove("wf-theme-clean", "wf-theme-sketchy", "wf-theme-blueprint");
  root.classList.add(`wf-theme-${options.theme}`);

  // Set theme specific visual styling colors for image placeholders
  let strokeColor = "#cbd5e1"; // Clean Gray
  let fillColor = "#f8fafc";
  
  if (options.theme === "blueprint") {
    strokeColor = "rgba(255,255,255,0.4)";
    fillColor = "rgba(255,255,255,0.05)";
  } else if (options.theme === "sketchy") {
    strokeColor = "#111111";
    fillColor = "#fafafa";
  }

  const traverse = (node: Node) => {
    if (node.nodeType === Node.ELEMENT_NODE) {
      const el = node as HTMLElement;
      const tagName = el.tagName.toLowerCase();

      // Skip script and style tags
      if (tagName === "script" || tagName === "style") return;

      // Handle Image Elements
      if (tagName === "img") {
        const imgEl = el as HTMLImageElement;
        if (options.showImagePlaceholders) {
          if (!imgEl.hasAttribute("data-wf-orig-src")) {
            imgEl.setAttribute("data-wf-orig-src", imgEl.src);
          }
          imgEl.src = IMAGE_PLACEHOLDER_SVG(strokeColor, fillColor);
          imgEl.classList.add("wf-image-placeholder");
          imgEl.classList.remove("wf-image-grayscale");
        } else if (options.grayscaleImages) {
          if (imgEl.hasAttribute("data-wf-orig-src")) {
            imgEl.src = imgEl.getAttribute("data-wf-orig-src") || "";
          }
          imgEl.classList.add("wf-image-grayscale");
          imgEl.classList.remove("wf-image-placeholder");
        } else {
          // Restore original if no transformation is selected
          if (imgEl.hasAttribute("data-wf-orig-src")) {
            imgEl.src = imgEl.getAttribute("data-wf-orig-src") || "";
          }
          imgEl.classList.remove("wf-image-placeholder", "wf-image-grayscale");
        }
      }

      // Handle Background Images
      const computedBg = window.getComputedStyle(el).backgroundImage;
      if (computedBg && computedBg !== "none" && !computedBg.includes("gradient")) {
        if (!el.hasAttribute("data-wf-orig-bg")) {
          el.setAttribute("data-wf-orig-bg", el.style.backgroundImage || computedBg);
        }
        if (options.showImagePlaceholders) {
          el.style.backgroundImage = `url('${IMAGE_PLACEHOLDER_SVG(strokeColor, fillColor)}')`;
          el.classList.add("wf-bg-placeholder");
        } else if (options.grayscaleImages) {
          el.style.backgroundImage = el.getAttribute("data-wf-orig-bg") || "";
          el.classList.add("wf-bg-grayscale");
          el.classList.remove("wf-bg-placeholder");
        } else {
          el.style.backgroundImage = el.getAttribute("data-wf-orig-bg") || "";
          el.classList.remove("wf-bg-placeholder", "wf-bg-grayscale");
        }
      }

      // Element-specific Wireframe Class assignments
      if (tagName === "button" || el.classList.contains("btn")) {
        el.classList.add("wf-button");
      } else if (tagName === "input" || tagName === "textarea" || tagName === "select") {
        el.classList.add("wf-input");
      } else if (tagName === "svg") {
        el.classList.add("wf-svg");
      } else if (tagName === "a") {
        el.classList.add("wf-link");
      } else if (tagName === "ul" || tagName === "ol") {
        el.classList.add("wf-list");
      }

      // Handle text children
      // We traverse child nodes and wrap bare text nodes in wireframe-styled spans
      const childNodes = Array.from(el.childNodes);
      childNodes.forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const text = child.textContent?.trim();
          if (text) {
            // Check if already wrapped to avoid duplicate nesting
            const parent = child.parentNode as HTMLElement;
            if (parent && parent.classList.contains("wf-text-wrap")) {
              if (options.redactText) {
                parent.classList.add("wf-redacted");
              } else {
                parent.classList.remove("wf-redacted");
              }
            } else {
              const span = document.createElement("span");
              span.className = "wf-text-wrap";
              if (options.redactText) {
                span.classList.add("wf-redacted");
              }
              // Set custom spacing matching text node length to maintain layout sizing
              span.setAttribute("data-text-len", text.length.toString());
              
              // Move the text node inside the span
              parent.insertBefore(span, child);
              span.appendChild(child);
            }
          }
        } else {
          // Continue traversal
          traverse(child);
        }
      });
    }
  };

  traverse(root);
}

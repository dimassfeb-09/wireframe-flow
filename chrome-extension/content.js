const IMAGE_PLACEHOLDER_SVG = (strokeColor, fillColor) => `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100" preserveAspectRatio="none">
    <rect width="100" height="100" fill="${fillColor}" stroke="${strokeColor}" stroke-width="2"/>
    <line x1="0" y1="0" x2="100" y2="100" stroke="${strokeColor}" stroke-width="1.5"/>
    <line x1="100" y1="0" x2="0" y2="100" stroke="${strokeColor}" stroke-width="1.5"/>
  </svg>`
)}`;

let currentOptions = null;

/**
 * Triggers a file download from content script context.
 * Uses a data URL approach which is more reliable than blob URLs in extension content scripts.
 */
function triggerDownload(content, filename, mimeType) {
  try {
    const blob = new Blob([content], { type: mimeType });
    const reader = new FileReader();
    reader.onloadend = function() {
      const a = document.createElement("a");
      a.href = reader.result;
      a.download = filename;
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        document.body.removeChild(a);
      }, 100);
    };
    reader.readAsDataURL(blob);
  } catch (err) {
    console.error("WireframeFlow download failed:", err);
    alert("WireframeFlow: Failed to download file. Check console for details.");
  }
}

/**
 * Strips all wireframe effects and restores the page to its original state.
 */
function restoreOriginal() {
  document.body.classList.remove("wf-active", "wf-theme-clean", "wf-theme-sketchy", "wf-theme-blueprint");
  
  const imgs = document.querySelectorAll("[data-wf-orig-src]");
  imgs.forEach((img) => {
    img.src = img.getAttribute("data-wf-orig-src");
    img.removeAttribute("data-wf-orig-src");
  });

  const bgs = document.querySelectorAll("[data-wf-orig-bg]");
  bgs.forEach((el) => {
    el.style.backgroundImage = el.getAttribute("data-wf-orig-bg");
    el.removeAttribute("data-wf-orig-bg");
  });

  const wraps = document.querySelectorAll(".wf-text-wrap");
  wraps.forEach((span) => {
    const parent = span.parentNode;
    if (parent) {
      while (span.firstChild) {
        parent.insertBefore(span.firstChild, span);
      }
      span.remove();
    }
  });

  const classesToStrip = [
    "wf-image-placeholder", "wf-image-grayscale",
    "wf-bg-placeholder", "wf-bg-grayscale",
    "wf-button", "wf-input", "wf-svg", "wf-link", "wf-list",
  ];
  
  classesToStrip.forEach((className) => {
    document.querySelectorAll(`.${className}`).forEach((el) => {
      el.classList.remove(className);
    });
  });
}

/**
 * Traverses DOM and injects wireframe styling and structure.
 */
function applyWireframe(options) {
  currentOptions = options;

  if (!options.enabled) {
    restoreOriginal();
    return;
  }

  document.body.classList.add("wf-active");
  document.body.classList.remove("wf-theme-clean", "wf-theme-sketchy", "wf-theme-blueprint");
  document.body.classList.add(`wf-theme-${options.theme}`);

  let strokeColor = "#cbd5e1";
  let fillColor = "#f8fafc";
  
  if (options.theme === "blueprint") {
    strokeColor = "rgba(255,255,255,0.4)";
    fillColor = "rgba(255,255,255,0.05)";
  } else if (options.theme === "sketchy") {
    strokeColor = "#111111";
    fillColor = "#fafafa";
  }

  const traverse = (node) => {
    if (node.nodeType === Node.ELEMENT_NODE) {
      const el = node;
      const tagName = el.tagName.toLowerCase();

      if (tagName === "script" || tagName === "style" || tagName === "noscript" || tagName === "iframe") return;

      if (tagName === "img") {
        if (options.showImagePlaceholders) {
          if (!el.hasAttribute("data-wf-orig-src")) {
            el.setAttribute("data-wf-orig-src", el.src);
          }
          el.src = IMAGE_PLACEHOLDER_SVG(strokeColor, fillColor);
          el.classList.add("wf-image-placeholder");
          el.classList.remove("wf-image-grayscale");
        } else if (options.grayscaleImages) {
          if (el.hasAttribute("data-wf-orig-src")) {
            el.src = el.getAttribute("data-wf-orig-src");
          }
          el.classList.add("wf-image-grayscale");
          el.classList.remove("wf-image-placeholder");
        } else {
          if (el.hasAttribute("data-wf-orig-src")) {
            el.src = el.getAttribute("data-wf-orig-src");
          }
          el.classList.remove("wf-image-placeholder", "wf-image-grayscale");
        }
      }

      const computedStyle = window.getComputedStyle(el);
      const computedBg = computedStyle.backgroundImage;
      if (computedBg && computedBg !== "none" && !computedBg.includes("gradient")) {
        if (!el.hasAttribute("data-wf-orig-bg")) {
          el.setAttribute("data-wf-orig-bg", el.style.backgroundImage || computedBg);
        }
        if (options.showImagePlaceholders) {
          el.style.backgroundImage = `url('${IMAGE_PLACEHOLDER_SVG(strokeColor, fillColor)}')`;
          el.classList.add("wf-bg-placeholder");
        } else if (options.grayscaleImages) {
          el.style.backgroundImage = el.getAttribute("data-wf-orig-bg");
          el.classList.add("wf-bg-grayscale");
          el.classList.remove("wf-bg-placeholder");
        } else {
          el.style.backgroundImage = el.getAttribute("data-wf-orig-bg");
          el.classList.remove("wf-bg-placeholder", "wf-bg-grayscale");
        }
      }

      if (tagName === "button" || el.classList.contains("btn") || el.getAttribute("role") === "button") {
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

      const childNodes = Array.from(el.childNodes);
      childNodes.forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const text = child.textContent?.trim();
          if (text) {
            const parent = child.parentNode;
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
              span.setAttribute("data-text-len", text.length.toString());
              parent.insertBefore(span, child);
              span.appendChild(child);
            }
          }
        } else {
          traverse(child);
        }
      });
    }
  };

  traverse(document.body);
}

/**
 * Collects all computed style rules from the extension's injected stylesheet.
 * Falls back to a hardcoded minimal CSS if fetching fails.
 */
function getWireframeCss() {
  return new Promise((resolve) => {
    try {
      const url = chrome.runtime.getURL("styles.css");
      fetch(url)
        .then((res) => {
          if (!res.ok) throw new Error("fetch failed");
          return res.text();
        })
        .then((css) => resolve(css))
        .catch(() => {
          // Fallback: collect styles directly from the page's stylesheet rules
          let collectedCss = "";
          try {
            for (const sheet of document.styleSheets) {
              try {
                for (const rule of sheet.cssRules) {
                  const text = rule.cssText;
                  if (text.includes("wf-") || text.includes("wf_")) {
                    collectedCss += text + "\n";
                  }
                }
              } catch (e) { /* cross-origin sheet, skip */ }
            }
          } catch (e) { /* ignore */ }
          resolve(collectedCss);
        });
    } catch (err) {
      resolve("");
    }
  });
}

/**
 * Captures the screen using html2canvas and triggers raster image download.
 */
function exportRasterImage(type) {
  const theme = currentOptions?.theme || "clean";
  const bgColor = theme === "blueprint" ? "#0b1c3a" : theme === "sketchy" ? "#fcfcf9" : "#ffffff";

  if (typeof html2canvas === "undefined") {
    alert("WireframeFlow: html2canvas library not loaded. Please reload the page and try again.");
    return;
  }

  html2canvas(document.documentElement, {
    useCORS: true,
    allowTaint: false,
    foreignObjectRendering: true,
    logging: false,
    backgroundColor: bgColor,
    scrollX: -window.scrollX,
    scrollY: -window.scrollY,
    width: window.innerWidth,
    height: window.innerHeight,
    ignoreElements: (element) => {
      // Ignore any cross-origin iframes that might cause issues
      if (element.tagName === "IFRAME") return true;
      return false;
    }
  }).then((canvas) => {
    const mimeType = type === "png" ? "image/png" : "image/jpeg";
    const ext = type === "png" ? "png" : "jpg";
    const quality = type === "png" ? undefined : 0.95;

    const imgUrl = canvas.toDataURL(mimeType, quality);
    const a = document.createElement("a");
    a.href = imgUrl;
    a.download = `wireframe-export-${theme}.${ext}`;
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
    }, 100);
  }).catch((err) => {
    console.error("WireframeFlow: Screenshot rendering failed:", err);
    
    // Fallback: try with simpler settings
    html2canvas(document.body, {
      useCORS: false,
      allowTaint: false,
      foreignObjectRendering: true,
      logging: false,
      backgroundColor: bgColor,
      width: window.innerWidth,
      height: window.innerHeight,
    }).then((canvas) => {
      const mimeType = type === "png" ? "image/png" : "image/jpeg";
      const ext = type === "png" ? "png" : "jpg";
      const quality = type === "png" ? undefined : 0.95;
      const imgUrl = canvas.toDataURL(mimeType, quality);
      const a = document.createElement("a");
      a.href = imgUrl;
      a.download = `wireframe-export-${theme}.${ext}`;
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      setTimeout(() => { document.body.removeChild(a); }, 100);
    }).catch((err2) => {
      console.error("WireframeFlow: Fallback screenshot also failed:", err2);
      alert("WireframeFlow: Unable to capture screenshot of this page. Try exporting as HTML or SVG instead.");
    });
  });
}

/**
 * Downloads a standalone, functional HTML file containing the wireframe.
 */
function exportHtml() {
  getWireframeCss().then((cssText) => {
    const theme = currentOptions?.theme || "clean";
    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Exported Wireframe - WireframeFlow</title>
  <style>
    ${cssText}
  </style>
</head>
<body class="${document.body.className}">
  ${document.body.innerHTML}
</body>
</html>`;

    triggerDownload(htmlContent, `wireframe-export-${theme}.html`, "text/html");
  });
}

/**
 * Packages the body HTML into an SVG foreignObject and downloads it.
 * Uses XMLSerializer to properly escape HTML entities for XML context.
 */
function exportSvg() {
  getWireframeCss().then((cssText) => {
    const theme = currentOptions?.theme || "clean";
    const width = document.documentElement.scrollWidth || 1200;
    const height = document.documentElement.scrollHeight || 800;

    // Clone the body and serialize with XMLSerializer for proper XML escaping
    const bodyClone = document.body.cloneNode(true);
    
    // Remove script tags from the clone
    bodyClone.querySelectorAll("script, noscript, iframe").forEach((el) => el.remove());
    
    // Create a wrapper div with the wireframe classes
    const wrapper = document.createElement("div");
    wrapper.setAttribute("class", document.body.className);
    wrapper.setAttribute("style", "width: 100%; min-height: 100vh;");
    while (bodyClone.firstChild) {
      wrapper.appendChild(bodyClone.firstChild);
    }
    
    const serializer = new XMLSerializer();
    const serializedContent = serializer.serializeToString(wrapper);
    
    // Escape CSS content (& in CSS selectors/values)
    const escapedCss = cssText.replace(/&/g, "&amp;").replace(/</g, "&lt;");
    
    const svgString = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <foreignObject width="100%" height="100%">
    <div xmlns="http://www.w3.org/1999/xhtml">
      <style>
        body { margin: 0; padding: 0; }
        ${escapedCss}
      </style>
      ${serializedContent}
    </div>
  </foreignObject>
</svg>`;

    triggerDownload(svgString, `wireframe-export-${theme}.svg`, "image/svg+xml;charset=utf-8");
  });
}

// Listen for popup settings and export triggers
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "updateWireframe") {
    applyWireframe(request.options);
    sendResponse({ success: true });
  } else if (request.action === "exportWireframe") {
    const format = request.format;
    try {
      if (format === "pdf") {
        window.print();
      } else if (format === "html") {
        exportHtml();
      } else if (format === "svg") {
        exportSvg();
      } else if (format === "png" || format === "jpg") {
        exportRasterImage(format);
      }
      sendResponse({ success: true });
    } catch (err) {
      console.error("WireframeFlow: Export error:", err);
      sendResponse({ success: false, error: err.message });
    }
    // Return true to indicate we will send response asynchronously
    return true;
  }
});

// Load preferences from extension storage on load
chrome.storage.local.get("options", (data) => {
  if (data.options && data.options.enabled) {
    setTimeout(() => {
      applyWireframe(data.options);
    }, 500);
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const enabledToggle = document.getElementById("enabled-toggle");
  const redactTextCheck = document.getElementById("redact-text");
  const imagePlaceholdersCheck = document.getElementById("image-placeholders");
  const grayscaleImagesCheck = document.getElementById("grayscale-images");
  const themeRadios = document.getElementsByName("theme");
  const settingsArea = document.getElementById("settings-area");
  
  const exportBtn = document.getElementById("export-btn");
  const exportFormatSelect = document.getElementById("export-format");

  // Load saved options from storage or set defaults
  chrome.storage.local.get("options", (data) => {
    const options = data.options || {
      theme: "clean",
      enabled: false,
      redactText: true,
      showImagePlaceholders: true,
      grayscaleImages: false,
    };

    enabledToggle.checked = options.enabled;
    redactTextCheck.checked = options.redactText;
    imagePlaceholdersCheck.checked = options.showImagePlaceholders;
    grayscaleImagesCheck.checked = options.grayscaleImages;

    for (let radio of themeRadios) {
      if (radio.value === options.theme) {
        radio.checked = true;
      }
    }

    toggleSettingsVisibility(options.enabled);
  });

  // Toggle modifier options visibility based on extension status
  function toggleSettingsVisibility(enabled) {
    if (enabled) {
      settingsArea.style.opacity = "1";
      settingsArea.style.pointerEvents = "auto";
    } else {
      settingsArea.style.opacity = "0.4";
      settingsArea.style.pointerEvents = "none";
    }
  }

  // Aggregate current options state
  function getOptions() {
    let selectedTheme = "clean";
    for (let radio of themeRadios) {
      if (radio.checked) {
        selectedTheme = radio.value;
        break;
      }
    }

    return {
      enabled: enabledToggle.checked,
      theme: selectedTheme,
      redactText: redactTextCheck.checked,
      showImagePlaceholders: imagePlaceholdersCheck.checked,
      grayscaleImages: grayscaleImagesCheck.checked,
    };
  }

  // Update extension options state, save to local storage, and broadcast message to active tab
  function updateState() {
    const options = getOptions();
    toggleSettingsVisibility(options.enabled);

    // Save to storage
    chrome.storage.local.set({ options });

    // Send options update message to the active tab's content script
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        chrome.tabs.sendMessage(tabs[0].id, {
          action: "updateWireframe",
          options: options,
        }, (response) => {
          if (chrome.runtime.lastError) {
            console.log("Tab cannot be wireframed (system page or restricted context).");
          }
        });
      }
    });
  }

  // Interlocked checkboxes: placeholders vs grayscale
  imagePlaceholdersCheck.addEventListener("change", () => {
    if (imagePlaceholdersCheck.checked) {
      grayscaleImagesCheck.checked = false;
    }
    updateState();
  });

  grayscaleImagesCheck.addEventListener("change", () => {
    if (grayscaleImagesCheck.checked) {
      imagePlaceholdersCheck.checked = false;
    }
    updateState();
  });

  // Attach generic event listeners
  enabledToggle.addEventListener("change", updateState);
  redactTextCheck.addEventListener("change", updateState);
  
  for (let radio of themeRadios) {
    radio.addEventListener("change", updateState);
  }

  // Handle Export request
  exportBtn.addEventListener("click", () => {
    const format = exportFormatSelect.value;
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (!tabs[0]) {
        alert("No active tab found.");
        return;
      }
      const tabId = tabs[0].id;
      const tabUrl = tabs[0].url || "";

      // Check if this is a restricted page
      if (tabUrl.startsWith("chrome://") || tabUrl.startsWith("chrome-extension://") || tabUrl.startsWith("about:")) {
        alert("Cannot export this page. Chrome system pages are not supported.");
        return;
      }

      // First, try to send message directly
      chrome.tabs.sendMessage(tabId, {
        action: "exportWireframe",
        format: format
      }, (response) => {
        if (chrome.runtime.lastError) {
          // Content script not injected yet – inject it now and retry
          console.log("Content script not found, injecting...");
          
          // Inject CSS first
          chrome.scripting.insertCSS({
            target: { tabId: tabId },
            files: ["styles.css"]
          }).then(() => {
            // Then inject JS files
            return chrome.scripting.executeScript({
              target: { tabId: tabId },
              files: ["html2canvas.min.js", "content.js"]
            });
          }).then(() => {
            // Wait a moment for scripts to initialize, then retry
            setTimeout(() => {
              chrome.tabs.sendMessage(tabId, {
                action: "exportWireframe",
                format: format
              }, (retryResponse) => {
                if (chrome.runtime.lastError) {
                  alert("Export failed. Try refreshing the page and attempt again.");
                }
              });
            }, 300);
          }).catch((err) => {
            console.error("Script injection failed:", err);
            alert("Cannot inject scripts into this page. Try refreshing the page first.");
          });
        }
      });
    });
  });
});

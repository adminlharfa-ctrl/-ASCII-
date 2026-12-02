"use strict";

(() => {
  const $ = (selector) => document.querySelector(selector);
  const fileInput = $("#file-input");
  const dropzone = $("#dropzone");
  const fileMeta = $("#file-meta");
  const fileName = $("#file-name");
  const fileSize = $("#file-size");
  const widthRange = $("#width-range");
  const widthVal = $("#width-val");
  const presetSelect = $("#preset-select");
  const charsInput = $("#chars-input");
  const contrastRange = $("#contrast-range");
  const contrastVal = $("#contrast-val");
  const invertCheck = $("#invert-check");
  const resetBtn = $("#reset-btn");
  const copyBtn = $("#copy-btn");
  const txtBtn = $("#txt-btn");
  const pngBtn = $("#png-btn");
  const dims = $("#dims");
  const placeholder = $("#placeholder");
  const asciiOutput = $("#ascii-output");
  const status = $("#status");
  const canvas = $("#work-canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const translate = (key) => window.AlbaneI18n.translate(key);

  const PRESETS = {
    classic: "@%#*+=-:. ",
    detailed: "$@B%8&WM#*oahkbdpqwmZO0QLCJUYXzcvunxrjft/\\|()1{}[]?-_+~<>i!lI;:,\"^`'. ",
    blocks: "█▓▒░ ",
    simple: "#*+=:. "
  };
  const MAX_FILE_SIZE = 20 * 1024 * 1024;
  const validTypes = new Set(["image/png", "image/jpeg", "image/webp", "image/gif"]);

  let imageElement = null;
  let imageUrl = null;
  let currentText = "";
  let rafId = null;
  let statusKey = "status.ready";
  let pastedImage = false;

  function setStatus(key) {
    statusKey = key;
    status.textContent = translate(key);
  }

  window.addEventListener("albane-language-change", () => {
    setStatus(statusKey);
    if (pastedImage) fileName.textContent = translate("file.pasted");
  });

  function setExportEnabled(enabled) {
    copyBtn.disabled = txtBtn.disabled = pngBtn.disabled = !enabled;
  }

  function scheduleRender() {
    if (!imageElement) return;
    if (rafId !== null) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      rafId = null;
      render();
    });
  }

  function render() {
    if (!imageElement) return;

    const chars = Array.from(charsInput.value);
    if (!chars.length) {
      currentText = "";
      asciiOutput.textContent = "";
      asciiOutput.hidden = true;
      placeholder.hidden = false;
      dims.hidden = true;
      setExportEnabled(false);
      setStatus("error.emptyChars");
      return;
    }

    const cols = Number(widthRange.value);
    const rows = Math.min(450, Math.max(1, Math.round(
      cols * (imageElement.naturalHeight / imageElement.naturalWidth) * 0.5
    )));
    const contrast = Number(contrastRange.value) / 100;

    canvas.width = cols;
    canvas.height = rows;
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, cols, rows);
    ctx.drawImage(imageElement, 0, 0, cols, rows);

    const pixels = ctx.getImageData(0, 0, cols, rows).data;
    const lines = [];
    for (let y = 0; y < rows; y++) {
      let line = "";
      for (let x = 0; x < cols; x++) {
        const offset = (y * cols + x) * 4;
        const luminance = pixels[offset] * 0.299 + pixels[offset + 1] * 0.587 + pixels[offset + 2] * 0.114;
        const adjusted = Math.max(0, Math.min(255, (luminance - 128) * contrast + 128));
        const brightness = invertCheck.checked ? 255 - adjusted : adjusted;
        const charIndex = Math.min(chars.length - 1, Math.floor((brightness * chars.length) / 256));
        line += chars[charIndex];
      }
      lines.push(line);
    }

    currentText = lines.join("\n");
    asciiOutput.textContent = currentText;
    asciiOutput.hidden = false;
    placeholder.hidden = true;
    dims.textContent = `${cols} × ${rows}`;
    dims.hidden = false;
    setExportEnabled(true);
    setStatus("status.done");
  }

  function handleFile(file) {
    if (!file) return;
    if (!validTypes.has(file.type) || file.size > MAX_FILE_SIZE) {
      setStatus("error.fileType");
      return;
    }

    const nextUrl = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      if (imageUrl) URL.revokeObjectURL(imageUrl);
      imageElement = image;
      imageUrl = nextUrl;
      pastedImage = !file.name;
      fileName.textContent = file.name || translate("file.pasted");
      fileSize.textContent = file.size < 1024 * 1024
        ? `${Math.max(1, Math.round(file.size / 1024))} KB`
        : `${(file.size / (1024 * 1024)).toFixed(2)} MB`;
      fileMeta.hidden = false;
      render();
    };
    image.onerror = () => {
      URL.revokeObjectURL(nextUrl);
      setStatus("error.readImage");
    };
    image.src = nextUrl;
  }

  function downloadText() {
    if (!currentText) return;
    const blob = new Blob([currentText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ascii-art.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus("status.txtDownloaded");
  }

  function downloadPng() {
    if (!currentText) return;
    const lines = currentText.split("\n");
    const maxCols = Math.max(...lines.map((line) => Array.from(line).length));
    const fontSize = 11;
    const charWidth = fontSize * 0.6;
    const lineHeight = fontSize * 0.9;
    const padding = 20;
    const outputCanvas = document.createElement("canvas");
    outputCanvas.width = Math.ceil(maxCols * charWidth + padding * 2);
    outputCanvas.height = Math.ceil(lines.length * lineHeight + padding * 2);

    const outputContext = outputCanvas.getContext("2d");
    if (!outputContext) {
      setStatus("error.canvas");
      return;
    }
    outputContext.fillStyle = "#07090d";
    outputContext.fillRect(0, 0, outputCanvas.width, outputCanvas.height);
    outputContext.fillStyle = "#f3f5fa";
    outputContext.font = `${fontSize}px Consolas, monospace`;
    outputContext.textBaseline = "top";
    lines.forEach((line, row) => outputContext.fillText(line, padding, padding + row * lineHeight));

    outputCanvas.toBlob((blob) => {
      if (!blob) {
        setStatus("error.png");
        return;
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "ascii-art.png";
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setStatus("status.pngDownloaded");
    }, "image/png");
  }

  fileInput.addEventListener("change", () => {
    handleFile(fileInput.files[0]);
    fileInput.value = "";
  });

  ["dragenter", "dragover"].forEach((eventName) => {
    dropzone.addEventListener(eventName, (event) => {
      event.preventDefault();
      dropzone.classList.add("dragover");
    });
  });
  ["dragleave", "drop"].forEach((eventName) => {
    dropzone.addEventListener(eventName, (event) => {
      event.preventDefault();
      dropzone.classList.remove("dragover");
    });
  });
  dropzone.addEventListener("drop", (event) => handleFile(event.dataTransfer.files[0]));

  window.addEventListener("paste", (event) => {
    const items = event.clipboardData ? event.clipboardData.items : [];
    for (const item of items) {
      if (item.type.startsWith("image/")) {
        handleFile(item.getAsFile());
        break;
      }
    }
  });

  widthRange.addEventListener("input", () => {
    widthVal.textContent = widthRange.value;
    scheduleRender();
  });
  contrastRange.addEventListener("input", () => {
    contrastVal.textContent = contrastRange.value;
    scheduleRender();
  });
  presetSelect.addEventListener("change", () => {
    if (presetSelect.value === "custom") {
      charsInput.focus();
      return;
    }
    charsInput.value = PRESETS[presetSelect.value];
    render();
  });
  charsInput.addEventListener("input", () => {
    presetSelect.value = "custom";
    scheduleRender();
  });
  invertCheck.addEventListener("change", render);

  resetBtn.addEventListener("click", () => {
    widthRange.value = "100";
    widthVal.textContent = "100";
    contrastRange.value = "100";
    contrastVal.textContent = "100";
    presetSelect.value = "classic";
    charsInput.value = PRESETS.classic;
    invertCheck.checked = false;
    render();
  });

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(currentText);
      setStatus("status.copied");
    } catch {
      setStatus("error.clipboard");
    }
  });
  txtBtn.addEventListener("click", downloadText);
  pngBtn.addEventListener("click", downloadPng);

  window.addEventListener("beforeunload", () => {
    if (imageUrl) URL.revokeObjectURL(imageUrl);
    if (rafId !== null) cancelAnimationFrame(rafId);
  });
})();
"use client";

import React, { useState, useRef, useCallback } from "react";
import {
  Upload,
  FileText,
  Trash2,
  ArrowUp,
  ArrowDown,
  Download,
  Image as ImageIcon,
  Plus,
  Loader2,
  ArrowLeftRight,
  ChevronRight,
} from "lucide-react";

interface ImageItem {
  id: string;
  file: File;
  previewUrl: string;
  name: string;
  size: number;
  width: number;
  height: number;
}

type PageSizeOption = "a4" | "letter" | "fit";
type OrientationOption = "portrait" | "landscape";
type MarginOption = 0 | 20 | 40;

const PAGE_DIMENSIONS: Record<"a4" | "letter", { width: number; height: number }> = {
  a4: { width: 595.28, height: 841.89 },
  letter: { width: 612, height: 792 },
};

function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Failed to load image."));
    img.src = src;
  });
}

function dataUrlToUint8Array(dataUrl: string): Uint8Array {
  const base64 = dataUrl.split(",")[1];
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function imageToJpegBytes(
  previewUrl: string,
  width: number,
  height: number
): Promise<Uint8Array> {
  const img = await loadImage(previewUrl);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas 2D context is not available.");
  }
  // Fill white background so transparent PNGs render cleanly in PDF
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(img, 0, 0, width, height);
  const jpegDataUrl = canvas.toDataURL("image/jpeg", 0.92);
  return dataUrlToUint8Array(jpegDataUrl);
}

function buildPdfBlob(
  pages: Array<{
    jpegBytes: Uint8Array;
    imgWidth: number;
    imgHeight: number;
    pageWidth: number;
    pageHeight: number;
    drawX: number;
    drawY: number;
    drawW: number;
    drawH: number;
  }>
): Blob {
  const encoder = new TextEncoder();
  const chunks: Uint8Array[] = [];
  const offsets: number[] = [0]; // object 0 is always free
  let currentOffset = 0;

  const pushText = (text: string) => {
    const bytes = encoder.encode(text);
    chunks.push(bytes);
    currentOffset += bytes.length;
  };

  const pushBytes = (bytes: Uint8Array) => {
    chunks.push(bytes);
    currentOffset += bytes.length;
  };

  pushText("%PDF-1.4\n%\xFF\xFF\xFF\xFF\n");

  // Object 1: Catalog, Object 2: Pages
  // Each page uses 3 objects: Page, Content stream, Image XObject
  const pageCount = pages.length;
  const pageObjectIds: number[] = [];
  for (let i = 0; i < pageCount; i++) {
    pageObjectIds.push(3 + i * 3);
  }

  // 1: Catalog
  offsets.push(currentOffset);
  pushText("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");

  // 2: Pages
  offsets.push(currentOffset);
  const kids = pageObjectIds.map((id) => `${id} 0 R`).join(" ");
  pushText(`2 0 obj\n<< /Type /Pages /Kids [ ${kids} ] /Count ${pageCount} >>\nendobj\n`);

  // Page objects
  pages.forEach((p, idx) => {
    const pageObjId = 3 + idx * 3;
    const contentObjId = pageObjId + 1;
    const imgObjId = pageObjId + 2;

    // Page object
    offsets.push(currentOffset);
    pushText(
      `${pageObjId} 0 obj\n` +
        `<< /Type /Page /Parent 2 0 R ` +
        `/MediaBox [0 0 ${p.pageWidth.toFixed(2)} ${p.pageHeight.toFixed(2)}] ` +
        `/Resources << /XObject << /Im0 ${imgObjId} 0 R >> >> ` +
        `/Contents ${contentObjId} 0 R >>\n` +
        `endobj\n`
    );

    // Content stream (draw image)
    const contentStream = `q\n${p.drawW.toFixed(2)} 0 0 ${p.drawH.toFixed(2)} ${p.drawX.toFixed(2)} ${p.drawY.toFixed(2)} cm\n/Im0 Do\nQ\n`;
    offsets.push(currentOffset);
    pushText(
      `${contentObjId} 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}endstream\nendobj\n`
    );

    // Image XObject
    offsets.push(currentOffset);
    pushText(
      `${imgObjId} 0 obj\n` +
        `<< /Type /XObject /Subtype /Image ` +
        `/Width ${p.imgWidth} /Height ${p.imgHeight} ` +
        `/ColorSpace /DeviceRGB /BitsPerComponent 8 ` +
        `/Filter /DCTDecode /Length ${p.jpegBytes.length} >>\n` +
        `stream\n`
    );
    pushBytes(p.jpegBytes);
    pushText("\nendstream\nendobj\n");
  });

  // Cross-reference table
  const xrefOffset = currentOffset;
  const totalObjects = offsets.length;
  pushText(`xref\n0 ${totalObjects}\n`);
  pushText("0000000000 65535 f \n");
  for (let i = 1; i < totalObjects; i++) {
    const off = String(offsets[i]).padStart(10, "0");
    pushText(`${off} 00000 n \n`);
  }

  pushText(
    `trailer\n<< /Size ${totalObjects} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`
  );

  return new Blob(chunks as BlobPart[], { type: "application/pdf" });
}

export default function ImagesToPdfPage() {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [pageSize, setPageSize] = useState<PageSizeOption>("a4");
  const [orientation, setOrientation] = useState<OrientationOption>("portrait");
  const [margin, setMargin] = useState<MarginOption>(20);
  const [fileName, setFileName] = useState("images-to-pdf");
  const [isDragging, setIsDragging] = useState(false);
  const [isConverting, setIsConverting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const addFiles = useCallback(async (fileList: FileList | File[]) => {
    setError(null);
    const validFiles = Array.from(fileList).filter((file) =>
      file.type.startsWith("image/")
    );

    if (validFiles.length === 0) {
      setError("Please select valid image files (PNG, JPG, JPEG, WebP, GIF, etc.).");
      return;
    }

    const newItems: ImageItem[] = [];
    for (const file of validFiles) {
      const previewUrl = URL.createObjectURL(file);
      try {
        const img = await loadImage(previewUrl);
        newItems.push({
          id: `${file.name}-${file.size}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          file,
          previewUrl,
          name: file.name,
          size: file.size,
          width: img.naturalWidth || img.width,
          height: img.naturalHeight || img.height,
        });
      } catch {
        URL.revokeObjectURL(previewUrl);
      }
    }

    if (newItems.length === 0) {
      setError("Could not read the selected image(s).");
      return;
    }

    setImages((prev) => [...prev, ...newItems]);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      addFiles(e.target.files);
      e.target.value = "";
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      addFiles(e.dataTransfer.files);
    }
  };

  const removeImage = (id: string) => {
    setImages((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((item) => item.id !== id);
    });
  };

  const clearAll = () => {
    images.forEach((item) => URL.revokeObjectURL(item.previewUrl));
    setImages([]);
    setError(null);
  };

  const moveImage = (index: number, direction: -1 | 1) => {
    setImages((prev) => {
      const next = [...prev];
      const targetIndex = index + direction;
      if (targetIndex < 0 || targetIndex >= next.length) return prev;
      [next[index], next[targetIndex]] = [next[targetIndex], next[index]];
      return next;
    });
  };

  const handleConvertToPdf = async () => {
    if (images.length === 0) return;
    setIsConverting(true);
    setError(null);

    try {
      const pages = await Promise.all(
        images.map(async (item) => {
          const jpegBytes = await imageToJpegBytes(
            item.previewUrl,
            item.width,
            item.height
          );

          let pageWidth: number;
          let pageHeight: number;

          if (pageSize === "fit") {
            pageWidth = item.width + margin * 2;
            pageHeight = item.height + margin * 2;
          } else {
            const base = PAGE_DIMENSIONS[pageSize];
            if (orientation === "landscape") {
              pageWidth = base.height;
              pageHeight = base.width;
            } else {
              pageWidth = base.width;
              pageHeight = base.height;
            }
          }

          const maxW = Math.max(1, pageWidth - margin * 2);
          const maxH = Math.max(1, pageHeight - margin * 2);
          const scale = Math.min(maxW / item.width, maxH / item.height);
          const drawW = item.width * scale;
          const drawH = item.height * scale;
          const drawX = (pageWidth - drawW) / 2;
          const drawY = (pageHeight - drawH) / 2;

          return {
            jpegBytes,
            imgWidth: item.width,
            imgHeight: item.height,
            pageWidth,
            pageHeight,
            drawX,
            drawY,
            drawW,
            drawH,
          };
        })
      );

      const pdfBlob = buildPdfBlob(pages);
      const url = URL.createObjectURL(pdfBlob);
      const a = document.createElement("a");
      const cleanName = (fileName.trim() || "images-to-pdf").replace(/\.pdf$/i, "");
      a.href = url;
      a.download = `${cleanName}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to convert images to PDF."
      );
    } finally {
      setIsConverting(false);
    }
  };

  return (
    <section className="min-h-screen bg-white">
      {/* Hero & Dropzone */}
      <div className="mx-auto max-w-4xl px-4 pb-16 pt-12 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            Convert Images to PDF
          </h1>
          <p className="mt-4 text-base text-gray-500 sm:text-lg">
            The best way to convert your images to PDF in seconds. Free, fast and
            secure.
          </p>
        </div>

        {/* Dashed Dropzone */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`mx-auto flex max-w-2xl cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-14 text-center transition ${
            isDragging
              ? "border-red-500 bg-red-50/50"
              : "border-gray-200 bg-white hover:border-red-400 hover:bg-gray-50/60"
          }`}
        >
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-500">
            <Upload className="h-7 w-7" />
          </div>
          <p className="text-xl font-bold text-gray-900">Select Images</p>
          <p className="mt-1 text-sm text-gray-500">or drop images here</p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold tracking-wider text-gray-400">
            <span className="inline-flex items-center gap-1">
              <ChevronRight className="h-3.5 w-3.5 text-gray-400" />
              PNG
            </span>
            <span className="inline-flex items-center gap-1">
              <ChevronRight className="h-3.5 w-3.5 text-gray-400" />
              JPG
            </span>
            <span className="inline-flex items-center gap-1">
              <ChevronRight className="h-3.5 w-3.5 text-gray-400" />
              JPEG
            </span>
            <span className="inline-flex items-center gap-1">
              <ChevronRight className="h-3.5 w-3.5 text-gray-400" />
              WEBP
            </span>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        {error && (
          <div className="mx-auto mt-4 max-w-2xl rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Selected Images & Settings */}
        {images.length > 0 && (
          <div className="mx-auto mt-10 max-w-3xl space-y-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
                <ImageIcon className="h-5 w-5 text-red-500" />
                Selected Images ({images.length})
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  <Plus className="h-4 w-4" />
                  Add More
                </button>
                <button
                  type="button"
                  onClick={clearAll}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-100"
                >
                  <Trash2 className="h-4 w-4" />
                  Clear All
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {images.map((item, idx) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 p-3"
                >
                  <img
                    src={item.previewUrl}
                    alt={item.name}
                    className="h-16 w-16 shrink-0 rounded-lg border border-gray-200 bg-white object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-gray-900">
                      {idx + 1}. {item.name}
                    </p>
                    <p className="mt-0.5 text-xs text-gray-500">
                      {item.width} × {item.height} px • {formatBytes(item.size)}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => moveImage(idx, -1)}
                      disabled={idx === 0}
                      title="Move up"
                      className="rounded-md p-1.5 text-gray-500 hover:bg-gray-200 disabled:opacity-30"
                    >
                      <ArrowUp className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveImage(idx, 1)}
                      disabled={idx === images.length - 1}
                      title="Move down"
                      className="rounded-md p-1.5 text-gray-500 hover:bg-gray-200 disabled:opacity-30"
                    >
                      <ArrowDown className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeImage(item.id)}
                      title="Remove"
                      className="rounded-md p-1.5 text-red-500 hover:bg-red-100"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* PDF Settings */}
            <div className="grid grid-cols-1 gap-4 rounded-xl border border-gray-200 bg-gray-50 p-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-700">
                  Page Size
                </label>
                <select
                  value={pageSize}
                  onChange={(e) => setPageSize(e.target.value as PageSizeOption)}
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-red-500 focus:outline-none"
                >
                  <option value="a4">A4</option>
                  <option value="letter">Letter</option>
                  <option value="fit">Fit to Image</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-gray-700">
                  Orientation
                </label>
                <select
                  value={orientation}
                  disabled={pageSize === "fit"}
                  onChange={(e) =>
                    setOrientation(e.target.value as OrientationOption)
                  }
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-red-500 focus:outline-none disabled:bg-gray-100 disabled:text-gray-400"
                >
                  <option value="portrait">Portrait</option>
                  <option value="landscape">Landscape</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-gray-700">
                  Margin
                </label>
                <select
                  value={margin}
                  onChange={(e) =>
                    setMargin(Number(e.target.value) as MarginOption)
                  }
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-red-500 focus:outline-none"
                >
                  <option value={0}>None (0 pt)</option>
                  <option value={20}>Small (20 pt)</option>
                  <option value={40}>Medium (40 pt)</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-gray-700">
                  PDF File Name
                </label>
                <input
                  type="text"
                  value={fileName}
                  onChange={(e) => setFileName(e.target.value)}
                  placeholder="images-to-pdf"
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-red-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Convert Button */}
            <button
              type="button"
              onClick={handleConvertToPdf}
              disabled={isConverting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-500 px-6 py-3.5 text-base font-semibold text-white shadow-sm transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isConverting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Converting to PDF...
                </>
              ) : (
                <>
                  <Download className="h-5 w-5" />
                  Convert {images.length}{" "}
                  {images.length === 1 ? "Image" : "Images"} to PDF
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* 3-Step Guide Section */}
      <div className="border-t border-gray-100 bg-gray-50/70 py-14">
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-8 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          <div>
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-red-500">
              <Upload className="h-4 w-4" />
            </div>
            <h3 className="text-base font-bold text-gray-900">
              1. Upload Images
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-gray-500">
              Select or drag and drop your JPG, JPEG, PNG, or WEBP images into
              the tool.
            </p>
          </div>

          <div>
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-red-500">
              <ArrowLeftRight className="h-4 w-4" />
            </div>
            <h3 className="text-base font-bold text-gray-900">
              2. Reorder &amp; Configure
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-gray-500">
              Rearrange your images and choose page orientation, size, and
              margins.
            </p>
          </div>

          <div>
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-red-500">
              <FileText className="h-4 w-4" />
            </div>
            <h3 className="text-base font-bold text-gray-900">
              3. Download PDF
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-gray-500">
              Click the convert button and get your professional PDF document
              instantly.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

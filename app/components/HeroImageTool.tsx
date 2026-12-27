"use client";

import { useRef, useState } from "react";
import { Download, Image as ImageIcon, RefreshCw, Upload } from "lucide-react";

type Unit = "KB" | "MB";
type FormatKey = "jpg" | "jpeg" | "png" | "webp";
type MimeType = "image/jpeg" | "image/png" | "image/webp";

const FORMAT_MIME: Record<FormatKey, MimeType> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: MimeType,
  quality?: number
): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), mimeType, quality);
  });
}

export default function HeroImageTool() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [fileName, setFileName] = useState<string>("");
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [originalSize, setOriginalSize] = useState<number>(0);

  const [width, setWidth] = useState<number>(800);
  const [height, setHeight] = useState<number>(600);
  const [targetSize, setTargetSize] = useState<string>("100");
  const [unit, setUnit] = useState<Unit>("KB");
  const [format, setFormat] = useState<FormatKey>("jpg");

  const [convertedUrl, setConvertedUrl] = useState<string>("");
  const [convertedSize, setConvertedSize] = useState<number>(0);
  const [isConverting, setIsConverting] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const handleFileChange = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please upload a valid image file.");
      return;
    }

    setError("");
    setConvertedUrl("");
    setConvertedSize(0);
    setFileName(file.name);
    setOriginalSize(file.size);

    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);

    const img = new window.Image();
    img.onload = () => {
      setWidth(img.naturalWidth);
      setHeight(img.naturalHeight);
    };
    img.src = objectUrl;
  };

  const handleConvert = async () => {
    if (!previewUrl) {
      setError("Please upload an image first.");
      return;
    }

    const numericTarget = parseFloat(targetSize);
    if (isNaN(numericTarget) || numericTarget <= 0) {
      setError("Please enter a valid target size.");
      return;
    }

    setIsConverting(true);
    setError("");

    try {
      const targetBytes =
        unit === "MB" ? numericTarget * 1024 * 1024 : numericTarget * 1024;

      const img = new window.Image();
      img.src = previewUrl;
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("Failed to load image."));
      });

      const outWidth = Math.max(1, width || img.naturalWidth);
      const outHeight = Math.max(1, height || img.naturalHeight);

      const canvas = document.createElement("canvas");
      canvas.width = outWidth;
      canvas.height = outHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas is not supported.");
      ctx.drawImage(img, 0, 0, outWidth, outHeight);

      const mimeType = FORMAT_MIME[format];
      let bestBlob: Blob | null = null;
      let scale = 1;

      for (let attempt = 0; attempt < 10; attempt++) {
        const currentW = Math.max(16, Math.round(outWidth * scale));
        const currentH = Math.max(16, Math.round(outHeight * scale));
        canvas.width = currentW;
        canvas.height = currentH;
        ctx.clearRect(0, 0, currentW, currentH);
        ctx.drawImage(img, 0, 0, currentW, currentH);

        if (mimeType === "image/png") {
          const blob = await canvasToBlob(canvas, mimeType);
          if (!blob) break;
          bestBlob = blob;
          if (blob.size <= targetBytes) break;
          scale *= 0.8;
          continue;
        }

        let low = 0.05;
        let high = 0.98;
        let bestUnderTarget: Blob | null = null;
        let smallestInPass: Blob | null = null;

        for (let i = 0; i < 10; i++) {
          const mid = (low + high) / 2;
          const blob = await canvasToBlob(canvas, mimeType, mid);
          if (!blob) break;
          if (!smallestInPass || blob.size < smallestInPass.size) {
            smallestInPass = blob;
          }
          if (blob.size <= targetBytes) {
            bestUnderTarget = blob;
            low = mid;
          } else {
            high = mid;
          }
        }

        if (bestUnderTarget) {
          bestBlob = bestUnderTarget;
          break;
        }

        bestBlob = smallestInPass;
        scale *= 0.8;
      }

      if (!bestBlob) {
        throw new Error("Could not convert image.");
      }

      const outUrl = URL.createObjectURL(bestBlob);
      setConvertedUrl(outUrl);
      setConvertedSize(bestBlob.size);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setIsConverting(false);
    }
  };

  const handleDownload = () => {
    if (!convertedUrl) return;
    const baseName = fileName ? fileName.replace(/\.[^/.]+$/, "") : "resized-image";
    const a = document.createElement("a");
    a.href = convertedUrl;
    a.download = `${baseName}-converted.${format}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="relative">
      <div className="rounded-3xl border border-blue-100 bg-white p-6 shadow-2xl shadow-blue-100 sm:p-8">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">Image Preview</p>
            <h3 className="mt-1 text-xl font-bold text-gray-900">
              Resize &amp; Convert Photo
            </h3>
          </div>
          <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
            <ImageIcon size={24} />
          </div>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFileChange(e.target.files?.[0])}
        />

        {/* Upload / Preview Box */}
        <div
          onClick={() => fileInputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            handleFileChange(e.dataTransfer.files?.[0]);
          }}
          className="flex aspect-[4/3] cursor-pointer items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50 transition hover:border-blue-400"
        >
          {previewUrl ? (
            <img
              src={convertedUrl || previewUrl}
              alt="Uploaded preview"
              className="h-full w-full object-contain p-2"
            />
          ) : (
            <div className="px-4 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-md">
                <Upload size={30} />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-800">
                Your Image Goes Here
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Click or drag &amp; drop to upload an image
              </p>
            </div>
          )}
        </div>

        {previewUrl && (
          <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
            <span className="truncate font-medium text-gray-700">
              {fileName} ({formatBytes(originalSize)})
            </span>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="ml-2 shrink-0 font-semibold text-blue-600 hover:underline"
            >
              Change Image
            </button>
          </div>
        )}

        {/* Dimensions */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-gray-50 p-3">
            <label className="block text-xs text-gray-500">Width (px)</label>
            <input
              type="number"
              min={1}
              value={width}
              onChange={(e) => setWidth(Number(e.target.value))}
              className="mt-1 w-full bg-transparent font-bold text-gray-900 outline-none"
            />
          </div>
          <div className="rounded-xl bg-gray-50 p-3">
            <label className="block text-xs text-gray-500">Height (px)</label>
            <input
              type="number"
              min={1}
              value={height}
              onChange={(e) => setHeight(Number(e.target.value))}
              className="mt-1 w-full bg-transparent font-bold text-gray-900 outline-none"
            />
          </div>
        </div>

        {/* Target Size (KB / MB) & Format */}
        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-gray-50 p-3">
            <label className="block text-xs text-gray-500">Target Size</label>
            <div className="mt-1 flex items-center gap-1">
              <input
                type="number"
                min={1}
                step="any"
                value={targetSize}
                onChange={(e) => setTargetSize(e.target.value)}
                className="w-full bg-transparent font-bold text-gray-900 outline-none"
              />
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value as Unit)}
                className="rounded-lg bg-white px-2 py-1 text-xs font-semibold text-gray-700 shadow-sm outline-none"
              >
                <option value="KB">KB</option>
                <option value="MB">MB</option>
              </select>
            </div>
          </div>

          <div className="rounded-xl bg-gray-50 p-3">
            <label className="block text-xs text-gray-500">Format</label>
            <select
              value={format}
              onChange={(e) => setFormat(e.target.value as FormatKey)}
              className="mt-1 w-full bg-transparent font-bold text-gray-900 outline-none"
            >
              <option value="jpg">JPG</option>
              <option value="jpeg">JPEG</option>
              <option value="png">PNG</option>
              <option value="webp">WEBP</option>
            </select>
          </div>
        </div>

        {/* Quick Size Presets */}
        <div className="mt-3 flex flex-wrap gap-2">
          {[
            { label: "10 KB", value: "10", u: "KB" as Unit },
            { label: "20 KB", value: "20", u: "KB" as Unit },
            { label: "30 KB", value: "30", u: "KB" as Unit },
            { label: "50 KB", value: "50", u: "KB" as Unit },
            { label: "100 KB", value: "100", u: "KB" as Unit },
            { label: "200 KB", value: "200", u: "KB" as Unit },
            { label: "500 KB", value: "500", u: "KB" as Unit },
            { label: "1 MB", value: "1", u: "MB" as Unit },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setTargetSize(preset.value);
                setUnit(preset.u);
              }}
              className="rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-1 text-xs font-medium text-gray-700 transition hover:border-blue-300 hover:text-blue-600"
            >
              {preset.label}
            </button>
          ))}
        </div>

        {error && (
          <p className="mt-3 text-xs font-medium text-red-600">{error}</p>
        )}

        {/* Convert & Download Actions */}
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleConvert}
            disabled={isConverting || !previewUrl}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw size={16} className={isConverting ? "animate-spin" : ""} />
            {isConverting ? "Converting..." : "Convert"}
          </button>

          {convertedUrl && (
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
            >
              <Download size={16} />
              Download ({formatBytes(convertedSize)})
            </button>
          )}
        </div>
      </div>

      <div className="absolute -right-4 -top-5 -z-10 h-32 w-32 rounded-full bg-purple-200 blur-3xl" />
      <div className="absolute -bottom-5 -left-5 -z-10 h-32 w-32 rounded-full bg-blue-200 blur-3xl" />
    </div>
  );
}

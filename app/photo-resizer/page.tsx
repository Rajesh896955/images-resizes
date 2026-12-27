"use client";

import React, { useState, useRef, useCallback } from "react";
import {
  CloudUpload,
  FolderOpen,
  Settings,
  Maximize2,
  CheckCircle2,
  Download,
  RotateCcw,
  Zap,
  ShieldCheck,
  Gem,
  MonitorSmartphone,
  Image as ImageIcon,
  SlidersHorizontal,
  ArrowRight,
  ChevronRight,
  ChevronDown,
} from "lucide-react";

type OutputFormat = "jpg" | "png" | "jpeg" | "webp";

interface ResizedResult {
  dataUrl: string;
  sizeBytes: number;
  width: number;
  height: number;
  format: OutputFormat;
}

const FAQS = [
  {
    q: "What image formats are supported?",
    a: "You can upload JPG, JPEG, PNG, and WEBP photos. You can export your resized photo in JPG, PNG, JPEG, or WEBP format.",
  },
  {
    q: "What is the maximum file size?",
    a: "You can upload photos up to 10 MB. All resizing happens locally in your browser for fast and private processing.",
  },
  {
    q: "Can I keep the original aspect ratio?",
    a: "Yes! Keep 'Maintain Aspect Ratio' checked and changing either Width or Height will automatically calculate the other dimension proportionally.",
  },
];

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `~${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

export default function PhotoResizerPage() {
  const [sourceUrl, setSourceUrl] = useState<string | null>(null);
  const [origWidth, setOrigWidth] = useState<number>(800);
  const [origHeight, setOrigHeight] = useState<number>(600);
  const [width, setWidth] = useState<number>(800);
  const [height, setHeight] = useState<number>(600);
  const [keepRatio, setKeepRatio] = useState<boolean>(true);
  const [format, setFormat] = useState<OutputFormat>("jpg");
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ResizedResult | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File) => {
    setError(null);
    if (!file.type.startsWith("image/")) {
      setError("Please upload a valid photo file (JPG, PNG, WEBP).");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("File size exceeds 10 MB limit.");
      return;
    }

    const url = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => {
      setSourceUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return url;
      });
      const w = img.naturalWidth || 800;
      const h = img.naturalHeight || 600;
      setOrigWidth(w);
      setOrigHeight(h);
      setWidth(w);
      setHeight(h);
      setResult(null);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setError("Could not read the selected photo.");
    };
    img.src = url;
  }, []);

  const handleWidthChange = (val: number) => {
    const clean = Math.max(1, val || 1);
    setWidth(clean);
    if (keepRatio && origWidth > 0) {
      setHeight(Math.max(1, Math.round((clean * origHeight) / origWidth)));
    }
  };

  const handleHeightChange = (val: number) => {
    const clean = Math.max(1, val || 1);
    setHeight(clean);
    if (keepRatio && origHeight > 0) {
      setWidth(Math.max(1, Math.round((clean * origWidth) / origHeight)));
    }
  };

  const handleResize = () => {
    if (!sourceUrl) {
      setError("Please upload a photo first.");
      return;
    }
    setError(null);

    const img = new window.Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      if (format === "jpg" || format === "jpeg") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, width, height);
      }
      ctx.drawImage(img, 0, 0, width, height);

      const mime =
        format === "png"
          ? "image/png"
          : format === "webp"
          ? "image/webp"
          : "image/jpeg";
      const dataUrl = canvas.toDataURL(mime, 0.92);
      const base64 = dataUrl.split(",")[1] || "";
      const sizeBytes = Math.round((base64.length * 3) / 4);

      setResult({
        dataUrl,
        sizeBytes,
        width,
        height,
        format,
      });
    };
    img.src = sourceUrl;
  };

  const handleReset = () => {
    if (sourceUrl) URL.revokeObjectURL(sourceUrl);
    setSourceUrl(null);
    setResult(null);
    setError(null);
    setWidth(800);
    setHeight(600);
  };

  const handleDownload = () => {
    if (!result) return;
    const a = document.createElement("a");
    a.href = result.dataUrl;
    a.download = `resized-photo.${result.format}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Hero Banner */}
      <section className="bg-gradient-to-b from-blue-50 via-blue-50/50 to-white px-4 pb-10 pt-10 sm:px-6 lg:px-8 lg:pb-14 lg:pt-14">
        <div className="mx-auto max-w-5xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-4 py-1.5 text-xs font-bold tracking-wider text-blue-600 lg:text-sm">
            <Zap className="h-3.5 w-3.5" />
            FREE ONLINE TOOL
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Photo <span className="text-blue-600">Resizer</span>
          </h1>
          <p className="mt-3 text-lg font-semibold text-slate-800 lg:text-xl">
            Resize your photos in seconds
          </p>
          <p className="mx-auto mt-1.5 max-w-2xl text-sm text-slate-500 lg:text-base">
            Upload your image, set the size and download high-quality photos in
            the perfect dimensions.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-slate-700">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-blue-600" />
              Fast &amp; Easy
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-blue-600" />
              100% Free
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-blue-600" />
              High Quality
            </span>
          </div>
        </div>

        {/* Main Tool Card */}
        <div className="mx-auto mt-10 max-w-5xl rounded-2xl border border-blue-100 bg-white p-5 shadow-lg shadow-blue-900/5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
            {/* Left: Upload Box */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                if (e.dataTransfer.files?.[0]) {
                  handleFile(e.dataTransfer.files[0]);
                }
              }}
              onClick={() => fileInputRef.current?.click()}
              className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-10 text-center transition ${
                isDragging
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 bg-slate-50/50 hover:border-blue-400 hover:bg-blue-50/30"
              }`}
            >
              <CloudUpload className="mb-3 h-12 w-12 text-blue-600" />
              <p className="text-xl font-bold text-slate-900">
                Upload Your Photo
              </p>
              <p className="mt-1 text-base text-slate-500">
                Drag &amp; drop your image here
              </p>
              <button
                type="button"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-blue-700"
              >
                <FolderOpen className="h-5 w-5" />
                Choose Photo
              </button>
              <p className="mt-3 text-sm text-slate-400">
                JPG, PNG, WEBP • Max 10 MB
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => {
                  if (e.target.files?.[0]) handleFile(e.target.files[0]);
                  e.target.value = "";
                }}
                className="hidden"
              />
            </div>

            {/* Right: Resize Settings */}
            <div className="flex flex-col justify-between">
              <div>
                <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                  <Settings className="h-5 w-5 text-blue-600" />
                  Resize Settings
                </h2>

                <p className="mt-4 text-sm font-semibold text-slate-700">
                  Width &amp; Height
                </p>
                <div className="mt-2 grid grid-cols-2 gap-4">
                  <div className="relative">
                    <input
                      type="number"
                      min={1}
                      value={width}
                      onChange={(e) =>
                        handleWidthChange(parseInt(e.target.value, 10))
                      }
                      className="w-full rounded-lg border border-gray-300 py-2.5 pl-3.5 pr-10 text-base font-medium text-slate-900 focus:border-blue-500 focus:outline-none"
                    />
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
                      px
                    </span>
                  </div>
                  <div className="relative">
                    <input
                      type="number"
                      min={1}
                      value={height}
                      onChange={(e) =>
                        handleHeightChange(parseInt(e.target.value, 10))
                      }
                      className="w-full rounded-lg border border-gray-300 py-2.5 pl-3.5 pr-10 text-base font-medium text-slate-900 focus:border-blue-500 focus:outline-none"
                    />
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
                      px
                    </span>
                  </div>
                </div>

                <label className="mt-4 flex cursor-pointer items-center gap-2.5 text-base text-slate-700">
                  <input
                    type="checkbox"
                    checked={keepRatio}
                    onChange={(e) => setKeepRatio(e.target.checked)}
                    className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  Maintain Aspect Ratio
                </label>

                <div className="mt-4">
                  <p className="mb-2 text-sm font-semibold text-slate-700">
                    Output Format
                  </p>
                  <div className="flex flex-wrap items-center gap-5">
                    {(["jpg", "png", "jpeg", "webp"] as OutputFormat[]).map(
                      (fmt) => (
                        <label
                          key={fmt}
                          className="flex cursor-pointer items-center gap-2 text-base uppercase text-slate-700"
                        >
                          <input
                            type="radio"
                            name="format"
                            checked={format === fmt}
                            onChange={() => setFormat(fmt)}
                            className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          {fmt}
                        </label>
                      )
                    )}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleResize}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3.5 text-base font-semibold text-white shadow-sm transition hover:bg-blue-700"
              >
                <Maximize2 className="h-5 w-5" />
                Resize Photo
              </button>
            </div>
          </div>

          {error && (
            <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700">
              {error}
            </div>
          )}
        </div>

        {/* Preview & Download Card */}
        {(result || sourceUrl) && (
          <div className="mx-auto mt-6 max-w-5xl rounded-2xl border border-blue-100 bg-white p-5 shadow-md shadow-blue-900/5 sm:p-6 lg:p-8">
            <h3 className="mb-4 text-base font-bold text-slate-900 lg:text-lg">
              {result ? "Your Resized Photo" : "Uploaded Photo Preview"}
            </h3>
            <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-3">
              <div className="flex min-h-[160px] items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-slate-50 p-3 md:col-span-2">
                <img
                  src={result ? result.dataUrl : sourceUrl!}
                  alt="Photo preview"
                  className="max-h-56 rounded-lg object-contain"
                />
              </div>

              <div className="flex flex-col gap-3">
                {result && (
                  <div className="mb-1 flex items-center justify-center gap-1.5 text-sm font-semibold text-emerald-600">
                    <CheckCircle2 className="h-4 w-4" />
                    Resize Successful!
                  </div>
                )}

                {result ? (
                  <button
                    type="button"
                    onClick={handleDownload}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-base font-semibold text-white transition hover:bg-blue-700"
                  >
                    <Download className="h-4 w-4" />
                    Download Photo
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleResize}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-base font-semibold text-white transition hover:bg-blue-700"
                  >
                    <Maximize2 className="h-4 w-4" />
                    Resize Now
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleReset}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-4 py-2.5 text-base font-semibold text-blue-600 transition hover:bg-blue-50"
                >
                  <RotateCcw className="h-4 w-4" />
                  Resize Again
                </button>

                {result && (
                  <p className="text-center text-sm text-slate-500">
                    File Size: {formatBytes(result.sizeBytes)} ({result.width} ×{" "}
                    {result.height} px)
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 4 Feature Cards */}
      <section className="px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <div className="flex items-center gap-3.5 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <p className="text-base font-bold text-slate-900">
                Lightning Fast
              </p>
              <p className="text-sm text-slate-500">Resize in seconds</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-base font-bold text-slate-900">100% Secure</p>
              <p className="text-sm text-slate-500">Your data is safe</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <Gem className="h-5 w-5" />
            </div>
            <div>
              <p className="text-base font-bold text-slate-900">High Quality</p>
              <p className="text-sm text-slate-500">No quality loss</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <MonitorSmartphone className="h-5 w-5" />
            </div>
            <div>
              <p className="text-base font-bold text-slate-900">
                Works Everywhere
              </p>
              <p className="text-sm text-slate-500">Desktop &amp; Mobile</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="px-4 pb-10 pt-6 sm:px-6 lg:px-8 lg:pb-12 lg:pt-8">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-2xl font-extrabold text-slate-900 lg:text-3xl">
            How It Works
          </h2>
          <p className="mt-1.5 text-sm text-slate-500 lg:text-base">
            Resize your photo in 3 easy steps
          </p>

          <div className="mt-8 grid grid-cols-1 items-center gap-6 sm:grid-cols-5">
            <div className="flex flex-col items-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600 lg:h-16 lg:w-16">
                <ImageIcon className="h-6 w-6 lg:h-7 lg:w-7" />
              </div>
              <h3 className="mt-3 text-base font-bold text-slate-900">
                1. Upload Photo
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Select your photo from device.
              </p>
            </div>

            <div className="hidden justify-center sm:flex">
              <ArrowRight className="h-5 w-5 text-blue-200" />
            </div>

            <div className="flex flex-col items-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600 lg:h-16 lg:w-16">
                <SlidersHorizontal className="h-6 w-6 lg:h-7 lg:w-7" />
              </div>
              <h3 className="mt-3 text-base font-bold text-slate-900">
                2. Set Size
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Choose your desired dimensions.
              </p>
            </div>

            <div className="hidden justify-center sm:flex">
              <ArrowRight className="h-5 w-5 text-blue-200" />
            </div>

            <div className="flex flex-col items-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600 lg:h-16 lg:w-16">
                <Download className="h-6 w-6 lg:h-7 lg:w-7" />
              </div>
              <h3 className="mt-3 text-base font-bold text-slate-900">
                3. Download
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Get your resized photo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 pb-12 pt-4 sm:px-6 lg:px-8 lg:pb-16 lg:pt-6">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-2xl font-extrabold text-slate-900 lg:text-3xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-6 divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="px-5 py-4 lg:px-6 lg:py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between text-left text-base font-semibold text-slate-900"
                  >
                    <span>{item.q}</span>
                    {isOpen ? (
                      <ChevronDown className="h-5 w-5 shrink-0 text-slate-500" />
                    ) : (
                      <ChevronRight className="h-5 w-5 shrink-0 text-slate-500" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 text-base leading-relaxed text-slate-600">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

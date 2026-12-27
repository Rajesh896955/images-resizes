"use client";

import React, { useState, useRef, useCallback } from "react";
import {
  CloudUpload,
  FolderOpen,
  Settings,
  CheckCircle2,
  Download,
  RotateCcw,
  Rocket,
  ShieldCheck,
  Gem,
  MonitorSmartphone,
  Upload,
  SlidersHorizontal,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Zap,
  Loader2,
} from "lucide-react";

type OutputFormat = "jpg" | "png" | "jpeg" | "webp";

interface CompressedResult {
  url: string;
  originalBytes: number;
  compressedBytes: number;
  reductionPercent: number;
  format: OutputFormat;
}

const QUALITY_PRESETS = [
  { label: "Low", value: 30 },
  { label: "Balanced", value: 70 },
  { label: "High", value: 85 },
] as const;

const FAQS = [
  {
    q: "What image formats are supported?",
    a: "You can upload JPG, JPEG, PNG, and WEBP images. You can export your compressed image in JPG, PNG, JPEG, or WEBP format.",
  },
  {
    q: "Will the quality be reduced?",
    a: "You control the compression level with the Quality slider (10%–100%). At 70%–85%, file size drops significantly while keeping visual quality sharp.",
  },
  {
    q: "Is my image uploaded to any server?",
    a: "No! All image compression happens 100% locally in your browser, so your files never leave your device.",
  },
];

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

export default function ImageCompressorPage() {
  const [sourceUrl, setSourceUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>("image");
  const [dimensions, setDimensions] = useState<{ w: number; h: number } | null>(
    null
  );
  const [originalBytes, setOriginalBytes] = useState<number>(0);
  const [quality, setQuality] = useState<number>(70);
  const [format, setFormat] = useState<OutputFormat>("jpg");
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isCompressing, setIsCompressing] = useState<boolean>(false);
  const [showOriginal, setShowOriginal] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CompressedResult | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File) => {
    setError(null);
    if (!file.type.startsWith("image/")) {
      setError("Please upload a valid image file (JPG, PNG, WEBP).");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("File size exceeds 10 MB limit.");
      return;
    }

    const baseName = file.name.replace(/\.[^/.]+$/, "") || "image";
    const url = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => {
      setSourceUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return url;
      });
      setFileName(baseName);
      setDimensions({
        w: img.naturalWidth || img.width,
        h: img.naturalHeight || img.height,
      });
      setOriginalBytes(file.size);
      setShowOriginal(false);
      setResult((prev) => {
        if (prev?.url) URL.revokeObjectURL(prev.url);
        return null;
      });
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setError("Could not read the selected image.");
    };
    img.src = url;
  }, []);

  const handleCompress = () => {
    if (!sourceUrl) {
      setError("Please upload an image first.");
      return;
    }
    setError(null);
    setIsCompressing(true);

    const img = new window.Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth || img.width;
      canvas.height = img.naturalHeight || img.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        setIsCompressing(false);
        setError("Could not initialize image processor.");
        return;
      }

      if (format === "jpg" || format === "jpeg") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      const mime =
        format === "png"
          ? "image/png"
          : format === "webp"
          ? "image/webp"
          : "image/jpeg";

      canvas.toBlob(
        (blob) => {
          setIsCompressing(false);
          if (!blob) {
            setError("Compression failed. Please try another format.");
            return;
          }
          const compressedUrl = URL.createObjectURL(blob);
          const compressedBytes = blob.size;
          const reductionPercent =
            originalBytes > 0
              ? Math.round(
                  ((originalBytes - compressedBytes) / originalBytes) * 100
                )
              : 0;

          setShowOriginal(false);
          setResult((prev) => {
            if (prev?.url) URL.revokeObjectURL(prev.url);
            return {
              url: compressedUrl,
              originalBytes,
              compressedBytes,
              reductionPercent,
              format,
            };
          });
        },
        mime,
        quality / 100
      );
    };
    img.onerror = () => {
      setIsCompressing(false);
      setError("Failed to load image for compression.");
    };
    img.src = sourceUrl;
  };

  const handleReset = () => {
    if (sourceUrl) URL.revokeObjectURL(sourceUrl);
    if (result?.url) URL.revokeObjectURL(result.url);
    setSourceUrl(null);
    setFileName("image");
    setDimensions(null);
    setOriginalBytes(0);
    setResult(null);
    setShowOriginal(false);
    setError(null);
    setQuality(70);
  };

  const handleDownload = () => {
    if (!result) return;
    const a = document.createElement("a");
    a.href = result.url;
    a.download = `${fileName}-compressed.${result.format}`;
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
            Image <span className="text-blue-600">Compressor</span>
          </h1>
          <p className="mt-3 text-lg font-semibold text-slate-800 lg:text-xl">
            Reduce image size without losing quality
          </p>
          <p className="mx-auto mt-1.5 max-w-2xl text-sm text-slate-500 lg:text-base">
            Compress your images quickly and easily. Save storage, speed up your
            website and share images faster.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-slate-700">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-blue-600" />
              Fast Compression
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-blue-600" />
              High Quality
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-blue-600" />
              100% Free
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
                Upload Your Image
              </p>
              <p className="mt-1 text-base text-slate-500">
                Drag &amp; drop your image here
              </p>
              <button
                type="button"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-blue-700"
              >
                <FolderOpen className="h-5 w-5" />
                Choose Image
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

            {/* Right: Compression Settings */}
            <div className="flex flex-col justify-between">
              <div>
                <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                  <Settings className="h-5 w-5 text-blue-600" />
                  Compression Settings
                </h2>

                <div className="mt-5">
                  <div className="mb-2 flex items-center justify-between">
                    <label className="text-sm font-semibold text-slate-700">
                      Quality
                    </label>
                    <span className="rounded-md border border-gray-200 bg-slate-50 px-2.5 py-1 text-sm font-semibold text-slate-800">
                      {quality}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={100}
                    value={quality}
                    onChange={(e) => setQuality(Number(e.target.value))}
                    className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-blue-100 accent-blue-600"
                  />
                  <div className="mt-2.5 flex items-center gap-2">
                    {QUALITY_PRESETS.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => setQuality(preset.value)}
                        className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition ${
                          quality === preset.value
                            ? "border-blue-600 bg-blue-50 text-blue-700"
                            : "border-gray-200 bg-white text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        {preset.label} ({preset.value}%)
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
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
                  {format === "png" && (
                    <p className="mt-2 text-xs text-amber-600">
                      PNG is lossless — quality slider does not reduce PNG size.
                      Use JPG or WEBP for smaller files.
                    </p>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={handleCompress}
                disabled={isCompressing}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3.5 text-base font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isCompressing ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Compressing...
                  </>
                ) : (
                  <>
                    <Download className="h-5 w-5" />
                    Compress Image
                  </>
                )}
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
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 lg:text-lg">
                  {result ? "Your Compressed Image" : "Uploaded Image Preview"}
                </h3>
                {dimensions && (
                  <p className="text-xs text-slate-500">
                    {fileName} • {dimensions.w} × {dimensions.h} px
                  </p>
                )}
              </div>
              {result && sourceUrl && (
                <div className="inline-flex rounded-lg border border-gray-200 bg-slate-50 p-1 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setShowOriginal(false)}
                    className={`rounded-md px-3 py-1 transition ${
                      !showOriginal
                        ? "bg-white text-blue-600 shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    After
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowOriginal(true)}
                    className={`rounded-md px-3 py-1 transition ${
                      showOriginal
                        ? "bg-white text-blue-600 shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    Before
                  </button>
                </div>
              )}
            </div>
            <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-3">
              <div className="relative flex min-h-[160px] items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-slate-50 p-3 md:col-span-2">
                <img
                  src={result && !showOriginal ? result.url : sourceUrl!}
                  alt={showOriginal ? "Original preview" : "Compressed preview"}
                  className="max-h-56 rounded-lg object-contain"
                />
                {originalBytes > 0 && (
                  <span className="absolute left-3 top-3 rounded-md bg-slate-900/80 px-2.5 py-1 text-xs font-semibold text-white">
                    Before: {formatBytes(originalBytes)}
                  </span>
                )}
                {result && (
                  <span className="absolute right-3 top-3 rounded-md bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white">
                    After: {formatBytes(result.compressedBytes)}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-3">
                {result && (
                  <div className="mb-1 text-center">
                    {result.reductionPercent > 0 ? (
                      <>
                        <div className="inline-flex items-center gap-1.5 text-base font-semibold text-emerald-600">
                          <CheckCircle2 className="h-5 w-5" />
                          Compression Successful!
                        </div>
                        <p className="mt-1 text-sm text-slate-600">
                          Your image size is reduced by{" "}
                          <span className="font-bold text-emerald-600">
                            {result.reductionPercent}%
                          </span>
                        </p>
                      </>
                    ) : (
                      <p className="text-sm font-medium text-amber-700">
                        File size did not decrease. Try lowering quality or
                        switching to JPG/WEBP.
                      </p>
                    )}
                  </div>
                )}

                {result ? (
                  <button
                    type="button"
                    onClick={handleDownload}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-base font-semibold text-white transition hover:bg-blue-700"
                  >
                    <Download className="h-4 w-4" />
                    Download Image
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleCompress}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-base font-semibold text-white transition hover:bg-blue-700"
                  >
                    <Download className="h-4 w-4" />
                    Compress Now
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleReset}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-4 py-2.5 text-base font-semibold text-blue-600 transition hover:bg-blue-50"
                >
                  <RotateCcw className="h-4 w-4" />
                  Compress Another
                </button>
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
              <Rocket className="h-5 w-5" />
            </div>
            <div>
              <p className="text-base font-bold text-slate-900">Super Fast</p>
              <p className="text-sm text-slate-500">Compress in seconds</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-base font-bold text-slate-900">100% Secure</p>
              <p className="text-sm text-slate-500">Your files are safe</p>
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
            Compress your image in 3 simple steps
          </p>

          <div className="mt-8 grid grid-cols-1 items-center gap-6 sm:grid-cols-5">
            <div className="flex flex-col items-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600 lg:h-16 lg:w-16">
                <Upload className="h-6 w-6 lg:h-7 lg:w-7" />
              </div>
              <h3 className="mt-3 text-base font-bold text-slate-900">
                1. Upload Image
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Select your image from device.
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
                2. Adjust Quality
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Choose the compression level.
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
                Get your compressed image.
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
                      <ChevronUp className="h-5 w-5 shrink-0 text-slate-500" />
                    ) : (
                      <ChevronDown className="h-5 w-5 shrink-0 text-slate-500" />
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

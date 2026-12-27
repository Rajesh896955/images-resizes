"use client";

import React, { useState, useRef, useCallback } from "react";
import {
  CloudUpload,
  Image as ImageIcon,
  Maximize2,
  Download,
  RotateCcw,
  Upload,
  SlidersHorizontal,
  ArrowRight,
  Zap,
  ShieldCheck,
  Gift,
  MonitorSmartphone,
  Plus,
  Minus,
} from "lucide-react";

type OutputFormat = "png" | "jpg" | "jpeg" | "webp";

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
    a: "You can upload JPG, JPEG, PNG, and WebP signature images. You can export your resized signature as either PNG (with transparency support) or JPG.",
  },
  {
    q: "What is the maximum file size?",
    a: "You can upload signature images up to 10 MB. All processing happens directly in your browser for maximum speed and privacy.",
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

export default function SignatureResizerPage() {
  const [sourceUrl, setSourceUrl] = useState<string | null>(null);
  const [origWidth, setOrigWidth] = useState<number>(300);
  const [origHeight, setOrigHeight] = useState<number>(100);
  const [width, setWidth] = useState<number>(300);
  const [height, setHeight] = useState<number>(100);
  const [keepRatio, setKeepRatio] = useState<boolean>(true);
  const [format, setFormat] = useState<OutputFormat>("png");
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ResizedResult | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File) => {
    setError(null);
    if (!file.type.startsWith("image/")) {
      setError("Please upload a valid image file (JPG, JPEG, PNG).");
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
      setOrigWidth(img.naturalWidth || 300);
      setOrigHeight(img.naturalHeight || 100);
      setWidth(300);
      setHeight(
        img.naturalWidth
          ? Math.max(1, Math.round((300 * img.naturalHeight) / img.naturalWidth))
          : 100
      );
      setResult(null);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setError("Could not read the selected image.");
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
      setError("Please upload a signature image first.");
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
    setWidth(300);
    setHeight(100);
  };

  const handleDownload = () => {
    if (!result) return;
    const a = document.createElement("a");
    a.href = result.dataUrl;
    a.download = `resized-signature.${result.format}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Hero Banner */}
      <section className="bg-gradient-to-b from-blue-50 via-blue-50/50 to-white px-4 pb-12 pt-12 sm:px-6 lg:px-8 lg:pb-16 lg:pt-16">
        <div className="mx-auto max-w-5xl text-center">

          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Signature Resizer
          </h1>
          <p className="mt-4 text-base font-medium text-slate-700 sm:text-lg lg:text-xl">
            Resize your signature in seconds
          </p>
          <p className="mt-1.5 text-sm text-slate-500 lg:text-base">
            Upload, customize and download your signature easily.
          </p>
        </div>

        {/* Main Tool Card */}
        <div className="mx-auto mt-10 max-w-5xl rounded-2xl border border-blue-100 bg-white p-5 shadow-lg shadow-blue-900/5 sm:p-8 lg:mt-12 lg:p-10">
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
              className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-10 text-center transition ${isDragging
                ? "border-blue-500 bg-blue-50"
                : "border-gray-200 bg-slate-50/50 hover:border-blue-400 hover:bg-blue-50/30"
                }`}
            >
              <CloudUpload className="mb-3 h-12 w-12 text-blue-600" />
              <p className="text-xl font-bold text-slate-900">
                Upload Your Signature
              </p>
              <p className="mt-1.5 text-base text-slate-500">
                Drag &amp; drop your image here
              </p>
              <button
                type="button"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-blue-700"
              >
                <ImageIcon className="h-5 w-5" />
                Choose Signature
              </button>
              <p className="mt-3 text-sm text-slate-400">
                JPG, JPEG, PNG - Max 10 MB
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/jpg,image/webp"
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
                <h2 className="text-lg font-bold text-slate-900">
                  Resize Settings
                </h2>

                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                      Width (px)
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={width}
                      onChange={(e) =>
                        handleWidthChange(parseInt(e.target.value, 10))
                      }
                      className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-base font-medium text-slate-900 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                      Height (px)
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={height}
                      onChange={(e) =>
                        handleHeightChange(parseInt(e.target.value, 10))
                      }
                      className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-base font-medium text-slate-900 focus:border-blue-500 focus:outline-none"
                    />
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
                    {(["png", "jpg", "jpeg", "webp"] as OutputFormat[]).map(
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
                Resize Signature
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
          <div className="mx-auto mt-8 max-w-5xl rounded-2xl border border-blue-100 bg-white p-5 shadow-md shadow-blue-900/5 sm:p-6 lg:p-8">
            <h3 className="mb-4 text-base font-bold text-slate-900 lg:text-lg">
              {result ? "Your Resized Signature" : "Uploaded Signature Preview"}
            </h3>
            <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-3">
              <div
                className="flex min-h-[120px] items-center justify-center overflow-hidden rounded-xl border border-gray-200 p-4 md:col-span-2"
                style={{
                  backgroundImage:
                    "linear-gradient(45deg, #f3f4f6 25%, transparent 25%), linear-gradient(-45deg, #f3f4f6 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #f3f4f6 75%), linear-gradient(-45deg, transparent 75%, #f3f4f6 75%)",
                  backgroundSize: "16px 16px",
                  backgroundPosition: "0 0, 0 8px, 8px -8px, -8px 0px",
                }}
              >
                <img
                  src={result ? result.dataUrl : sourceUrl!}
                  alt="Signature preview"
                  className="max-h-36 object-contain"
                />
              </div>

              <div className="flex flex-col gap-3">
                {result ? (
                  <button
                    type="button"
                    onClick={handleDownload}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    <Download className="h-4 w-4" />
                    Download {result.format.toUpperCase()}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleResize}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    <Maximize2 className="h-4 w-4" />
                    Resize Now
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleReset}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-4 py-2.5 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
                >
                  <RotateCcw className="h-4 w-4" />
                  Reset
                </button>

                {result && (
                  <p className="text-center text-xs text-slate-500">
                    File Size: {formatBytes(result.sizeBytes)} ({result.width} ×{" "}
                    {result.height} px)
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* How It Works */}
      <section className="px-4 pb-14 pt-6 sm:px-6 lg:px-8 lg:pb-16 lg:pt-8">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-2xl font-extrabold text-slate-900 lg:text-3xl">
            How It Works
          </h2>
          <p className="mt-2 text-sm text-slate-500 lg:text-base">
            Resize your signature in 3 simple steps
          </p>

          <div className="mt-10 grid grid-cols-1 items-center gap-6 sm:grid-cols-5 lg:mt-12">
            <div className="flex flex-col items-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600 lg:h-16 lg:w-16">
                <Upload className="h-6 w-6 lg:h-7 lg:w-7" />
              </div>
              <h3 className="mt-3 text-sm font-bold text-slate-900 lg:text-base">
                1. Upload
              </h3>
              <p className="mt-1 text-xs text-slate-500 lg:text-sm">
                Select your signature image from device.
              </p>
            </div>

            <div className="hidden justify-center sm:flex">
              <ArrowRight className="h-5 w-5 text-blue-200" />
            </div>

            <div className="flex flex-col items-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600 lg:h-16 lg:w-16">
                <SlidersHorizontal className="h-6 w-6 lg:h-7 lg:w-7" />
              </div>
              <h3 className="mt-3 text-sm font-bold text-slate-900 lg:text-base">
                2. Resize
              </h3>
              <p className="mt-1 text-xs text-slate-500 lg:text-sm">
                Set your desired width &amp; height.
              </p>
            </div>

            <div className="hidden justify-center sm:flex">
              <ArrowRight className="h-5 w-5 text-blue-200" />
            </div>

            <div className="flex flex-col items-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600 lg:h-16 lg:w-16">
                <Download className="h-6 w-6 lg:h-7 lg:w-7" />
              </div>
              <h3 className="mt-3 text-sm font-bold text-slate-900 lg:text-base">
                3. Download
              </h3>
              <p className="mt-1 text-xs text-slate-500 lg:text-sm">
                Get your resized signature.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-slate-50/70 px-4 pb-12 pt-6 sm:px-6 lg:px-8 lg:pb-16 lg:pt-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-xl font-extrabold text-slate-900 lg:text-3xl">
            Why Choose Our Signature Resizer?
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-6">
            <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <Zap className="h-5 w-5" />
              </div>
              <div>
                <p className="text-base font-bold text-slate-900">Fast &amp; Easy</p>
                <p className="text-sm text-slate-500">Resize in seconds</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-base font-bold text-slate-900">100% Secure</p>
                <p className="text-sm text-slate-500">Your data is safe</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <Gift className="h-5 w-5" />
              </div>
              <div>
                <p className="text-base font-bold text-slate-900">Free Forever</p>
                <p className="text-sm text-slate-500">No hidden charges</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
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
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 pb-12 pt-6 sm:px-6 lg:px-8 lg:pb-16 lg:pt-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-xl font-extrabold text-slate-900 lg:text-3xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-8 divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="px-5 py-4 lg:px-6 lg:py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between text-left text-sm font-semibold text-slate-900 lg:text-base"
                  >
                    <span>{item.q}</span>
                    {isOpen ? (
                      <Minus className="h-4 w-4 shrink-0 text-slate-500 lg:h-5 lg:w-5" />
                    ) : (
                      <Plus className="h-4 w-4 shrink-0 text-slate-500 lg:h-5 lg:w-5" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 lg:text-base">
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

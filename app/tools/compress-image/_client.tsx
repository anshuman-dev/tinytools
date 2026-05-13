"use client";
import { useState, useCallback } from "react";
import imageCompression from "browser-image-compression";

function formatBytes(bytes: number) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(2) + " MB";
}

type Result = {
  name: string;
  originalSize: number;
  compressedSize: number;
  url: string;
  reduction: number;
};

export default function CompressImage() {
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(false);
  const [quality, setQuality] = useState(80);
  const [dragging, setDragging] = useState(false);

  const processFiles = useCallback(
    async (files: FileList | null) => {
      if (!files || files.length === 0) return;
      setLoading(true);
      const newResults: Result[] = [];

      for (const file of Array.from(files)) {
        if (!file.type.startsWith("image/")) continue;
        try {
          const compressed = await imageCompression(file, {
            maxSizeMB: 10,
            useWebWorker: true,
            initialQuality: quality / 100,
          });
          const url = URL.createObjectURL(compressed);
          newResults.push({
            name: file.name,
            originalSize: file.size,
            compressedSize: compressed.size,
            url,
            reduction: Math.round((1 - compressed.size / file.size) * 100),
          });
        } catch {
          // skip unprocessable files
        }
      }

      setResults((prev) => [...prev, ...newResults]);
      setLoading(false);
    },
    [quality]
  );

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-2">Image Compressor</h1>
      <p className="text-gray-500 mb-8">
        Compress JPG, PNG, WebP images — runs entirely in your browser, no upload.
      </p>

      <div className="mb-6">
        <label className="text-sm font-medium text-gray-700">
          Quality: {quality}%
        </label>
        <input
          type="range"
          min={20}
          max={100}
          value={quality}
          onChange={(e) => setQuality(Number(e.target.value))}
          className="w-full mt-1 accent-blue-600"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-0.5">
          <span>Smaller file</span>
          <span>Higher quality</span>
        </div>
      </div>

      <div
        className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-colors ${
          dragging ? "border-blue-400 bg-blue-50" : "border-gray-200 hover:border-gray-400"
        }`}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); processFiles(e.dataTransfer.files); }}
        onClick={() => document.getElementById("file-input")?.click()}
      >
        <input
          id="file-input"
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => processFiles(e.target.files)}
        />
        <p className="text-gray-500">
          {loading ? "Compressing..." : "Drop images here or click to select"}
        </p>
        <p className="text-xs text-gray-400 mt-1">JPG, PNG, WebP supported</p>
      </div>

      {results.length > 0 && (
        <div className="mt-8 space-y-3">
          <div className="flex justify-between items-center">
            <h2 className="font-semibold text-gray-800">Results</h2>
            <button
              onClick={() => setResults([])}
              className="text-xs text-gray-400 hover:text-gray-600"
            >
              Clear all
            </button>
          </div>
          {results.map((r, i) => (
            <div key={i} className="border border-gray-200 rounded-lg p-4 flex items-center justify-between gap-4">
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{r.name}</p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {formatBytes(r.originalSize)} → {formatBytes(r.compressedSize)}
                </p>
              </div>
              <span className="text-sm font-semibold text-green-600 shrink-0">
                -{r.reduction}%
              </span>
              <a
                href={r.url}
                download={`compressed_${r.name}`}
                className="text-sm bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-colors shrink-0"
              >
                Download
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
